import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import LinearProgress from '@mui/material/LinearProgress'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { formatDate, formatKg, formatNumber } from '@/shared/lib'
import { StatCard } from '@/shared/ui'
import type { DashboardSummary } from '../types'

interface DashboardViewProps {
  summary: DashboardSummary
  onOpenWorkouts: () => void
}

export function DashboardView({ summary, onOpenWorkouts }: DashboardViewProps) {
  const goalPct = Math.min(100, (summary.workoutsThisWeek / summary.weeklyGoal) * 100)

  return (
    <Stack sx={{ gap: 3 }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="body2" color="text.secondary">
                This week
              </Typography>
              <Typography variant="h4" component="p" sx={{ fontWeight: 700, my: 0.5 }}>
                {summary.workoutsThisWeek} / {summary.weeklyGoal}
              </Typography>
              <LinearProgress variant="determinate" value={goalPct} sx={{ height: 8, borderRadius: 4 }} aria-label="Weekly goal progress" />
              <Typography variant="caption" color="text.secondary">
                workouts vs weekly goal
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard label="Sets this week" value={formatNumber(summary.setsThisWeek)} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard label="Workouts, last 30 days" value={formatNumber(summary.workoutsLast30d)} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard label="Volume, last 30 days" value={`${formatNumber(summary.volumeLast30dKg / 1000)} t`} hint="weight × reps, all sets" />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6">Best lifts</Typography>
              <Typography variant="caption" color="text.secondary">
                Estimated one-rep max (Epley)
              </Typography>
              <List dense>
                {summary.bestLifts.map((b) => (
                  <ListItemText key={b.exerciseId} primary={`${b.exerciseName}: ${formatKg(b.e1rmKg)}`} secondary={formatDate(b.date)} sx={{ py: 0.5 }} />
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6">Recent workouts</Typography>
              <List dense>
                {summary.recentWorkouts.map((w) => (
                  <ListItemButton key={w.id} onClick={onOpenWorkouts} sx={{ px: 0 }}>
                    <ListItemText primary={w.title} secondary={`${formatDate(w.date)} · ${w.setCount} sets · ${formatKg(w.volumeKg)}`} />
                  </ListItemButton>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Stack>
  )
}
