import { createAction, nanoid } from '@reduxjs/toolkit'

export const workoutLogged = createAction('events/workoutLogged', (workout: { id: string; title: string; date: string }) => ({
  payload: { ...workout, eventId: nanoid(), at: new Date().toISOString() },
}))
