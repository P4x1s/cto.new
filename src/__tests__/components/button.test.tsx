import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from '@/components/ui/button'

describe('Button', () => {
  it('renders with text', () => {
    render(<Button>Click me</Button>)
    
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument()
  })

  it('applies variant classes', () => {
    const { container } = render(<Button variant="secondary">Click me</Button>)
    
    const button = container.firstChild as HTMLElement
    expect(button).toHaveClass('bg-gray-100')
  })

  it('applies size classes', () => {
    const { container } = render(<Button size="lg">Click me</Button>)
    
    const button = container.firstChild as HTMLElement
    expect(button).toHaveClass('px-8')
    expect(button).toHaveClass('py-4')
  })

  it('shows loading state', () => {
    render(<Button loading>Loading</Button>)
    
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
    expect(button).toHaveClass('opacity-50')
  })

  it('renders with icon', () => {
    render(<Button icon={<span data-testid="test-icon">🚀</span>}>Click me</Button>)
    
    expect(screen.getByTestId('test-icon')).toBeInTheDocument()
  })

  it('handles click events', async () => {
    const handleClick = jest.fn()
    const user = userEvent.setup()
    
    render(<Button onClick={handleClick}>Click me</Button>)
    
    await user.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Disabled</Button>)
    
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
  })
})