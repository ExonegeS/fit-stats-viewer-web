import { createSlice } from '@reduxjs/toolkit'
import { workoutLogged } from '@/shared/events'
import { loggedOut } from '@/shared/session'

export interface Notification {
  id: string
  title: string
  message: string
  at: string
  read: boolean
}

export interface NotificationsState {
  items: Notification[]
  toastId: string | null
}

const initialState: NotificationsState = { items: [], toastId: null }

export const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    allRead(state) {
      for (const n of state.items) n.read = true
    },
    toastClosed(state) {
      state.toastId = null
    },
    cleared() {
      return initialState
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(workoutLogged, (state, { payload }) => {
        state.items.unshift({ id: payload.eventId, title: 'Workout logged', message: `"${payload.title}" on ${payload.date} was saved.`, at: payload.at, read: false })
        state.items = state.items.slice(0, 20)
        state.toastId = payload.eventId
      })
      .addCase(loggedOut, () => initialState)
  },
  selectors: {
    selectNotifications: (s) => s.items,
    selectUnreadCount: (s) => s.items.filter((n) => !n.read).length,
    selectToast: (s) => s.items.find((n) => n.id === s.toastId) ?? null,
  },
})

export const { allRead, toastClosed, cleared } = notificationsSlice.actions
export const { selectNotifications, selectUnreadCount, selectToast } = notificationsSlice.selectors
