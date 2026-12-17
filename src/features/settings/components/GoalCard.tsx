import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Slider from '@mui/material/Slider'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useState } from 'react'

interface GoalCardProps {
  weeklyGoal: number
  onSave: (goal: number) => void
  isSaving: boolean
  error: string | null
  saved: boolean
}

export function GoalCard({ weeklyGoal, onSave, isSaving, error, saved }: GoalCardProps) {
  const [goal, setGoal] = useState(weeklyGoal)
  const unchanged = goal === weeklyGoal

  return (
    <Card variant="outlined">
      <CardContent component={Stack} sx={{ gap: 1 }}>
        <Typography variant="h6">Weekly goal</Typography>
        <Typography variant="body2" color="text.secondary">
          Workouts per week. Shown on the dashboard.
        </Typography>
        <Slider value={goal} onChange={(_e, v) => setGoal(v as number)} min={0} max={8} step={1} marks valueLabelDisplay="on" sx={{ maxWidth: 360, mt: 4 }} aria-label="Weekly goal" />
        {error && <Alert severity="error">{error}</Alert>}
        {saved && unchanged && <Alert severity="success">Goal saved.</Alert>}
        <Button variant="contained" loading={isSaving} disabled={unchanged} onClick={() => onSave(goal)} sx={{ alignSelf: 'flex-start' }}>
          Save
        </Button>
      </CardContent>
    </Card>
  )
}
