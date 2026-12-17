import { useState } from 'react'
import { errorMessage } from '@/shared/api'
import { useGetExercisesQuery } from '@/shared/catalog'
import { AsyncState, PageHeader } from '@/shared/ui'
import { useGetProgressQuery } from '../api'
import { ProgressCharts } from '../components/ProgressCharts'
import { ProgressFilters } from '../components/ProgressFilters'

export function ProgressContainer() {
  const [exerciseId, setExerciseId] = useState('e1')
  const [weeks, setWeeks] = useState(12)
  const { data: exercises = [] } = useGetExercisesQuery()
  const { data, isLoading, isFetching, error, refetch } = useGetProgressQuery({ exerciseId, weeks })
  const exerciseName = exercises.find((e) => e.id === exerciseId)?.name ?? 'Exercise'

  return (
    <>
      <PageHeader title="Progress" subtitle="Training volume and strength trends" />
      <ProgressFilters exercises={exercises} exerciseId={exerciseId} weeks={weeks} onExerciseChange={setExerciseId} onWeeksChange={setWeeks} />
      <AsyncState isLoading={isLoading} error={error ? errorMessage(error) : null} onRetry={refetch}>
        {data && <ProgressCharts data={data} exerciseName={exerciseName} isFetching={isFetching} />}
      </AsyncState>
    </>
  )
}
