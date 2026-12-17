import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AuthResponse, Me, User } from './types'
import { loadSession } from './storage'

export interface SessionState {
  token: string | null
  me: Me | null
}

export interface SessionRootState {
  session: SessionState
}

export const sessionSlice = createSlice({
  name: 'session',
  initialState: loadSession,
  reducers: {
    loggedIn(state, action: PayloadAction<AuthResponse>) {
      state.token = action.payload.accessToken
      state.me = action.payload.me
    },
    loggedOut() {
      return { token: null, me: null }
    },
    userUpdated(state, action: PayloadAction<User>) {
      if (state.me) state.me.user = action.payload
    },
  },
  selectors: {
    selectToken: (s) => s.token,
    selectMe: (s) => s.me,
    selectUser: (s) => s.me?.user ?? null,
    selectOrg: (s) => s.me?.org ?? null,
    selectRole: (s) => s.me?.role ?? null,
    selectIsAuthenticated: (s) => s.token !== null && s.me !== null,
  },
})

export const { loggedIn, loggedOut, userUpdated } = sessionSlice.actions
export const { selectToken, selectMe, selectUser, selectOrg, selectRole, selectIsAuthenticated } = sessionSlice.selectors
