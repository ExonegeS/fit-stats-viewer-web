import AddIcon from '@mui/icons-material/Add'
import CloseIcon from '@mui/icons-material/Close'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import IconButton from '@mui/material/IconButton'
import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useState, type SubmitEvent } from 'react'
import type { Exercise } from '@/shared/catalog'
import { newRow, toWorkoutInput, validateWorkoutForm, type SetRow, type WorkoutFormValues } from '../lib'
import type { WorkoutInput } from '../types'

interface WorkoutFormDialogProps {
  initial: WorkoutFormValues
  exercises: Exercise[]
  isEdit: boolean
  isSaving: boolean
  serverError: string | null
  onSubmit: (input: WorkoutInput) => void
  onClose: () => void
}

export function WorkoutFormDialog({ initial, exercises, isEdit, isSaving, serverError, onSubmit, onClose }: WorkoutFormDialogProps) {
  const [values, setValues] = useState(initial)
  const [submitted, setSubmitted] = useState(false)
  const errors = submitted ? validateWorkoutForm(values) : {}

  const setField = <K extends keyof WorkoutFormValues>(key: K, value: WorkoutFormValues[K]) => setValues((v) => ({ ...v, [key]: value }))
  const updateRow = (key: number, patch: Partial<SetRow>) => setField('sets', values.sets.map((s) => (s.key === key ? { ...s, ...patch } : s)))
  const removeRow = (key: number) => setField('sets', values.sets.filter((s) => s.key !== key))
  const addRow = () => setField('sets', [...values.sets, newRow(values.sets.at(-1))])

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
    if (Object.keys(validateWorkoutForm(values)).length === 0) onSubmit(toWorkoutInput(values))
  }

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="md">
      <form onSubmit={handleSubmit} noValidate>
      <DialogTitle>{isEdit ? 'Edit workout' : 'Log workout'}</DialogTitle>
      <DialogContent>
        <Stack sx={{ gap: 2, pt: 1 }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ gap: 2 }}>
            <TextField label="Title" value={values.title} onChange={(e) => setField('title', e.target.value)} error={!!errors.title} helperText={errors.title} fullWidth autoFocus />
            <TextField
              label="Date"
              type="date"
              value={values.date}
              onChange={(e) => setField('date', e.target.value)}
              error={!!errors.date}
              helperText={errors.date}
              slotProps={{ inputLabel: { shrink: true } }}
              sx={{ minWidth: 180 }}
            />
          </Stack>
          <TextField label="Notes" value={values.notes} onChange={(e) => setField('notes', e.target.value)} multiline minRows={1} />

          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            Sets
          </Typography>
          {values.sets.map((s, i) => (
            <Stack key={s.key} direction="row" sx={{ gap: 1, alignItems: 'center' }}>
              <Typography variant="body2" color="text.secondary" sx={{ width: 24 }}>
                {i + 1}
              </Typography>
              <TextField select label="Exercise" size="small" value={s.exerciseId} onChange={(e) => updateRow(s.key, { exerciseId: e.target.value })} sx={{ flex: 2, minWidth: 140 }}>
                {exercises.map((ex) => (
                  <MenuItem key={ex.id} value={ex.id}>
                    {ex.name}
                  </MenuItem>
                ))}
              </TextField>
              <TextField label="Reps" type="number" size="small" value={s.reps} onChange={(e) => updateRow(s.key, { reps: e.target.value })} slotProps={{ htmlInput: { min: 1 } }} sx={{ flex: 1 }} />
              <TextField label="kg" type="number" size="small" value={s.weightKg} onChange={(e) => updateRow(s.key, { weightKg: e.target.value })} slotProps={{ htmlInput: { min: 0, step: 2.5 } }} sx={{ flex: 1 }} />
              <IconButton aria-label={`Remove set ${i + 1}`} onClick={() => removeRow(s.key)}>
                <CloseIcon fontSize="small" />
              </IconButton>
            </Stack>
          ))}
          {errors.sets && <Alert severity="warning">{errors.sets}</Alert>}
          <Button startIcon={<AddIcon />} onClick={addRow} sx={{ alignSelf: 'flex-start' }}>
            Add set
          </Button>
          {serverError && <Alert severity="error">{serverError}</Alert>}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button type="submit" variant="contained" loading={isSaving}>
          {isEdit ? 'Save changes' : 'Log workout'}
        </Button>
      </DialogActions>
      </form>
    </Dialog>
  )
}
