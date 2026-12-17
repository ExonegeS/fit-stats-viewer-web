export interface WeeklyPoint {
  weekStart: string
  volumeKg: number
  workouts: number
}

export interface OneRepMaxPoint {
  date: string
  e1rmKg: number
}

export interface ProgressParams {
  exerciseId: string
  weeks: number
}

export interface ProgressResponse {
  weekly: WeeklyPoint[]
  e1rm: OneRepMaxPoint[]
}
