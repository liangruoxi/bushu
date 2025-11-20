import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const NotificationContext = createContext(null)

export function NotificationProvider({ children }) {
  const [notification, setNotification] = useState(null)

  const showNotification = useCallback((message, options = {}) => {
    const { variant = 'success', duration = 3000 } = options
    setNotification({ message, variant, duration, createdAt: Date.now() })
  }, [])

  const hideNotification = useCallback(() => {
    setNotification(null)
  }, [])

  useEffect(() => {
    if (!notification) return
    const timer = setTimeout(() => {
      setNotification(null)
    }, notification.duration || 3000)

    return () => clearTimeout(timer)
  }, [notification])

  return (
    <NotificationContext.Provider value={{ showNotification, hideNotification }}>
      {children}
      {notification && (
        <div className="notification-container">
          <div className={`notification-card notification-${notification.variant}`}>
            <span className={`notification-icon notification-icon-${notification.variant}`}>
              {notification.variant === 'success' ? '🎉' : 'ℹ️'}
            </span>
            <span>{notification.message}</span>
            <button
              className="notification-close"
              onClick={hideNotification}
              aria-label="关闭提醒"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </NotificationContext.Provider>
  )
}

export function useNotification() {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotification 必须在 NotificationProvider 中使用')
  }
  return context
}

