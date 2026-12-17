import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useState, type SubmitEvent } from 'react'

interface LoginFormProps {
  onSubmit: (email: string, password: string) => void
  isLoading: boolean
  error: string | null
  demoEmails?: string[]
}

export function LoginForm({ onSubmit, isLoading, error, demoEmails = [] }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSubmit(email, password)
  }

  return (
    <Card component="form" onSubmit={handleSubmit} variant="outlined" sx={{ width: '100%', maxWidth: 400 }}>
      <CardContent component={Stack} sx={{ gap: 2, p: 4 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700 }}>
          Sign in
        </Typography>
        <TextField label="Email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
        <TextField label="Password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <Alert severity="error">{error}</Alert>}
        <Button type="submit" variant="contained" size="large" loading={isLoading}>
          Sign in
        </Button>
        {demoEmails.length > 0 && (
          <Stack sx={{ gap: 1 }}>
            <Typography variant="caption" color="text.secondary">
              Demo accounts (password "demo"):
            </Typography>
            <Stack direction="row" sx={{ gap: 1, flexWrap: 'wrap' }}>
              {demoEmails.map((d) => (
                <Chip key={d} label={d} size="small" onClick={() => setEmail(d)} />
              ))}
            </Stack>
          </Stack>
        )}
      </CardContent>
    </Card>
  )
}
