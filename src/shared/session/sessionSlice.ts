import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { User } from './types'
import { loadSession } from './storage'

export interface SessionState {
  token: string | null
  user: User | null
}

// Lets shared code read the session without importing the app's full RootState.
export interface SessionRootState {
  session: SessionState
}

export const sessionSlice = createSlice({
  name: 'session',
  initialState: loadSession,
  reducers: {
    loggedIn(state, action: PayloadAction<{ token: string; user: User }>) {
      state.token = action.payload.token
      state.user = action.payload.user
    },
    loggedOut() {
      return { token: null, user: null }
    },
    userUpdated(state, action: PayloadAction<User>) {
      state.user = action.payload
    },
  },
  selectors: {
    selectToken: (s) => s.token,
    selectUser: (s) => s.user,
    selectIsAuthenticated: (s) => s.token !== null,
  },
})

export const { loggedIn, loggedOut, userUpdated } = sessionSlice.actions
export const { selectToken, selectUser, selectIsAuthenticated } = sessionSlice.selectors
