import { createApi, fetchBaseQuery, type BaseQueryFn, type FetchArgs, type FetchBaseQueryError } from '@reduxjs/toolkit/query/react'
import { loggedOut, type SessionRootState } from '@/shared/session'

const rawBaseQuery = fetchBaseQuery({
  baseUrl: '/api',
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as SessionRootState).session.token
    if (token) headers.set('Authorization', `Bearer ${token}`)
    return headers
  },
})

// An expired or invalid token anywhere in the app ends the session in one place.
const baseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args, api, extra) => {
  const result = await rawBaseQuery(args, api, extra)
  if (result.error?.status === 401 && (api.getState() as SessionRootState).session.token) {
    api.dispatch(loggedOut())
  }
  return result
}

// Features add their own endpoints with baseApi.injectEndpoints(), so this file never grows per feature.
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: ['Me'],
  endpoints: () => ({}),
})
