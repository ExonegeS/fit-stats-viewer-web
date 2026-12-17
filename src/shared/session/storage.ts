import type { SessionState } from './sessionSlice'

const KEY = 'fsv.v1.session'
const empty: SessionState = { token: null, me: null }

function isSessionState(v: unknown): v is SessionState {
  if (typeof v !== 'object' || v === null) return false
  const s = v as Record<string, unknown>
  return typeof s.token === 'string' && typeof s.me === 'object' && s.me !== null
}

export function loadSession(): SessionState {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    if (isSessionState(parsed)) return parsed
  } catch {}
  return empty
}

export function saveSession(state: SessionState) {
  try {
    if (state.token) localStorage.setItem(KEY, JSON.stringify(state))
    else localStorage.removeItem(KEY)
  } catch {}
}
