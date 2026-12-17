import { baseApi } from '@/shared/api'
import type { Exercise } from './types'

export const catalogApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getExercises: build.query<Exercise[], void>({
      query: () => '/exercises',
      providesTags: ['Exercise'],
    }),
    getExercise: build.query<Exercise, string>({
      query: (slug) => `/exercises/${slug}`,
      providesTags: (_res, _err, slug) => [{ type: 'Exercise', id: slug }],
    }),
  }),
})

export const { useGetExercisesQuery, useGetExerciseQuery } = catalogApi
