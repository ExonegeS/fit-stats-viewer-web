import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import type { Exercise } from '@/shared/catalog'

interface ProgressFiltersProps {
  exercises: Exercise[]
  exerciseId: string
  weeks: number
  onExerciseChange: (id: string) => void
  onWeeksChange: (weeks: number) => void
}

const weekOptions = [8, 12, 16]

export function ProgressFilters({ exercises, exerciseId, weeks, onExerciseChange, onWeeksChange }: ProgressFiltersProps) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ gap: 2, mb: 2 }}>
      <TextField select size="small" label="Exercise" value={exercises.length ? exerciseId : ''} onChange={(e) => onExerciseChange(e.target.value)} sx={{ minWidth: 220 }}>
        {exercises.map((e) => (
          <MenuItem key={e.id} value={e.id}>
            {e.name}
          </MenuItem>
        ))}
      </TextField>
      <ToggleButtonGroup size="small" exclusive value={weeks} onChange={(_e, v: number | null) => v && onWeeksChange(v)} aria-label="Period">
        {weekOptions.map((w) => (
          <ToggleButton key={w} value={w}>
            {w} weeks
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Stack>
  )
}
