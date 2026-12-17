import { useDispatch, useSelector } from 'react-redux'
import { NotificationList } from '../components/NotificationList'
import { allRead, cleared, selectNotifications, selectUnreadCount } from '../notificationsSlice'

export function NotificationsMenu() {
  const dispatch = useDispatch()
  const items = useSelector(selectNotifications)
  const unread = useSelector(selectUnreadCount)
  return <NotificationList items={items} unread={unread} onOpen={() => dispatch(allRead())} onClear={() => dispatch(cleared())} />
}
