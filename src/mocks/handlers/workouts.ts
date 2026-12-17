import { delay, http, HttpResponse } from 'msw'
import type { Workout, WorkoutInput } from '@/features/workouts'
import { exercises, newWorkoutId, workouts } from '../db'
import { API, authenticate, badRequest, notFound, unauthorized } from './http'

function validate(input: WorkoutInput): string | null {
  if (!input.title?.trim()) return 'Title is required'
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date ?? '')) return 'Date is required'
  if (!input.sets?.length) return 'Add at least one set'
  if (input.sets.some((s) => !exercises.some((e) => e.id === s.exerciseId) || s.reps < 1 || s.weightKg < 0)) return 'Every set needs an exercise, reps ≥ 1 and weight ≥ 0'
  return null
}

const exerciseName = (id: string) => exercises.find((e) => e.id === id)?.name.toLowerCase() ?? ''

export const workoutHandlers = [
  http.get(`${API}/workouts`, async ({ request }) => {
    const claims = authenticate(request)
    if (!claims) return unauthorized()
    const q = new URL(request.url).searchParams.get('q')?.trim().toLowerCase() ?? ''
    await delay(400)
    if (q === 'fail') return HttpResponse.json({ message: 'Simulated server error (search "fail")' }, { status: 500 })
    const own = workouts
      .filter((w) => w.athleteId === claims.sub)
      .filter((w) => !q || w.title.toLowerCase().includes(q) || w.notes.toLowerCase().includes(q) || w.sets.some((s) => exerciseName(s.exerciseId).includes(q)))
      .sort((a, b) => b.date.localeCompare(a.date))
    return HttpResponse.json<Workout[]>(own)
  }),

  http.post(`${API}/workouts`, async ({ request }) => {
    const claims = authenticate(request)
    if (!claims) return unauthorized()
    const input = (await request.json()) as WorkoutInput
    await delay(400)
    const problem = validate(input)
    if (problem) return badRequest(problem)
    const workout: Workout = { ...input, title: input.title.trim(), id: newWorkoutId(), athleteId: claims.sub }
    workouts.push(workout)
    return HttpResponse.json<Workout>(workout, { status: 201 })
  }),

  http.put(`${API}/workouts/:id`, async ({ request, params }) => {
    const claims = authenticate(request)
    if (!claims) return unauthorized()
    const input = (await request.json()) as WorkoutInput
    await delay(400)
    const index = workouts.findIndex((w) => w.id === params.id && w.athleteId === claims.sub)
    if (index < 0) return notFound('Workout')
    const problem = validate(input)
    if (problem) return badRequest(problem)
    workouts[index] = { ...workouts[index], ...input, title: input.title.trim() }
    return HttpResponse.json<Workout>(workouts[index])
  }),

  http.delete(`${API}/workouts/:id`, async ({ request, params }) => {
    const claims = authenticate(request)
    if (!claims) return unauthorized()
    await delay(300)
    const index = workouts.findIndex((w) => w.id === params.id && w.athleteId === claims.sub)
    if (index < 0) return notFound('Workout')
    workouts.splice(index, 1)
    return new HttpResponse(null, { status: 204 })
  }),
]
