import React, { createContext, useContext, useState, useCallback } from 'react'
import { cn } from '../../lib/utils'
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react'

const ToastContext = createContext()

export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback(({ title, description, variant = 'default', duration = 5000 }) => {
    const id = Math.random().toString(36).substr(2, 9)
    setToasts((prev) => [...prev, { id, title, description, variant }])
    
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id))
    }, duration)
  }, [])

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(
              'flex items-start gap-3 rounded-lg p-4 shadow-lg animate-slide-up min-w-[300px]',
              toast.variant === 'success' && 'bg-green-500 text-white',
              toast.variant === 'error' && 'bg-red-500 text-white',
              toast.variant === 'warning' && 'bg-yellow-500 text-white',
              (!toast.variant || toast.variant === 'default') && 'bg-gray-800 text-white'
            )}
          >
            {toast.variant === 'success' && <CheckCircle className="h-5 w-5" />}
            {toast.variant === 'error' && <AlertCircle className="h-5 w-5" />}
            {toast.variant === 'warning' && <AlertTriangle className="h-5 w-5" />}
            {(!toast.variant || toast.variant === 'default') && <Info className="h-5 w-5" />}
            <div className="flex-1">
              {toast.title && <p className="font-semibold text-sm">{toast.title}</p>}
              {toast.description && <p className="text-xs opacity-90 mt-1">{toast.description}</p>}
            </div>
            <button onClick={() => removeToast(toast.id)} className="flex-shrink-0 opacity-70 hover:opacity-100">
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}