import { FC, Suspense } from 'react'
import { Amplify } from 'aws-amplify'
import { defaultStorage } from 'aws-amplify/utils'
import { cognitoUserPoolsTokenProvider } from 'aws-amplify/auth/cognito'
import AuthConfig from 'config/auth'
import * as Sentry from '@sentry/react'
import { Provider } from 'react-redux'
import store, { persistor } from 'stores/store'
import { PersistGate } from 'redux-persist/integration/react'
import { ApolloProvider } from '@apollo/client'
import client from './apollo'
import InternetChecker from 'components/InternetChecker'
import CustomMessageAlerts from 'components/alerts/MessageAlerts'
import AppRouterProvider from 'routes'

// import AppRouterProvider from 'routes'
// import { ThemeProvider } from 'components'
// import { ModuleRegistry } from 'ag-grid-community'
// import { AllEnterpriseModule, LicenseManager } from 'ag-grid-enterprise'
// import config from 'config'

// ModuleRegistry.registerModules([AllEnterpriseModule])
// LicenseManager.setLicenseKey(config.agGridLicenseKey)

Amplify.configure(AuthConfig)
cognitoUserPoolsTokenProvider.setKeyValueStorage(defaultStorage)

/**
 * This file will be responsible for App level configurations like routerProvider, storeProvider, themeProvider etc.
 * Suggested that no other UI rendering component should be called here
 */
const App: FC = () => {
  return (
    <Suspense fallback={<div className="app-fallback-loader" />}>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <ApolloProvider client={client}>
            {/* <ThemeProvider> */}
            <InternetChecker />
            <CustomMessageAlerts />
            <AppRouterProvider />

            {/* </ThemeProvider> */}
          </ApolloProvider>
        </PersistGate>
      </Provider>
    </Suspense>
  )
}
export default Sentry.withProfiler(App)
