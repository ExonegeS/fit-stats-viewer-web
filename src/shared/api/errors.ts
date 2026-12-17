import type { SerializedError } from '@reduxjs/toolkit'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'

export function errorMessage(error: FetchBaseQueryError | SerializedError | undefined): string {
  if (!error) return ''
  if ('status' in error) {
    if (error.status === 'FETCH_ERROR') return 'Network error: the server is unreachable.'
    const data = error.data as { message?: string } | undefined
    return data?.message ?? `Request failed (${error.status}).`
  }
  return error.message ?? 'Something went wrong.'
}
