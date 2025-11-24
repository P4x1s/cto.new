import React from 'react'
import { cn } from '@/lib/utils'

interface ResponsiveContainerProps {
  children: React.ReactNode
  className?: string
}

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  className
}) => {
  return (
    <div className={cn(
      'w-full',
      'max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl',
      'mx-auto',
      'px-4 sm:px-6 md:px-8',
      className
    )}>
      {children}
    </div>
  )
}