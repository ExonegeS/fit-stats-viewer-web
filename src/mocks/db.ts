import type { Organization, Permission, Role, User } from '@/shared/session'
import type { Workout } from '@/features/workouts'
import type { UserSettings } from '@/features/settings'
import { generateWorkouts } from './seed'

export const orgs: Organization[] = [
  { id: 'o1', name: 'Iron Temple Gym' },
  { id: 'o2', name: 'Barbell Club' },
]

export const users: User[] = [
  { id: 'u1', name: 'Ada Admin', email: 'admin@fit.local' },
  { id: 'u2', name: 'Chris Coach', email: 'coach@fit.local' },
  { id: 'u3', name: 'Alex Athlete', email: 'athlete@fit.local' },
]

export const memberships: { userId: string; orgId: string; role: Role }[] = [
  { userId: 'u1', orgId: 'o1', role: 'admin' },
  { userId: 'u2', orgId: 'o2', role: 'manager' },
  { userId: 'u2', orgId: 'o1', role: 'manager' },
  { userId: 'u3', orgId: 'o1', role: 'user' },
]

export const DEMO_PASSWORD = 'demo'

export const rolePermissions: Record<Role, Permission[]> = {
  user: ['workouts:read:own', 'workouts:write:own'],
  manager: ['workouts:read:own', 'workouts:write:own', 'workouts:read:team', 'athletes:read', 'analysis:review'],
  admin: [
    'workouts:read:own',
    'workouts:write:own',
    'workouts:read:team',
    'athletes:read',
    'analysis:review',
    'members:manage',
    'org:manage',
  ],
}

export { exercises } from './seed'
export const workouts: Workout[] = generateWorkouts()
export const settingsByUser: Record<string, UserSettings> = { u1: { weeklyGoal: 3 }, u2: { weeklyGoal: 4 }, u3: { weeklyGoal: 3 } }

let nextWorkoutId = workouts.length + 1
export const newWorkoutId = () => `w${nextWorkoutId++}`
