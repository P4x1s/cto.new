'use client'

import React, { useState } from 'react'
import { ThemeProvider } from '@/components/theme-provider'
import { ThemeToggle } from '@/components/theme-toggle'
import { GlassPanel } from '@/components/ui/glass-panel'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { InputField } from '@/components/ui/input-field'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { StatusIndicator } from '@/components/ui/status-indicator'
import { ResponsiveContainer } from '@/components/ui/responsive-container'
import { motion } from 'framer-motion'

export default function DemoPage() {
  const [selectedSegment, setSelectedSegment] = useState('option1')
  const [inputValue, setInputValue] = useState('')
  const [showStatus, setShowStatus] = useState<'success' | 'error' | 'warning' | 'info' | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleShowStatus = (type: 'success' | 'error' | 'warning' | 'info') => {
    setShowStatus(type)
    setTimeout(() => setShowStatus(null), 3000)
  }

  const handleLoading = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 2000)
  }

  return (
    <ThemeProvider>
      <ThemeToggle />
      <div className="min-h-screen py-12 px-4 mac-scrollbar">
        <ResponsiveContainer>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Mac UI Components Demo
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Explore the Mac-style authentication UI components
              </p>
            </div>

            {/* Segmented Control */}
            <GlassPanel>
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                Segmented Control
              </h2>
              <SegmentedControl
                options={[
                  { label: 'Option 1', value: 'option1' },
                  { label: 'Option 2', value: 'option2' },
                  { label: 'Option 3', value: 'option3' }
                ]}
                selected={selectedSegment}
                onChange={setSelectedSegment}
              />
              <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                Selected: {selectedSegment}
              </p>
            </GlassPanel>

            {/* Input Fields */}
            <GlassPanel>
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                Input Fields
              </h2>
              <div className="space-y-4">
                <InputField
                  label="Email Input"
                  type="email"
                  placeholder="Enter your email"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
                
                <InputField
                  label="Password Input"
                  type="password"
                  placeholder="Enter your password"
                  loading={isLoading}
                />
                
                <InputField
                  label="Error State"
                  type="text"
                  placeholder="This field has an error"
                  error="This is an error message"
                />
              </div>
            </GlassPanel>

            {/* Buttons */}
            <GlassPanel>
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                Buttons
              </h2>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-4">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="ghost">Ghost</Button>
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <Button loading>Loading</Button>
                  <Button disabled>Disabled</Button>
                </div>
              </div>
            </GlassPanel>

            {/* Status Indicators */}
            <GlassPanel>
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                Status Indicators
              </h2>
              <div className="space-y-4">
                {showStatus && (
                  <StatusIndicator
                    type={showStatus}
                    message={`This is a ${showStatus} message`}
                    onClose={() => setShowStatus(null)}
                  />
                )}
                
                <div className="flex flex-wrap gap-4">
                  <Button onClick={() => handleShowStatus('success')}>
                    Show Success
                  </Button>
                  <Button onClick={() => handleShowStatus('error')}>
                    Show Error
                  </Button>
                  <Button onClick={() => handleShowStatus('warning')}>
                    Show Warning
                  </Button>
                  <Button onClick={() => handleShowStatus('info')}>
                    Show Info
                  </Button>
                </div>
              </div>
            </GlassPanel>

            {/* Checkbox */}
            <GlassPanel>
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                Checkbox
              </h2>
              <div className="space-y-3">
                <Checkbox label="Remember me" defaultChecked />
                <Checkbox label="Terms and conditions" />
                <Checkbox label="Newsletter subscription" disabled />
              </div>
            </GlassPanel>

            {/* Glass Panel Sizes */}
            <GlassPanel size="xl">
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                Glass Panel Variations
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                This is an extra large glass panel. Glass panels come in different sizes 
                and feature a beautiful glassmorphism effect with backdrop blur and transparency.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <GlassPanel size="sm">
                  <h3 className="font-medium text-sm">Small Panel</h3>
                </GlassPanel>
                <GlassPanel size="md">
                  <h3 className="font-medium">Medium Panel</h3>
                </GlassPanel>
                <GlassPanel size="lg">
                  <h3 className="font-medium text-lg">Large Panel</h3>
                </GlassPanel>
              </div>
            </GlassPanel>

            {/* Actions */}
            <GlassPanel>
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                Navigation
              </h2>
              <div className="flex flex-wrap gap-4">
                <Button onClick={handleLoading}>Test Loading State</Button>
                <Button variant="secondary" onClick={() => window.location.href = '/login'}>
                  Go to Login
                </Button>
                <Button variant="secondary" onClick={() => window.location.href = '/register'}>
                  Go to Register
                </Button>
              </div>
            </GlassPanel>
          </motion.div>
        </ResponsiveContainer>
      </div>
    </ThemeProvider>
  )
}