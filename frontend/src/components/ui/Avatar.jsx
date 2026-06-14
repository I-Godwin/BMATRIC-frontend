import React from 'react'
import { cn } from '../../lib/utils'
import { User } from 'lucide-react'

const Avatar = React.forwardRef(({ className, src, alt, size = 'default', ...props }, ref) => {
  const sizes = {
    sm: 'h-6 w-6',
    default: 'h-8 w-8',
    lg: 'h-10 w-10',
    xl: 'h-12 w-12',
    '2xl': 'h-16 w-16',
  }
  
  return (
    <div
      ref={ref}
      className={cn(
        'relative flex shrink-0 overflow-hidden rounded-full bg-gray-100',
        sizes[size],
        className
      )}
      {...props}
    >
      {src ? (
        <img src={src} alt={alt} className="aspect-square h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <User className={cn(
            'text-gray-400',
            size === 'sm' ? 'h-3 w-3' : 
            size === 'default' ? 'h-4 w-4' :
            size === 'lg' ? 'h-5 w-5' : 'h-6 w-6'
          )} />
        </div>
      )}
    </div>
  )
})
Avatar.displayName = 'Avatar'

export default Avatar