import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: {
    light: { palette: { primary: { main: '#5b3cc4' }, background: { default: '#f6f5fa' } } },
    dark: { palette: { primary: { main: '#a98bff' } } },
  },
  typography: {
    fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif",
  },
  shape: { borderRadius: 10 },
})
