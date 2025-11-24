'use client'

import React, { useState } from 'react'
import { RegisterForm } from '@/components/auth/register-form'
import { ThemeProvider } from '@/components/theme-provider'
import { ThemeToggle } from '@/components/theme-toggle'
import { motion } from 'framer-motion'
import { RegisterFormData } from '@/lib/validations'

// Mock registration function
const mockRegister = async (data: RegisterFormData): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // Simulate validation error
  if (data.email === 'exists@example.com') {
    throw new Error('An account with this email already exists')
  }
  
  // Simulate successful registration
  console.log('Registration successful:', data)
}

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleRegister = async (data: RegisterFormData) => {
    setIsLoading(true)
    setError(null)
    
    try {
      await mockRegister(data)
      // In a real app, you would redirect to login or dashboard
      console.log('Registration successful, redirect to login...')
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Create Your Account
            </h2>
          </motion.div>
          
          <RegisterForm
            onSubmit={handleRegister}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </div>
    </ThemeProvider>
  )
}