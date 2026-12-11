import { delay, http, HttpResponse } from 'msw'
import type { LoginRequest, LoginResponse } from '../features/auth'
import type { User } from '../shared/session'

const demoUser: User = { id: 'u1', name: 'Demo User', email: 'demo@fit.local' }
const TOKEN = 'mock-token'

function authorized(request: Request) {
  return request.headers.get('Authorization') === `Bearer ${TOKEN}`
}

export const handlers = [
  http.post('/api/auth/login', async ({ request }) => {
    const body = (await request.json()) as LoginRequest
    await delay(500)
    if (body.password !== 'demo') {
      return HttpResponse.json({ message: 'invalid credentials' }, { status: 401 })
    }
    return HttpResponse.json<LoginResponse>({ token: TOKEN, user: { ...demoUser, email: body.email } })
  }),

  http.get('/api/me', async ({ request }) => {
    await delay(300)
    if (!authorized(request)) return new HttpResponse(null, { status: 401 })
    return HttpResponse.json(demoUser)
  }),
]
