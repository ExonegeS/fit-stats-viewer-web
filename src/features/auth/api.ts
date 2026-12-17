import { baseApi } from '@/shared/api'
import type { AuthResponse, Me } from '@/shared/session'
import type { LoginRequest, ProfileUpdate } from './types'

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<AuthResponse, LoginRequest>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
    }),
    me: build.query<Me, void>({
      query: () => '/me',
      providesTags: ['Me'],
    }),
    updateProfile: build.mutation<Me, ProfileUpdate>({
      query: (body) => ({ url: '/me', method: 'PATCH', body }),
      invalidatesTags: ['Me'],
    }),
  }),
})

export const { useLoginMutation, useMeQuery, useUpdateProfileMutation } = authApi
