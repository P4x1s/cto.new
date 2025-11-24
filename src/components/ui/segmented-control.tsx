import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SegmentedControlProps {
  options: { label: string; value: string }[]
  selected: string
  onChange: (value: string) => void
  className?: string
  size?: 'sm' | 'md'
}

export const SegmentedControl: React.FC<SegmentedControlProps> = ({
  options,
  selected,
  onChange,
  className,
  size = 'md'
}) => {
  const sizeClasses = {
    sm: 'text-sm py-1.5',
    md: 'text-base py-2'
  }

  return (
    <div
      className={cn(
        'relative bg-gray-100 dark:bg-gray-800 rounded-lg p-1 flex',
        className
      )}
    >
      <motion.div
        className="absolute bg-white dark:bg-gray-700 rounded-md shadow-sm"
        initial={false}
        animate={{
          x: `${options.findIndex(opt => opt.value === selected) * 100}%`,
          width: `${100 / options.length}%`
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      />
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            'relative flex-1 text-center font-medium transition-colors z-10',
            sizeClasses[size],
            selected === option.value
              ? 'text-gray-900 dark:text-white'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}