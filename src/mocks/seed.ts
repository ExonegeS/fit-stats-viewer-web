import type { Exercise } from '@/shared/catalog'
import type { SetEntry, Workout } from '@/features/workouts'

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const err = {
  knee_valgus: { code: 'knee_valgus', name: 'Knee valgus', description: 'Knees cave inward during the ascent.' },
  insufficient_depth: { code: 'insufficient_depth', name: 'Insufficient depth', description: 'Hip crease stays above the knee at the bottom.' },
  lumbar_flexion: { code: 'lumbar_flexion', name: 'Lumbar flexion', description: 'Lower back rounds under load.' },
  bar_path_deviation: { code: 'bar_path_deviation', name: 'Bar path deviation', description: 'The bar drifts away from a vertical line over mid-foot.' },
  elbow_flare: { code: 'elbow_flare', name: 'Elbow flare', description: 'Elbows flare out to 90° from the torso.' },
  hip_shift: { code: 'hip_shift', name: 'Hip shift', description: 'Hips shift to one side during the lift.' },
  incomplete_lockout: { code: 'incomplete_lockout', name: 'Incomplete lockout', description: 'The rep ends before full joint extension.' },
} as const

export const exercises: Exercise[] = [
  { id: 'e1', slug: 'back-squat', name: 'Back Squat', category: 'squat', primaryMuscles: ['quadriceps', 'glutes', 'adductors'], description: 'Barbell on the upper back, squat to below parallel and stand up.', commonErrors: [err.knee_valgus, err.insufficient_depth, err.lumbar_flexion, err.hip_shift] },
  { id: 'e2', slug: 'front-squat', name: 'Front Squat', category: 'squat', primaryMuscles: ['quadriceps', 'upper back'], description: 'Barbell in the front rack, upright torso, full depth.', commonErrors: [err.insufficient_depth, err.knee_valgus, err.lumbar_flexion] },
  { id: 'e3', slug: 'bench-press', name: 'Bench Press', category: 'push', primaryMuscles: ['chest', 'triceps', 'front delts'], description: 'Lower the bar to the chest and press to lockout.', commonErrors: [err.elbow_flare, err.bar_path_deviation, err.incomplete_lockout] },
  { id: 'e4', slug: 'overhead-press', name: 'Overhead Press', category: 'push', primaryMuscles: ['shoulders', 'triceps'], description: 'Press the bar from the shoulders to overhead lockout.', commonErrors: [err.bar_path_deviation, err.lumbar_flexion, err.incomplete_lockout] },
  { id: 'e5', slug: 'deadlift', name: 'Deadlift', category: 'hinge', primaryMuscles: ['hamstrings', 'glutes', 'back'], description: 'Pull the bar from the floor to a standing lockout.', commonErrors: [err.lumbar_flexion, err.bar_path_deviation, err.incomplete_lockout, err.hip_shift] },
  { id: 'e6', slug: 'romanian-deadlift', name: 'Romanian Deadlift', category: 'hinge', primaryMuscles: ['hamstrings', 'glutes'], description: 'Hinge from standing with soft knees, bar close to the legs.', commonErrors: [err.lumbar_flexion, err.bar_path_deviation] },
  { id: 'e7', slug: 'barbell-row', name: 'Barbell Row', category: 'pull', primaryMuscles: ['lats', 'upper back', 'biceps'], description: 'Hinged torso, row the bar to the lower ribs.', commonErrors: [err.lumbar_flexion, err.incomplete_lockout] },
  { id: 'e8', slug: 'pull-up', name: 'Pull-up', category: 'pull', primaryMuscles: ['lats', 'biceps'], description: 'From a dead hang, pull until the chin clears the bar.', commonErrors: [err.incomplete_lockout] },
]

const baseWeights: Record<string, Record<string, number>> = {
  u1: { e1: 110, e2: 90, e3: 85, e4: 55, e5: 150, e6: 100, e7: 75, e8: 10 },
  u2: { e1: 170, e2: 135, e3: 130, e4: 80, e5: 220, e6: 150, e7: 110, e8: 30 },
  u3: { e1: 100, e2: 75, e3: 75, e4: 50, e5: 125, e6: 90, e7: 65, e8: 5 },
}

const templates = [
  { title: 'Lower A', exercises: ['e1', 'e6'] },
  { title: 'Upper A', exercises: ['e3', 'e7', 'e8'] },
  { title: 'Lower B', exercises: ['e5', 'e2'] },
  { title: 'Upper B', exercises: ['e4', 'e7', 'e3'] },
]

export const toIso = (d: Date) => d.toLocaleDateString('sv-SE')

export function generateWorkouts({ weeks = 16, seed = 42 } = {}): Workout[] {
  const rand = mulberry32(seed)
  const roundTo = (kg: number) => Math.max(0, Math.round(kg / 2.5) * 2.5)
  const result: Workout[] = []
  const today = new Date()
  let id = 1

  for (const athleteId of Object.keys(baseWeights)) {
    let t = 0
    for (let daysAgo = weeks * 7; daysAgo >= 1; daysAgo--) {
      const day = new Date(today)
      day.setDate(today.getDate() - daysAgo)
      const dow = day.getDay()
      if (![1, 3, 5, 6].includes(dow) || (daysAgo > 7 && rand() < 0.2)) continue
      const template = templates[t++ % templates.length]
      const progress = 1 + (weeks * 7 - daysAgo) / 7 / 100
      const sets: SetEntry[] = []
      for (const exerciseId of template.exercises) {
        const reps = 3 + Math.floor(rand() * 6)
        const weightKg = roundTo(((baseWeights[athleteId][exerciseId] * progress) / (1 + reps / 30)) * (0.97 + rand() * 0.06))
        const count = 3 + Math.floor(rand() * 3)
        for (let s = 0; s < count; s++) sets.push({ exerciseId, reps, weightKg })
      }
      result.push({ id: `w${id++}`, athleteId, date: toIso(day), title: template.title, notes: rand() < 0.15 ? 'Felt strong today.' : '', sets })
    }
  }
  return result
}
