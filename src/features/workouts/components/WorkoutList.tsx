import DeleteIcon from '@mui/icons-material/DeleteOutlined'
import EditIcon from '@mui/icons-material/EditOutlined'
import IconButton from '@mui/material/IconButton'
import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Typography from '@mui/material/Typography'
import { formatDate, formatKg } from '@/shared/lib'
import { summarizeSets, workoutVolume } from '../lib'
import type { Workout } from '../types'

interface WorkoutListProps {
  workouts: Workout[]
  exerciseName: (id: string) => string
  onEdit: (w: Workout) => void
  onDelete: (w: Workout) => void
}

export function WorkoutList({ workouts, exerciseName, onEdit, onDelete }: WorkoutListProps) {
  return (
    <TableContainer component={Paper} variant="outlined">
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Date</TableCell>
            <TableCell>Workout</TableCell>
            <TableCell>Exercises</TableCell>
            <TableCell align="right">Sets</TableCell>
            <TableCell align="right">Volume</TableCell>
            <TableCell align="right" />
          </TableRow>
        </TableHead>
        <TableBody>
          {workouts.map((w) => (
            <TableRow key={w.id} hover>
              <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(w.date)}</TableCell>
              <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {w.title}
                </Typography>
                {w.notes && (
                  <Typography variant="caption" color="text.secondary">
                    {w.notes}
                  </Typography>
                )}
              </TableCell>
              <TableCell>
                {summarizeSets(w.sets, exerciseName).map((line) => (
                  <Typography key={line} variant="body2">
                    {line}
                  </Typography>
                ))}
              </TableCell>
              <TableCell align="right">{w.sets.length}</TableCell>
              <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                {formatKg(workoutVolume(w.sets))}
              </TableCell>
              <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                <IconButton size="small" aria-label={`Edit ${w.title}`} onClick={() => onEdit(w)}>
                  <EditIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" aria-label={`Delete ${w.title}`} onClick={() => onDelete(w)}>
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
