import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import Button from '@mui/material/Button'
import { Link, useParams } from 'react-router'
import { errorMessage } from '@/shared/api'
import { useGetExerciseQuery } from '@/shared/catalog'
import { AsyncState, PageHeader } from '@/shared/ui'
import { ExerciseDetail } from '../components/ExerciseDetail'

export function ExerciseDetailContainer() {
  const { slug = '' } = useParams()
  const { data, isLoading, error, refetch } = useGetExerciseQuery(slug)

  return (
    <>
      <Button component={Link} to="/exercises" startIcon={<ArrowBackIcon />} sx={{ mb: 1 }}>
        All exercises
      </Button>
      <PageHeader title={data?.name ?? 'Exercise'} />
      <AsyncState isLoading={isLoading} error={error ? errorMessage(error) : null} onRetry={refetch}>
        {data && <ExerciseDetail exercise={data} />}
      </AsyncState>
    </>
  )
}
