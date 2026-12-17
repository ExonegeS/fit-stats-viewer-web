export type Role = 'admin' | 'manager' | 'user'

export type Permission =
  | 'workouts:read:own'
  | 'workouts:write:own'
  | 'workouts:read:team'
  | 'athletes:read'
  | 'members:manage'
  | 'org:manage'
  | 'analysis:review'

export interface User {
  id: string
  name: string
  email: string
}

export interface Organization {
  id: string
  name: string
}

export interface Membership {
  org: Organization
  role: Role
}

export interface Me {
  user: User
  org: Organization
  role: Role
  permissions: Permission[]
  memberships: Membership[]
}

export interface AuthResponse {
  accessToken: string
  me: Me
}
