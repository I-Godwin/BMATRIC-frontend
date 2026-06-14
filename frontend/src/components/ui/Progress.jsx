import React from 'react'
import { cn } from '../../lib/utils'

const Progress = React.forwardRef(({ className, value, max = 100, ...props }, ref) => {
  const percentage = (value / max) * 100
  
  return (
    <div
      ref={ref}
      className={cn('relative h-2 w-full overflow-hidden rounded-full bg-gray-100', className)}
      {...props}
    >
      <div
        className="h-full w-full flex-1 bg-primary transition-all duration-300"
        style={{ transform: `translateX(-${100 - percentage}%)` }}
      />
    </div>
  )
})
Progress.displayName = 'Progress'

export default Progress