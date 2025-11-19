import { combineReducers } from '@reduxjs/toolkit'
import alertReducer from './alert/slices'
import authReducer from './auth/slices'
import generalSettings from './generalSettings/slices'
import tableSettingsSlice from './tableConfigs/slices'
import notificationSlice from './notification/slices'

const rootReducer = combineReducers({
  auth: authReducer,
  alerts: alertReducer,
  generalSettings,
  tableSettings: tableSettingsSlice,
  notification: notificationSlice,
})

export type LFState = ReturnType<typeof rootReducer>

export default rootReducer
