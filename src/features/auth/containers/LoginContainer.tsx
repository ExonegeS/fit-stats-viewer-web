import Box from '@mui/material/Box'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, useLocation } from 'react-router'
import { loggedIn, selectIsAuthenticated } from '@/shared/session'
import { useLoginMutation } from '../api'
import { LoginForm } from '../components/LoginForm'

const mocksEnabled = import.meta.env.VITE_USE_MOCKS !== 'false'
const demoEmails = ['admin@fit.local', 'coach@fit.local', 'athlete@fit.local']

export function LoginContainer() {
  const [login, { isLoading, error }] = useLoginMutation()
  const dispatch = useDispatch()
  const location = useLocation()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const from = (location.state as { from?: string } | null)?.from ?? '/'

  if (isAuthenticated) return <Navigate to={from} replace />

  async function handleSubmit(email: string, password: string) {
    try {
      const res = await login({ email, password }).unwrap()
      dispatch(loggedIn(res))
    } catch {}
  }

  const message = error ? ('status' in error && error.status === 401 ? 'Invalid email or password' : 'Sign-in failed, try again') : null

  return (
    <Box sx={{ minHeight: '100svh', display: 'grid', placeItems: 'center', p: 2, bgcolor: 'background.default' }}>
      <LoginForm onSubmit={handleSubmit} isLoading={isLoading} error={message} demoEmails={mocksEnabled ? demoEmails : []} />
    </Box>
  )
}
