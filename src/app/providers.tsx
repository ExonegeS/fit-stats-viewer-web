import { Provider } from 'react-redux'
import { RouterProvider } from 'react-router'
import { store } from './store'
import { router } from './router'

export function Providers() {
  return (
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  )
}
