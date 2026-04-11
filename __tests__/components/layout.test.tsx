import { render, screen } from '@testing-library/react'
import { Sidebar } from '../../components/layout/sidebar'

jest.mock('@clerk/nextjs', () => ({
  useOrganization: () => ({ organization: { name: 'Test Org' } }),
  useUser: () => ({ user: { fullName: 'James Reid' } }),
  UserButton: () => <div>UserButton</div>,
}))

jest.mock('next/navigation', () => ({
  usePathname: () => '/dashboard',
}))

describe('Sidebar', () => {
  it('renders the PeopleOS logo text', () => {
    render(<Sidebar />)
    expect(screen.getByText('OS')).toBeInTheDocument()
  })

  it('renders the Dashboard nav item', () => {
    render(<Sidebar />)
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
  })

  it('renders People nav item', () => {
    render(<Sidebar />)
    expect(screen.getByText('People')).toBeInTheDocument()
  })
})
