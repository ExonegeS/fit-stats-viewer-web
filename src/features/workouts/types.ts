export interface SetEntry {
  exerciseId: string
  reps: number
  weightKg: number
}

export interface Workout {
  id: string
  athleteId: string
  date: string
  title: string
  notes: string
  sets: SetEntry[]
}

export type WorkoutInput = Omit<Workout, 'id' | 'athleteId'>
