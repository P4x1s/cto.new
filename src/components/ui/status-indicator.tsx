import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface StatusIndicatorProps {
  type: 'success' | 'error' | 'warning' | 'info'
  message: string
  className?: string
  onClose?: () => void
}

const statusConfig = {
  success: {
    bg: 'bg-green-50 dark:bg-green-900/20',
    border: 'border-green-200 dark:border-green-800',
    text: 'text-green-800 dark:text-green-200',
    icon: '✓'
  },
  error: {
    bg: 'bg-red-50 dark:bg-red-900/20',
    border: 'border-red-200 dark:border-red-800',
    text: 'text-red-800 dark:text-red-200',
    icon: '✕'
  },
  warning: {
    bg: 'bg-yellow-50 dark:bg-yellow-900/20',
    border: 'border-yellow-200 dark:border-yellow-800',
    text: 'text-yellow-800 dark:text-yellow-200',
    icon: '⚠'
  },
  info: {
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    border: 'border-blue-200 dark:border-blue-800',
    text: 'text-blue-800 dark:text-blue-200',
    icon: 'ℹ'
  }
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  type,
  message,
  className,
  onClose
}) => {
  const config = statusConfig[type]

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={cn(
        'flex items-center justify-between p-4 rounded-lg border',
        config.bg,
        config.border,
        config.text,
        className
      )}
    >
      <div className="flex items-center">
        <span className="mr-3 text-lg font-semibold">{config.icon}</span>
        <span className="font-medium">{message}</span>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-4 text-current hover:opacity-70 transition-opacity"
        >
          ✕
        </button>
      )}
    </motion.div>
  )
}