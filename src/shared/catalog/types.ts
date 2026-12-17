export type ExerciseCategory = 'squat' | 'hinge' | 'push' | 'pull' | 'accessory'

export type MovementErrorCode =
  | 'knee_valgus'
  | 'insufficient_depth'
  | 'lumbar_flexion'
  | 'bar_path_deviation'
  | 'elbow_flare'
  | 'hip_shift'
  | 'incomplete_lockout'

export interface MovementError {
  code: MovementErrorCode
  name: string
  description: string
}

export interface Exercise {
  id: string
  slug: string
  name: string
  category: ExerciseCategory
  primaryMuscles: string[]
  description: string
  commonErrors: MovementError[]
}
