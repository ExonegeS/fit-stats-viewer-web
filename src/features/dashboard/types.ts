export interface BestLift {
  exerciseId: string
  exerciseName: string
  e1rmKg: number
  date: string
}

export interface RecentWorkout {
  id: string
  title: string
  date: string
  setCount: number
  volumeKg: number
}

export interface DashboardSummary {
  workoutsThisWeek: number
  weeklyGoal: number
  setsThisWeek: number
  workoutsLast30d: number
  volumeLast30dKg: number
  bestLifts: BestLift[]
  recentWorkouts: RecentWorkout[]
}
