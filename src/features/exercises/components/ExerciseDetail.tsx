import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { Exercise } from '@/shared/catalog'

export function ExerciseDetail({ exercise }: { exercise: Exercise }) {
  return (
    <Stack sx={{ gap: 2, maxWidth: 720 }}>
      <Typography>{exercise.description}</Typography>
      <Stack direction="row" sx={{ gap: 1, flexWrap: 'wrap' }}>
        <Chip label={exercise.category} sx={{ textTransform: 'capitalize' }} />
        {exercise.primaryMuscles.map((m) => (
          <Chip key={m} label={m} variant="outlined" />
        ))}
      </Stack>
      <Card variant="outlined">
        <CardContent>
          <Typography variant="h6">Common movement errors</Typography>
          <Typography variant="body2" color="text.secondary">
            The errors the pose-analysis module will detect for this lift.
          </Typography>
          <List dense>
            {exercise.commonErrors.map((err) => (
              <ListItem key={err.code} disableGutters>
                <ListItemText primary={err.name} secondary={err.description} />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    </Stack>
  )
}
