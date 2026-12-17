import { delay, http, HttpResponse } from 'msw'
import type { LoginRequest, ProfileUpdate } from '@/features/auth'
import type { AuthResponse, Me } from '@/shared/session'
import { DEMO_PASSWORD, memberships, orgs, rolePermissions, users } from '../db'
import { issueToken, verifyRequest } from '../token'
import { API, badRequest, unauthorized } from './http'

function buildMe(userId: string, orgId: string): Me | null {
  const user = users.find((u) => u.id === userId)
  const own = memberships.filter((m) => m.userId === userId)
  const active = own.find((m) => m.orgId === orgId)
  if (!user || !active) return null
  const orgById = (id: string) => orgs.find((o) => o.id === id)!
  return {
    user,
    org: orgById(active.orgId),
    role: active.role,
    permissions: rolePermissions[active.role],
    memberships: own.map((m) => ({ org: orgById(m.orgId), role: m.role })),
  }
}

export const authHandlers = [
  http.post(`${API}/auth/login`, async ({ request }) => {
    const { email, password } = (await request.json()) as LoginRequest
    await delay(500)
    const user = users.find((u) => u.email === email.trim().toLowerCase())
    const firstOrg = memberships.find((m) => m.userId === user?.id)
    if (!user || !firstOrg || password !== DEMO_PASSWORD) {
      return HttpResponse.json({ message: 'invalid credentials' }, { status: 401 })
    }
    const me = buildMe(user.id, firstOrg.orgId)!
    const accessToken = issueToken({ sub: user.id, org_id: me.org.id, role: me.role, email: user.email, name: user.name })
    return HttpResponse.json<AuthResponse>({ accessToken, me })
  }),

  http.get(`${API}/me`, async ({ request }) => {
    await delay(300)
    const claims = verifyRequest(request)
    const me = claims && buildMe(claims.sub, claims.org_id)
    return me ? HttpResponse.json<Me>(me) : unauthorized()
  }),

  http.patch(`${API}/me`, async ({ request }) => {
    const claims = verifyRequest(request)
    if (!claims) return unauthorized()
    const { name } = (await request.json()) as ProfileUpdate
    await delay(400)
    if (!name?.trim()) return badRequest('Name is required')
    const user = users.find((u) => u.id === claims.sub)!
    user.name = name.trim()
    return HttpResponse.json<Me>(buildMe(claims.sub, claims.org_id)!)
  }),
]
