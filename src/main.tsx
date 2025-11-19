import initiateLoggerService from './logger'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import * as Sentry from '@sentry/react'

initiateLoggerService()

createRoot(document.getElementById('root')!, {
  onRecoverableError: Sentry.reactErrorHandler(),
}).render(<App />)
