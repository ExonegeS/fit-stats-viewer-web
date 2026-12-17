import { configureStore, createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit'
import { baseApi } from '@/shared/api'
import { notificationsSlice } from '@/features/notifications'
import { sessionSlice, loggedIn, loggedOut, userUpdated, saveSession } from '@/shared/session'

const listener = createListenerMiddleware()
const startAppListening = listener.startListening.withTypes<RootState, AppDispatch>()

startAppListening({
  matcher: isAnyOf(loggedIn, loggedOut, userUpdated),
  effect: (_action, api) => saveSession(api.getState().session),
})

startAppListening({
  actionCreator: loggedOut,
  effect: (_action, api) => {
    api.dispatch(baseApi.util.resetApiState())
  },
})

export const store = configureStore({
  reducer: {
    [sessionSlice.reducerPath]: sessionSlice.reducer,
    [notificationsSlice.reducerPath]: notificationsSlice.reducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefault) => getDefault().prepend(listener.middleware).concat(baseApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
