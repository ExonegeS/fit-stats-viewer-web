import type { Role } from '@/shared/session'

export interface TokenClaims {
  sub: string
  org_id: string
  role: Role
  email: string
  name: string
  exp: number
}

const TTL_SECONDS = 60 * 60

function base64url(s: string) {
  return btoa(String.fromCharCode(...new TextEncoder().encode(s)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

function fromBase64url(s: string) {
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'))
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))
}

export function issueToken(claims: Omit<TokenClaims, 'exp'>): string {
  const header = base64url(JSON.stringify({ alg: 'none', typ: 'JWT' }))
  const payload = base64url(JSON.stringify({ ...claims, exp: Math.floor(Date.now() / 1000) + TTL_SECONDS }))
  return `${header}.${payload}.mock`
}

export function verifyRequest(request: Request): TokenClaims | null {
  const auth = request.headers.get('Authorization')
  if (!auth?.startsWith('Bearer ')) return null
  try {
    const claims = JSON.parse(fromBase64url(auth.slice(7).split('.')[1])) as TokenClaims
    return claims.exp > Date.now() / 1000 ? claims : null
  } catch {
    return null
  }
}
