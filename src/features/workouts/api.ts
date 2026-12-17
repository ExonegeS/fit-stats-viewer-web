import { baseApi } from '@/shared/api'
import type { Workout, WorkoutInput } from './types'

export const workoutsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getWorkouts: build.query<Workout[], string>({
      query: (q) => ({ url: '/workouts', params: q ? { q } : undefined }),
      providesTags: ['Workout'],
    }),
    addWorkout: build.mutation<Workout, WorkoutInput>({
      query: (body) => ({ url: '/workouts', method: 'POST', body }),
      invalidatesTags: ['Workout', 'Stats'],
    }),
    updateWorkout: build.mutation<Workout, { id: string; input: WorkoutInput }>({
      query: ({ id, input }) => ({ url: `/workouts/${id}`, method: 'PUT', body: input }),
      invalidatesTags: ['Workout', 'Stats'],
    }),
    deleteWorkout: build.mutation<void, string>({
      query: (id) => ({ url: `/workouts/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Workout', 'Stats'],
    }),
  }),
})

export const { useGetWorkoutsQuery, useAddWorkoutMutation, useUpdateWorkoutMutation, useDeleteWorkoutMutation } = workoutsApi
