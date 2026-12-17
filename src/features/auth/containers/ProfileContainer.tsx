import { useDispatch, useSelector } from 'react-redux'
import { errorMessage } from '@/shared/api'
import { selectMe, userUpdated } from '@/shared/session'
import { PageHeader } from '@/shared/ui'
import { useUpdateProfileMutation } from '../api'
import { ProfileView } from '../components/ProfileView'

export function ProfileContainer() {
  const me = useSelector(selectMe)
  const dispatch = useDispatch()
  const [updateProfile, { isLoading, error, isSuccess }] = useUpdateProfileMutation()

  if (!me) return null

  async function handleSave(name: string) {
    try {
      const updated = await updateProfile({ name }).unwrap()
      dispatch(userUpdated(updated.user))
    } catch {}
  }

  return (
    <>
      <PageHeader title="Profile" subtitle="Your account and what you can access" />
      <ProfileView me={me} onSave={handleSave} isSaving={isLoading} error={error ? errorMessage(error) : null} saved={isSuccess} />
    </>
  )
}
