import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import { BarChart } from '@mui/x-charts/BarChart'
import { LineChart } from '@mui/x-charts/LineChart'
import { formatKg } from '@/shared/lib'
import type { ProgressResponse } from '../types'

const primary = 'var(--mui-palette-primary-main)'
const shortDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })

interface ProgressChartsProps {
  data: ProgressResponse
  exerciseName: string
  isFetching: boolean
}

export function ProgressCharts({ data, exerciseName, isFetching }: ProgressChartsProps) {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, lg: 6 }}>
        <Card variant="outlined">
          <CardContent>
            <Typography variant="h6">Weekly training volume</Typography>
            <Typography variant="caption" color="text.secondary">
              Sum of weight × reps per week, all exercises
            </Typography>
            <BarChart
              height={300}
              loading={isFetching}
              xAxis={[{ scaleType: 'band', data: data.weekly.map((w) => shortDate(w.weekStart)) }]}
              yAxis={[{ valueFormatter: (v: number) => `${v / 1000} t`, width: 50 }]}
              series={[{ data: data.weekly.map((w) => w.volumeKg), label: 'Volume', color: primary, valueFormatter: (v) => formatKg(v ?? 0) }]}
              hideLegend
            />
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12, lg: 6 }}>
        <Card variant="outlined">
          <CardContent>
            <Typography variant="h6">{exerciseName}: estimated 1RM</Typography>
            <Typography variant="caption" color="text.secondary">
              Best set of each session, Epley formula
            </Typography>
            <LineChart
              height={300}
              loading={isFetching}
              xAxis={[{ scaleType: 'point', data: data.e1rm.map((p) => shortDate(p.date)) }]}
              yAxis={[{ width: 50 }]}
              series={[{ data: data.e1rm.map((p) => p.e1rmKg), label: 'e1RM', color: primary, curve: 'linear', valueFormatter: (v) => formatKg(v ?? 0), showMark: true }]}
              hideLegend
            />
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}
