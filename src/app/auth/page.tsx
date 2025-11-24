'use client'

import React, { useState } from 'react'
import { LoginForm } from '@/components/auth/login-form'
import { RegisterForm } from '@/components/auth/register-form'
import { ThemeProvider } from '@/components/theme-provider'
import { ThemeToggle } from '@/components/theme-toggle'
import { GlassPanel } from '@/components/ui/glass-panel'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { motion } from 'framer-motion'
import { LoginFormData, RegisterFormData } from '@/lib/validations'

// Mock authentication functions
const mockLogin = async (data: LoginFormData): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 2000))
  if (data.email === 'error@example.com') {
    throw new Error('Invalid email or password')
  }
  console.log('Login successful:', data)
}

const mockRegister = async (data: RegisterFormData): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 2000))
  if (data.email === 'exists@example.com') {
    throw new Error('An account with this email already exists')
  }
  console.log('Registration successful:', data)
}

export default function AuthPage() {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleLogin = async (data: LoginFormData) => {
    setIsLoading(true)
    setError(null)
    
    try {
      await mockLogin(data)
      console.log('Login successful, redirect to dashboard...')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegister = async (data: RegisterFormData) => {
    setIsLoading(true)
    setError(null)
    
    try {
      await mockRegister(data)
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Mac Auth UI
            </h2>
          </motion.div>

          <GlassPanel size="lg">
            <div className="mb-6">
              <SegmentedControl
                options={[
                  { label: 'Sign In', value: 'login' },
                  { label: 'Sign Up', value: 'register' }
                ]}
                selected={authMode}
                onChange={(value) => {
                  setAuthMode(value as 'login' | 'register')
                  setError(null)
                }}
              />
            </div>

            <motion.div
              key={authMode}
              initial={{ opacity: 0, x: authMode === 'login' ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {authMode === 'login' ? (
                <LoginForm
                  onSubmit={handleLogin}
                  isLoading={isLoading}
                  error={error}
                />
              ) : (
                <RegisterForm
                  onSubmit={handleRegister}
                  isLoading={isLoading}
                  error={error}
                />
              )}
            </motion.div>
          </GlassPanel>
        </div>
      </div>
    </ThemeProvider>
  )
}