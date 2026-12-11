import type { SessionState } from './sessionSlice'

const KEY = 'fsv.session'

export function loadSession(): SessionState {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as SessionState
  } catch {
    // corrupted or blocked storage: start logged out
  }
  return { token: null, user: null }
}

export function saveSession(state: SessionState) {
  try {
    if (state.token) localStorage.setItem(KEY, JSON.stringify(state))
    else localStorage.removeItem(KEY)
  } catch {
    // storage unavailable: session lasts until reload
  }
}
