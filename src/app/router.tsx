import { createBrowserRouter, Navigate } from 'react-router'
import { LoginPage, ProfilePage } from '@/features/auth'
import { DashboardPage } from '@/features/dashboard'
import { ExerciseDetailPage, ExercisesPage } from '@/features/exercises'
import { ProgressPage } from '@/features/progress'
import { SettingsPage } from '@/features/settings'
import { WorkoutsPage } from '@/features/workouts'
import { AppShell } from './AppShell'
import { RequireAuth } from './RequireAuth'
import { RouteError } from './RouteError'

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    path: '/',
    element: (
      <RequireAuth>
        <AppShell />
      </RequireAuth>
    ),
    children: [
      {
        errorElement: <RouteError />,
        children: [
          { index: true, element: <Navigate to="/dashboard" replace /> },
          { path: 'dashboard', element: <DashboardPage /> },
          { path: 'workouts', element: <WorkoutsPage /> },
          { path: 'progress', element: <ProgressPage /> },
          { path: 'exercises', element: <ExercisesPage /> },
          { path: 'exercises/:slug', element: <ExerciseDetailPage /> },
          { path: 'settings', element: <SettingsPage /> },
          { path: 'profile', element: <ProfilePage /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])
