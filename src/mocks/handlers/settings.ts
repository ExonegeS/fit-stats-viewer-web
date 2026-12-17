import { delay, http, HttpResponse } from 'msw'
import type { UserSettings } from '@/features/settings'
import { settingsByUser } from '../db'
import { API, authenticate, badRequest, unauthorized } from './http'

export const settingsHandlers = [
  http.get(`${API}/settings`, async ({ request }) => {
    const claims = authenticate(request)
    if (!claims) return unauthorized()
    await delay(250)
    return HttpResponse.json<UserSettings>(settingsByUser[claims.sub] ?? { weeklyGoal: 3 })
  }),

  http.put(`${API}/settings`, async ({ request }) => {
    const claims = authenticate(request)
    if (!claims) return unauthorized()
    const input = (await request.json()) as UserSettings
    await delay(350)
    if (!Number.isInteger(input.weeklyGoal) || input.weeklyGoal < 1 || input.weeklyGoal > 7) return badRequest('Weekly goal must be between 1 and 7')
    settingsByUser[claims.sub] = { weeklyGoal: input.weeklyGoal }
    return HttpResponse.json<UserSettings>(settingsByUser[claims.sub])
  }),
]
