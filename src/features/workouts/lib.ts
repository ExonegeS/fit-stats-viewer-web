import { setVolume } from '@/shared/lib'
import type { SetEntry } from './types'

export const workoutVolume = (sets: SetEntry[]) => sets.reduce((sum, s) => sum + setVolume(s.weightKg, s.reps), 0)

export function summarizeSets(sets: SetEntry[], nameOf: (exerciseId: string) => string): string[] {
  const groups = new Map<string, SetEntry[]>()
  for (const s of sets) groups.set(s.exerciseId, [...(groups.get(s.exerciseId) ?? []), s])
  return [...groups].map(([id, list]) => {
    const top = Math.max(...list.map((s) => s.weightKg))
    return `${nameOf(id)} ${list.length}×${list[0].reps} @ ${top} kg`
  })
}

export interface SetRow {
  key: number
  exerciseId: string
  reps: string
  weightKg: string
}

export interface WorkoutFormValues {
  title: string
  date: string
  notes: string
  sets: SetRow[]
}

let rowKey = 0
export const newRow = (from?: Partial<SetRow>): SetRow => ({ exerciseId: '', reps: '5', weightKg: '', ...from, key: ++rowKey })

export type WorkoutFormErrors = Partial<Record<'title' | 'date' | 'sets', string>>

export function validateWorkoutForm(v: WorkoutFormValues): WorkoutFormErrors {
  const errors: WorkoutFormErrors = {}
  if (!v.title.trim()) errors.title = 'Title is required'
  if (!v.date) errors.date = 'Date is required'
  if (v.sets.length === 0) errors.sets = 'Add at least one set'
  else if (v.sets.some((s) => !s.exerciseId || !(Number(s.reps) >= 1) || !(Number(s.weightKg) >= 0) || s.weightKg === '')) {
    errors.sets = 'Every set needs an exercise, reps ≥ 1 and a weight ≥ 0'
  }
  return errors
}

export function toWorkoutInput(v: WorkoutFormValues) {
  return {
    title: v.title.trim(),
    date: v.date,
    notes: v.notes.trim(),
    sets: v.sets.map((s) => ({ exerciseId: s.exerciseId, reps: Number(s.reps), weightKg: Number(s.weightKg) })),
  }
}
