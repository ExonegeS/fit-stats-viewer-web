import { delay, http, HttpResponse } from 'msw'
import type { DashboardSummary } from '@/features/dashboard'
import type { ProgressResponse } from '@/features/progress'
import { estimateOneRepMax, setVolume } from '@/shared/lib'
import { exercises, settingsByUser, workouts } from '../db'
import { toIso } from '../seed'
import { API, authenticate, unauthorized } from './http'

function weekStart(iso: string) {
  const d = new Date(`${iso}T12:00:00`)
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7))
  return toIso(d)
}

const daysAgoIso = (n: number) => {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return toIso(d)
}

const volumeOf = (w: { sets: { weightKg: number; reps: number }[] }) => w.sets.reduce((sum, s) => sum + setVolume(s.weightKg, s.reps), 0)

export const statsHandlers = [
  http.get(`${API}/stats/summary`, async ({ request }) => {
    const claims = authenticate(request)
    if (!claims) return unauthorized()
    await delay(450)
    const own = workouts.filter((w) => w.athleteId === claims.sub).sort((a, b) => b.date.localeCompare(a.date))
    const thisWeek = own.filter((w) => weekStart(w.date) === weekStart(toIso(new Date())))
    const last30 = own.filter((w) => w.date >= daysAgoIso(30))

    const best = new Map<string, { e1rmKg: number; date: string }>()
    for (const w of own) {
      for (const s of w.sets) {
        const e1rmKg = estimateOneRepMax(s.weightKg, s.reps)
        if (e1rmKg > (best.get(s.exerciseId)?.e1rmKg ?? 0)) best.set(s.exerciseId, { e1rmKg, date: w.date })
      }
    }

    return HttpResponse.json<DashboardSummary>({
      workoutsThisWeek: thisWeek.length,
      weeklyGoal: settingsByUser[claims.sub]?.weeklyGoal ?? 3,
      setsThisWeek: thisWeek.reduce((n, w) => n + w.sets.length, 0),
      workoutsLast30d: last30.length,
      volumeLast30dKg: last30.reduce((sum, w) => sum + volumeOf(w), 0),
      bestLifts: ['e1', 'e3', 'e5', 'e4']
        .filter((id) => best.has(id))
        .map((id) => ({ exerciseId: id, exerciseName: exercises.find((e) => e.id === id)!.name, ...best.get(id)! })),
      recentWorkouts: own.slice(0, 5).map((w) => ({ id: w.id, title: w.title, date: w.date, setCount: w.sets.length, volumeKg: volumeOf(w) })),
    })
  }),

  http.get(`${API}/stats/progress`, async ({ request }) => {
    const claims = authenticate(request)
    if (!claims) return unauthorized()
    const params = new URL(request.url).searchParams
    const exerciseId = params.get('exerciseId') ?? 'e1'
    const weeks = Math.min(Math.max(Number(params.get('weeks')) || 12, 1), 52)
    await delay(450)
    const from = weekStart(daysAgoIso((weeks - 1) * 7))
    const own = workouts.filter((w) => w.athleteId === claims.sub && w.date >= from)

    const weekly = new Map<string, { volumeKg: number; workouts: number }>()
    for (let i = weeks - 1; i >= 0; i--) weekly.set(weekStart(daysAgoIso(i * 7)), { volumeKg: 0, workouts: 0 })
    for (const w of own) {
      const bucket = weekly.get(weekStart(w.date))
      if (!bucket) continue
      bucket.volumeKg += volumeOf(w)
      bucket.workouts += 1
    }

    const e1rm = own
      .filter((w) => w.sets.some((s) => s.exerciseId === exerciseId))
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((w) => ({
        date: w.date,
        e1rmKg: Math.max(...w.sets.filter((s) => s.exerciseId === exerciseId).map((s) => estimateOneRepMax(s.weightKg, s.reps))),
      }))

    return HttpResponse.json<ProgressResponse>({
      weekly: [...weekly].map(([weekStart, v]) => ({ weekStart, ...v })),
      e1rm,
    })
  }),
]
