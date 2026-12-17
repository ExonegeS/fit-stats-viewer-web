import { baseApi } from '@/shared/api'
import type { DashboardSummary } from './types'

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getSummary: build.query<DashboardSummary, void>({
      query: () => '/stats/summary',
      providesTags: ['Stats'],
    }),
  }),
})

export const { useGetSummaryQuery } = dashboardApi
