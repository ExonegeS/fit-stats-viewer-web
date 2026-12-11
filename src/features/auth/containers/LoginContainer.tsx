import { useDispatch, useSelector } from 'react-redux'
import { Navigate, useLocation, useNavigate } from 'react-router'
import { loggedIn, selectIsAuthenticated } from '../../../shared/session'
import { useLoginMutation } from '../api'
import { LoginForm } from '../components/LoginForm'

// Container: owns the logic (API call, session update, redirect) and passes plain props to the presenter.
export function LoginContainer() {
  const [login, { isLoading, error }] = useLoginMutation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const from = (location.state as { from?: string } | null)?.from ?? '/'

  if (isAuthenticated) return <Navigate to={from} replace />

  async function handleSubmit(email: string, password: string) {
    try {
      const res = await login({ email, password }).unwrap()
      dispatch(loggedIn(res))
      navigate(from, { replace: true })
    } catch {
      // the error is shown from the mutation's `error` state
    }
  }

  const message = error ? ('status' in error && error.status === 401 ? 'Invalid email or password' : 'Sign-in failed, try again') : null

  return <LoginForm onSubmit={handleSubmit} isLoading={isLoading} error={message} />
}
