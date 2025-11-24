'use client'

import React, { useState } from 'react'
import { LoginForm } from '@/components/auth/login-form'
import { ThemeProvider } from '@/components/theme-provider'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { LoginFormData } from '@/lib/validations'

// Mock authentication function
const mockLogin = async (data: LoginFormData): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // Simulate validation error
  if (data.email === 'error@example.com') {
    throw new Error('Invalid email or password')
  }
  
  // Simulate successful login
  console.log('Login successful:', data)
}

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleLogin = async (data: LoginFormData) => {
    setIsLoading(true)
    setError(null)
    
    try {
      await mockLogin(data)
      // In a real app, you would redirect to dashboard
      console.log('Login successful, redirect to dashboard...')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <ThemeProvider>
      <ThemeToggle />
      <div className="min-h-screen flex items-center justify-center p-4 mac-scrollbar">
        <div className="w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-mac-blue rounded-2xl mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Mac Auth UI
            </h2>
          </motion.div>
          
          <LoginForm
            onSubmit={handleLogin}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </div>
    </ThemeProvider>
  )
}