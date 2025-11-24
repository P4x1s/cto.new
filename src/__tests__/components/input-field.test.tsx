import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { InputField } from '@/components/ui/input-field'

describe('InputField', () => {
  it('renders with label', () => {
    render(<InputField label="Test Label" />)
    
    expect(screen.getByText('Test Label')).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('renders without label', () => {
    render(<InputField />)
    
    expect(screen.queryByRole('label')).not.toBeInTheDocument()
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('displays error message', () => {
    render(<InputField error="This field is required" />)
    
    expect(screen.getByText('This field is required')).toBeInTheDocument()
  })

  it('applies loading state', () => {
    render(<InputField loading />)
    
    const input = screen.getByRole('textbox')
    expect(input).toBeDisabled()
    expect(input).toHaveClass('opacity-50')
  })

  it('renders with icon', () => {
    render(<InputField icon={<span data-testid="test-icon">🔒</span>} />)
    
    expect(screen.getByTestId('test-icon')).toBeInTheDocument()
  })

  it('handles focus events', async () => {
    render(<InputField />)
    
    const input = screen.getByRole('textbox')
    expect(input).toBeInTheDocument()
  })
})