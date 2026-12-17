import Alert from '@mui/material/Alert'
import Snackbar from '@mui/material/Snackbar'
import { useDispatch, useSelector } from 'react-redux'
import { selectToast, toastClosed } from '../notificationsSlice'

export function NotificationToast() {
  const dispatch = useDispatch()
  const toast = useSelector(selectToast)
  const close = () => dispatch(toastClosed())

  return (
    <Snackbar key={toast?.id} open={toast !== null} autoHideDuration={4000} onClose={close} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
      <Alert severity="success" variant="filled" onClose={close}>
        {toast?.message}
      </Alert>
    </Snackbar>
  )
}
