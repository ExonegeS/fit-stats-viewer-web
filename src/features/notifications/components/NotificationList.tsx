import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import ListItemText from '@mui/material/ListItemText'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import NotificationsIcon from '@mui/icons-material/NotificationsNone'
import { useState } from 'react'
import type { Notification } from '../notificationsSlice'

interface NotificationListProps {
  items: Notification[]
  unread: number
  onOpen: () => void
  onClear: () => void
}

export function NotificationList({ items, unread, onOpen, onClear }: NotificationListProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)

  return (
    <>
      <IconButton
        aria-label={`Notifications, ${unread} unread`}
        onClick={(e) => {
          setAnchor(e.currentTarget)
          onOpen()
        }}
      >
        <Badge badgeContent={unread} color="primary">
          <NotificationsIcon />
        </Badge>
      </IconButton>
      <Menu anchorEl={anchor} open={anchor !== null} onClose={() => setAnchor(null)} slotProps={{ paper: { sx: { width: 340 } } }}>
        <Stack direction="row" sx={{ px: 2, py: 1, justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="subtitle2">Notifications</Typography>
          {items.length > 0 && (
            <Button size="small" onClick={onClear}>
              Clear
            </Button>
          )}
        </Stack>
        <Divider />
        {items.length === 0 && (
          <Box sx={{ px: 2, py: 3 }}>
            <Typography variant="body2" color="text.secondary">
              No notifications yet. Log a workout to get one.
            </Typography>
          </Box>
        )}
        {items.map((n) => (
          <MenuItem key={n.id} onClick={() => setAnchor(null)} sx={{ whiteSpace: 'normal' }}>
            <ListItemText primary={n.title} secondary={`${n.message} · ${new Date(n.at).toLocaleTimeString()}`} />
          </MenuItem>
        ))}
      </Menu>
    </>
  )
}
