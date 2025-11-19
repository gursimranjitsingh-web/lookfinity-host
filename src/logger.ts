import * as Sentry from '@sentry/react'
import config from 'config'
import {
  createRoutesFromChildren,
  matchRoutes,
  useLocation,
  useNavigationType,
} from 'react-router-dom'
import { useEffect } from 'react'

// Set user dynamically after login or load user info from storage
export function setSentryUserInfo(data: object | null) {
  Sentry.setUser(data)
}

const initiateLoggerService = () => {
  const { loggerDSN, environment, lFVersion, domain } = config
  if (loggerDSN && domain) {
    try {
      Sentry.init({
        dsn: loggerDSN,
        environment: environment,
        release: lFVersion,
        integrations: [
          Sentry.reactRouterV6BrowserTracingIntegration({
            useEffect,
            useLocation,
            useNavigationType,
            createRoutesFromChildren,
            matchRoutes,
          }),
          Sentry.browserTracingIntegration(),
          Sentry.replayIntegration(),
        ],
        // Performance Monitoring
        tracesSampleRate: 1.0, //  Capture 100% of the transactions
        // Set 'tracePropagationTargets' to control for which URLs distributed tracing should be enabled
        tracePropagationTargets: [new RegExp(`${domain}/`)],
        // Session Replay
        replaysSessionSampleRate: 0.1, // This sets the sample rate at 10%. You may want to change it to 100% while in development and then sample at a lower rate in production.
        replaysOnErrorSampleRate: 1.0, // If you're not already sampling the entire session, change the sample rate to 100% when sampling sessions where errors occur.
      })
    } catch (error) {
      console.error('Failed to initialize Sentry:', error)
    }
  } else {
    console.error(
      'Sentry DSN and domain is not provided. Logger will not be initialized.',
    )
  }
}

export default initiateLoggerService
