import { render, screen } from '@testing-library/react'
import { StatCard } from '../../components/dashboard/stat-card'

describe('StatCard', () => {
  it('renders value and label', () => {
    render(<StatCard value={42} label="Total Employees" icon="👥" />)
    expect(screen.getByText('42')).toBeInTheDocument()
    expect(screen.getByText('Total Employees')).toBeInTheDocument()
  })

  it('renders trend when provided', () => {
    render(<StatCard value={5} label="On Leave" icon="🌿" trend="+2 this week" />)
    expect(screen.getByText('+2 this week')).toBeInTheDocument()
  })
})
