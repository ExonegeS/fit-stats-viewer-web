import { baseApi } from '../../shared/api/baseApi'
import type { User } from '../../shared/session'
import type { LoginRequest, LoginResponse } from './types'

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
    }),
    me: build.query<User, void>({
      query: () => '/me',
      providesTags: ['Me'],
    }),
  }),
})

export const { useLoginMutation, useMeQuery } = authApi
