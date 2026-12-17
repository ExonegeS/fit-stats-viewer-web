import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { Exercise, ExerciseCategory } from '@/shared/catalog'

interface ExerciseGridProps {
  exercises: Exercise[]
  categories: ExerciseCategory[]
  category: ExerciseCategory | null
  onCategoryChange: (c: ExerciseCategory | null) => void
  onOpen: (slug: string) => void
}

export function ExerciseGrid({ exercises, categories, category, onCategoryChange, onOpen }: ExerciseGridProps) {
  return (
    <Stack sx={{ gap: 2 }}>
      <Stack direction="row" sx={{ gap: 1, flexWrap: 'wrap' }}>
        <Chip label="All" color={category === null ? 'primary' : 'default'} onClick={() => onCategoryChange(null)} />
        {categories.map((c) => (
          <Chip key={c} label={c} color={category === c ? 'primary' : 'default'} onClick={() => onCategoryChange(c)} sx={{ textTransform: 'capitalize' }} />
        ))}
      </Stack>
      <Grid container spacing={2}>
        {exercises.map((e) => (
          <Grid key={e.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card variant="outlined" sx={{ height: '100%' }}>
              <CardActionArea onClick={() => onOpen(e.slug)} sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h6">{e.name}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                    {e.primaryMuscles.join(', ')}
                  </Typography>
                  <Stack direction="row" sx={{ gap: 1 }}>
                    <Chip size="small" label={e.category} sx={{ textTransform: 'capitalize' }} />
                    <Chip size="small" variant="outlined" label={`${e.commonErrors.length} common errors`} />
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Stack>
  )
}
