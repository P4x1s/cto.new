import React from 'react'
import { render, screen } from '@testing-library/react'
import { GlassPanel } from '@/components/ui/glass-panel'

describe('GlassPanel', () => {
  it('renders correctly with children', () => {
    render(
      <GlassPanel>
        <div>Test content</div>
      </GlassPanel>
    )
    
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('applies the correct size classes', () => {
    const { container } = render(
      <GlassPanel size="lg">
        <div>Test content</div>
      </GlassPanel>
    )
    
    expect(container.firstChild).toHaveClass('max-w-lg')
  })

  it('applies custom className', () => {
    const { container } = render(
      <GlassPanel className="custom-class">
        <div>Test content</div>
      </GlassPanel>
    )
    
    expect(container.firstChild).toHaveClass('custom-class')
  })

  it('has glassmorphism styling', () => {
    const { container } = render(
      <GlassPanel>
        <div>Test content</div>
      </GlassPanel>
    )
    
    const panel = container.firstChild as HTMLElement
    expect(panel).toHaveClass('backdrop-blur-mac')
    expect(panel).toHaveClass('bg-white/80')
    expect(panel).toHaveClass('border')
  })
})