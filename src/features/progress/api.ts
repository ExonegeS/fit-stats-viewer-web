import { baseApi } from '@/shared/api'
import type { ProgressParams, ProgressResponse } from './types'

export const progressApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProgress: build.query<ProgressResponse, ProgressParams>({
      query: ({ exerciseId, weeks }) => ({ url: '/stats/progress', params: { exerciseId, weeks } }),
      providesTags: ['Stats'],
    }),
  }),
})

export const { useGetProgressQuery } = progressApi
