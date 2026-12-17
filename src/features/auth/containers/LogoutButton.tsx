import LogoutIcon from '@mui/icons-material/Logout'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import { useDispatch } from 'react-redux'
import { loggedOut } from '@/shared/session'

export function LogoutButton() {
  const dispatch = useDispatch()
  return (
    <Tooltip title="Log out">
      <IconButton onClick={() => dispatch(loggedOut())} aria-label="Log out">
        <LogoutIcon />
      </IconButton>
    </Tooltip>
  )
}
