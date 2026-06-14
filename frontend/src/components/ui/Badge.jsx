import React from 'react'
import { cn } from '../../lib/utils'

const Badge = React.forwardRef(({ className, variant = 'default', children, ...props }, ref) => {
  const variants = {
    default: 'border-transparent bg-primary bg-primary/10 text-primary',
    secondary: 'border-transparent bg-gray-100 text-gray-900',
    destructive: 'border-transparent bg-red-100 text-red-700',
    outline: 'border border-gray-300 text-gray-700',
    success: 'border-transparent bg-green-100 text-green-700',
    warning: 'border-transparent bg-yellow-100 text-yellow-700',
  }
  
  return (
    <div
      ref={ref}
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
})
Badge.displayName = 'Badge'

export default Badge