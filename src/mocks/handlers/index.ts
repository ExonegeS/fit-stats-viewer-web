import { authHandlers } from './auth'
import { exerciseHandlers } from './exercises'
import { settingsHandlers } from './settings'
import { statsHandlers } from './stats'
import { workoutHandlers } from './workouts'

export const handlers = [...authHandlers, ...exerciseHandlers, ...workoutHandlers, ...statsHandlers, ...settingsHandlers]
