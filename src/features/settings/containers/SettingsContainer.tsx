import Stack from '@mui/material/Stack'
import { useColorScheme } from '@mui/material/styles'
import { errorMessage } from '@/shared/api'
import { AsyncState, PageHeader } from '@/shared/ui'
import { useGetSettingsQuery, useUpdateSettingsMutation } from '../api'
import { AppearanceCard } from '../components/AppearanceCard'
import { GoalCard } from '../components/GoalCard'

export function SettingsContainer() {
  const { mode, setMode } = useColorScheme()
  const { data, isLoading, error, refetch } = useGetSettingsQuery()
  const [updateSettings, saveState] = useUpdateSettingsMutation()

  return (
    <>
      <PageHeader title="Settings" />
      <Stack sx={{ gap: 2, maxWidth: 640 }}>
        <AppearanceCard mode={mode ?? 'system'} onChange={setMode} />
        <AsyncState isLoading={isLoading} error={error ? errorMessage(error) : null} onRetry={refetch}>
          {data && (
            <GoalCard
              weeklyGoal={data.weeklyGoal}
              onSave={(weeklyGoal) => updateSettings({ weeklyGoal })}
              isSaving={saveState.isLoading}
              error={saveState.error ? errorMessage(saveState.error) : null}
              saved={saveState.isSuccess}
            />
          )}
        </AsyncState>
      </Stack>
    </>
  )
}
