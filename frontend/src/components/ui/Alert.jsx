import React from 'react'
import { cn } from '../../lib/utils'

const Alert = React.forwardRef(({ className, variant = 'default', children, ...props }, ref) => {
  const variants = {
    default: 'bg-gray-50 border-gray-200',
    destructive: 'border-red-500/50 text-red-700 bg-red-50 dark:border-red-500 [&>svg]:text-red-700',
    success: 'border-green-500/50 text-green-700 bg-green-50',
    warning: 'border-yellow-500/50 text-yellow-700 bg-yellow-50',
  }
  
  return (
    <div
      ref={ref}
      role="alert"
      className={cn(
        'relative w-full rounded-lg border p-4 [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-gray-950 [&>svg~*]:pl-7',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
})
Alert.displayName = 'Alert'

const AlertTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn('mb-1 font-medium leading-none tracking-tight', className)}
    {...props}
  />
))
AlertTitle.displayName = 'AlertTitle'

const AlertDescription = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('text-sm [&_p]:leading-relaxed', className)}
    {...props}
  />
))
AlertDescription.displayName = 'AlertDescription'

export { Alert, AlertTitle, AlertDescription }