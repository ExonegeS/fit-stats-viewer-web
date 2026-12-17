import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import SettingsBrightnessIcon from '@mui/icons-material/SettingsBrightness'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'

export type ThemeMode = 'system' | 'light' | 'dark'

export function AppearanceCard({ mode, onChange }: { mode: ThemeMode; onChange: (m: ThemeMode) => void }) {
  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Appearance
        </Typography>
        <ToggleButtonGroup exclusive value={mode} onChange={(_e, v: ThemeMode | null) => v && onChange(v)} aria-label="Theme">
          <ToggleButton value="system">
            <SettingsBrightnessIcon sx={{ mr: 1 }} fontSize="small" /> System
          </ToggleButton>
          <ToggleButton value="light">
            <LightModeIcon sx={{ mr: 1 }} fontSize="small" /> Light
          </ToggleButton>
          <ToggleButton value="dark">
            <DarkModeIcon sx={{ mr: 1 }} fontSize="small" /> Dark
          </ToggleButton>
        </ToggleButtonGroup>
      </CardContent>
    </Card>
  )
}
