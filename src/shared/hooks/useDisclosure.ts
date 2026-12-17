import { useState } from 'react'

export function useDisclosure<T = undefined>() {
  const [state, setState] = useState<{ open: boolean; data: T | null }>({ open: false, data: null })
  return {
    isOpen: state.open,
    data: state.data,
    open: (data: T | null = null) => setState({ open: true, data }),
    close: () => setState({ open: false, data: null }),
  }
}
