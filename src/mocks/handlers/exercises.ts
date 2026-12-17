import { delay, http, HttpResponse } from 'msw'
import type { Exercise } from '@/shared/catalog'
import { exercises } from '../db'
import { API, authenticate, notFound, unauthorized } from './http'

export const exerciseHandlers = [
  http.get(`${API}/exercises`, async ({ request }) => {
    if (!authenticate(request)) return unauthorized()
    await delay(300)
    return HttpResponse.json<Exercise[]>(exercises)
  }),

  http.get(`${API}/exercises/:slug`, async ({ request, params }) => {
    if (!authenticate(request)) return unauthorized()
    await delay(250)
    const exercise = exercises.find((e) => e.slug === params.slug)
    return exercise ? HttpResponse.json<Exercise>(exercise) : notFound('Exercise')
  }),
]
