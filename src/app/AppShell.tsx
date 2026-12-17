import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { useSelector } from 'react-redux'
import { Link, NavLink, Outlet } from 'react-router'
import { LogoutButton } from '@/features/auth'
import { NotificationsMenu, NotificationToast } from '@/features/notifications'
import { selectMe } from '@/shared/session'

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/workouts', label: 'Workouts' },
  { to: '/progress', label: 'Progress' },
  { to: '/exercises', label: 'Exercises' },
  { to: '/settings', label: 'Settings' },
]

export function AppShell() {
  const me = useSelector(selectMe)

  return (
    <Box sx={{ minHeight: '100svh', bgcolor: 'background.default' }}>
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Toolbar sx={{ gap: 2, flexWrap: 'wrap' }}>
          <Typography variant="h6" component="span" sx={{ fontWeight: 700 }}>
            Fit Stats
          </Typography>
          <Stack direction="row" component="nav" sx={{ gap: 0.5, flexGrow: 1, flexWrap: 'wrap' }}>
            {links.map((l) => (
              <Button key={l.to} component={NavLink} to={l.to} color="inherit" sx={{ '&.active': { color: 'primary.main', bgcolor: 'action.selected' } }}>
                {l.label}
              </Button>
            ))}
          </Stack>
          <NotificationsMenu />
          {me && (
            <Button component={Link} to="/profile" color="inherit" sx={{ textTransform: 'none', textAlign: 'right' }}>
              <Stack sx={{ alignItems: 'flex-end' }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {me.user.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {me.org.name}
                </Typography>
              </Stack>
            </Button>
          )}
          {me && <Chip label={me.role} size="small" variant="outlined" />}
          <LogoutButton />
        </Toolbar>
      </AppBar>
      <Container component="main" maxWidth="lg" sx={{ py: 3 }}>
        <Outlet />
      </Container>
      <NotificationToast />
    </Box>
  )
}
