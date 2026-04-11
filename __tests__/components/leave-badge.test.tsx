import { render, screen } from '@testing-library/react'
import { LeaveBadge } from '../../components/leave/leave-badge'

describe('LeaveBadge', () => {
  it('renders leave type name', () => {
    render(<LeaveBadge name="Annual Leave" color="green" />)
    expect(screen.getByText('Annual Leave')).toBeInTheDocument()
  })
  it('renders sick leave name', () => {
    render(<LeaveBadge name="Sick Leave" color="red" />)
    expect(screen.getByText('Sick Leave')).toBeInTheDocument()
  })
})
