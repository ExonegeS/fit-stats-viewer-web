import { HttpResponse } from 'msw'
import { verifyRequest, type TokenClaims } from '../token'

export const API = '/api/v1'

export const unauthorized = () => HttpResponse.json({ message: 'Your session has expired. Please sign in again.' }, { status: 401 })
export const notFound = (what: string) => HttpResponse.json({ message: `${what} not found` }, { status: 404 })
export const badRequest = (message: string) => HttpResponse.json({ message }, { status: 400 })

export function authenticate(request: Request): TokenClaims | null {
  return verifyRequest(request)
}
