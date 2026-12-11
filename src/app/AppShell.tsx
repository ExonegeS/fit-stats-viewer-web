import { useSelector } from 'react-redux'
import { NavLink, Outlet } from 'react-router'
import { selectUser } from '../shared/session'
import { LogoutButton } from '../features/auth'

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/workouts', label: 'Workouts' },
  { to: '/settings', label: 'Settings' },
]

export function AppShell() {
  const user = useSelector(selectUser)

  return (
    <div className="shell">
      <header className="shell-header">
        <strong>Fit Stats Viewer</strong>
        <nav>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <span>{user?.name}</span>
        <LogoutButton />
      </header>
      <main className="shell-main">
        <Outlet />
      </main>
    </div>
  )
}
