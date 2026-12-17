import { useState } from 'react'
import { useNavigate } from 'react-router'
import { errorMessage } from '@/shared/api'
import { useGetExercisesQuery, type ExerciseCategory } from '@/shared/catalog'
import { AsyncState, PageHeader } from '@/shared/ui'
import { ExerciseGrid } from '../components/ExerciseGrid'

const categories: ExerciseCategory[] = ['squat', 'hinge', 'push', 'pull']

export function ExercisesContainer() {
  const { data = [], isLoading, error, refetch } = useGetExercisesQuery()
  const [category, setCategory] = useState<ExerciseCategory | null>(null)
  const navigate = useNavigate()
  const visible = category ? data.filter((e) => e.category === category) : data

  return (
    <>
      <PageHeader title="Exercises" subtitle="Lift catalog and the movement errors to watch for" />
      <AsyncState isLoading={isLoading} error={error ? errorMessage(error) : null} onRetry={refetch} isEmpty={data.length === 0}>
        <ExerciseGrid exercises={visible} categories={categories} category={category} onCategoryChange={setCategory} onOpen={(slug) => navigate(`/exercises/${slug}`)} />
      </AsyncState>
    </>
  )
}
