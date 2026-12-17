import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import type { ReactNode } from 'react'

interface AsyncStateProps {
  isLoading: boolean
  error?: string | null
  isEmpty?: boolean
  emptyText?: string
  onRetry?: () => void
  children: ReactNode
}

export function AsyncState({ isLoading, error, isEmpty = false, emptyText = 'Nothing here yet.', onRetry, children }: AsyncStateProps) {
  if (isLoading) {
    return (
      <Box sx={{ display: 'grid', placeItems: 'center', py: 6 }} role="status" aria-live="polite">
        <CircularProgress aria-label="Loading" />
      </Box>
    )
  }
  if (error) {
    return (
      <Alert
        severity="error"
        action={
          onRetry && (
            <Button color="inherit" size="small" onClick={onRetry}>
              Retry
            </Button>
          )
        }
      >
        {error}
      </Alert>
    )
  }
  if (isEmpty) {
    return (
      <Typography color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
        {emptyText}
      </Typography>
    )
  }
  return <>{children}</>
}
