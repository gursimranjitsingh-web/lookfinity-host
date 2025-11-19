import { useSyncExternalStore } from 'react'

const getNavigatorSnapshot = (): boolean => navigator.onLine

const subscribeToNavigator = (callback: () => void): (() => void) => {
  window.addEventListener('online', callback)
  window.addEventListener('offline', callback)
  return () => {
    window.removeEventListener('online', callback)
    window.removeEventListener('offline', callback)
  }
}

const useOnlineStatus = (): boolean => {
  const isOnline = useSyncExternalStore(
    subscribeToNavigator,
    getNavigatorSnapshot,
  )

  return isOnline
}

export default useOnlineStatus
