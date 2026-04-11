import { render, screen } from '@testing-library/react'
import { Button, Card, Badge, Input } from '../../components/ui'

describe('Button', () => {
  it('renders primary variant with green background class', () => {
    render(<Button variant="primary">Click me</Button>)
    const btn = screen.getByRole('button')
    expect(btn).toHaveClass('bg-primary')
    expect(btn).toHaveTextContent('Click me')
  })
  it('renders ghost variant', () => {
    render(<Button variant="ghost">Ghost</Button>)
    expect(screen.getByRole('button')).toHaveClass('border-border')
  })
})

describe('Badge', () => {
  it('renders green variant by default', () => {
    render(<Badge>3</Badge>)
    expect(screen.getByText('3')).toHaveClass('bg-primary')
  })
  it('renders red variant', () => {
    render(<Badge variant="red">!</Badge>)
    expect(screen.getByText('!')).toHaveClass('bg-accent-voice')
  })
})
