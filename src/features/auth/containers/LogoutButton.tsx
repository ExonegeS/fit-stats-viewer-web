import { useDispatch } from 'react-redux'
import { loggedOut } from '../../../shared/session'

export function LogoutButton() {
  const dispatch = useDispatch()
  return <button onClick={() => dispatch(loggedOut())}>Log out</button>
}
