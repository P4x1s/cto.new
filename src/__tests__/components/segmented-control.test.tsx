import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SegmentedControl } from '@/components/ui/segmented-control'

describe('SegmentedControl', () => {
  const options = [
    { label: 'Option 1', value: 'opt1' },
    { label: 'Option 2', value: 'opt2' },
    { label: 'Option 3', value: 'opt3' }
  ]

  it('renders all options', () => {
    render(
      <SegmentedControl
        options={options}
        selected="opt1"
        onChange={() => {}}
      />
    )
    
    expect(screen.getByText('Option 1')).toBeInTheDocument()
    expect(screen.getByText('Option 2')).toBeInTheDocument()
    expect(screen.getByText('Option 3')).toBeInTheDocument()
  })

  it('highlights the selected option', () => {
    render(
      <SegmentedControl
        options={options}
        selected="opt2"
        onChange={() => {}}
      />
    )
    
    const selectedButton = screen.getByText('Option 2')
    expect(selectedButton).toHaveClass('text-gray-900')
  })

  it('calls onChange when option is clicked', async () => {
    const mockOnChange = jest.fn()
    const user = userEvent.setup()
    
    render(
      <SegmentedControl
        options={options}
        selected="opt1"
        onChange={mockOnChange}
      />
    )
    
    await user.click(screen.getByText('Option 2'))
    expect(mockOnChange).toHaveBeenCalledWith('opt2')
  })

  it('applies size classes correctly', () => {
    render(
      <SegmentedControl
        options={options}
        selected="opt1"
        onChange={() => {}}
        size="sm"
      />
    )
    
    expect(screen.getByText('Option 1')).toHaveClass('text-sm')
  })
})