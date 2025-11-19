import { Action, configureStore } from '@reduxjs/toolkit'
import { persistReducer, persistStore } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import { defaultStorage } from 'aws-amplify/utils'
import rootReducer from './rootReducer'
import { GHOST_USER_EMAIL_HEADER } from 'utils/constants'

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'generalSettings', 'tableSettings'],
}

const appReducer = (state: any, action: Action): RootState => {
  if (action.type === 'auth/signoutSucceeded') {
    defaultStorage?.clear()
    localStorage.removeItem('persist:root')
    localStorage.removeItem(GHOST_USER_EMAIL_HEADER)
    return rootReducer(undefined, action) // Note: pass the state and action to rootReducer
  }

  return rootReducer(state, action)
}

const persistedReducer = persistReducer(persistConfig, appReducer)
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof rootReducer>
export type AppDispatch = typeof store.dispatch

export default store
