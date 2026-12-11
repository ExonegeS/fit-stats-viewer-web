import { useState, type SubmitEvent } from 'react'

interface LoginFormProps {
  onSubmit: (email: string, password: string) => void
  isLoading: boolean
  error: string | null
}

// Presenter: renders and reports user input; knows nothing about Redux, the API or routing.
export function LoginForm({ onSubmit, isLoading, error }: LoginFormProps) {
  const [email, setEmail] = useState('demo@fit.local')
  const [password, setPassword] = useState('')

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSubmit(email, password)
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h1>Sign in</h1>
      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <label>
        Password
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Signing in…' : 'Sign in'}
      </button>
      <small>Mock login: any email, password "demo"</small>
    </form>
  )
}
