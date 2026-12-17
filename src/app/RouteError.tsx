import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

export function RouteError() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : error instanceof Error ? error.message : 'Unknown error'

  return (
    <Box sx={{ p: 4, maxWidth: 640, mx: 'auto' }}>
      <Alert severity="error" sx={{ mb: 2 }}>
        Something went wrong: {message}
      </Alert>
      <Button component={Link} to="/dashboard" variant="outlined">
        Back to dashboard
      </Button>
    </Box>
  )
}
