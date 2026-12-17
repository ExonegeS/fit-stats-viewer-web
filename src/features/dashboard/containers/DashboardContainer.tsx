import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import { errorMessage } from '@/shared/api'
import { selectUser } from '@/shared/session'
import { AsyncState, PageHeader } from '@/shared/ui'
import { useGetSummaryQuery } from '../api'
import { DashboardView } from '../components/DashboardView'

export function DashboardContainer() {
  const user = useSelector(selectUser)
  const navigate = useNavigate()
  const { data, isLoading, error, refetch } = useGetSummaryQuery()

  return (
    <>
      <PageHeader title={`Hi, ${user?.name.split(' ')[0] ?? 'athlete'}`} subtitle="Your training at a glance" />
      <AsyncState isLoading={isLoading} error={error ? errorMessage(error) : null} onRetry={refetch}>
        {data && <DashboardView summary={data} onOpenWorkouts={() => navigate('/workouts')} />}
      </AsyncState>
    </>
  )
}
