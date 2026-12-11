import { configureStore, createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit'
import { baseApi } from '../shared/api/baseApi'
import { sessionSlice, loggedIn, loggedOut, userUpdated, saveSession } from '../shared/session'

// Side effects live in listeners, so reducers stay pure and predictable.
const listener = createListenerMiddleware()

listener.startListening({
  matcher: isAnyOf(loggedIn, loggedOut, userUpdated),
  effect: (_action, api) => saveSession((api.getState() as RootState).session),
})

listener.startListening({
  actionCreator: loggedOut,
  effect: (_action, api) => {
    api.dispatch(baseApi.util.resetApiState())
  },
})

export const store = configureStore({
  reducer: {
    [sessionSlice.reducerPath]: sessionSlice.reducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefault) => getDefault().prepend(listener.middleware).concat(baseApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
