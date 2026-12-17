import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useState, type SubmitEvent } from 'react'
import type { Me } from '@/shared/session'

interface ProfileViewProps {
  me: Me
  onSave: (name: string) => void
  isSaving: boolean
  error: string | null
  saved: boolean
}

export function ProfileView({ me, onSave, isSaving, error, saved }: ProfileViewProps) {
  const [name, setName] = useState(me.user.name)
  const unchanged = name.trim() === me.user.name

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSave(name)
  }

  return (
    <Stack sx={{ gap: 3, maxWidth: 640 }}>
      <Card variant="outlined" component="form" onSubmit={handleSubmit}>
        <CardContent component={Stack} sx={{ gap: 2 }}>
          <Typography variant="h6">Personal details</Typography>
          <TextField label="Name" value={name} onChange={(e) => setName(e.target.value)} required slotProps={{ htmlInput: { maxLength: 60 } }} />
          <TextField label="Email" value={me.user.email} disabled helperText="Email changes are not supported yet." />
          {error && <Alert severity="error">{error}</Alert>}
          {saved && unchanged && <Alert severity="success">Profile saved.</Alert>}
          <Button type="submit" variant="contained" loading={isSaving} disabled={unchanged} sx={{ alignSelf: 'flex-start' }}>
            Save
          </Button>
        </CardContent>
      </Card>

      <Card variant="outlined">
        <CardContent component={Stack} sx={{ gap: 1.5 }}>
          <Typography variant="h6">Organization and access</Typography>
          <Typography component="div">
            Active organization: <strong>{me.org.name}</strong> · role <Chip size="small" label={me.role} variant="outlined" />
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Permissions granted by the server for this organization:
          </Typography>
          <Stack direction="row" sx={{ gap: 1, flexWrap: 'wrap' }}>
            {me.permissions.map((p) => (
              <Chip key={p} label={p} size="small" />
            ))}
          </Stack>
          {me.memberships.length > 1 && (
            <Typography variant="body2" color="text.secondary">
              Member of: {me.memberships.map((m) => `${m.org.name} (${m.role})`).join(', ')}
            </Typography>
          )}
        </CardContent>
      </Card>
    </Stack>
  )
}
