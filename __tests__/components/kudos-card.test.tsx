import { render, screen } from '@testing-library/react'
import { KudosCard } from '../../components/recognition/kudos-card'

const mockKudos = {
  id: '1',
  message: 'Amazing work on the product launch!',
  value: 'excellence',
  reactions: 5,
  public: true,
  createdAt: new Date().toISOString(),
  from: { id: 'e1', firstName: 'Jane', lastName: 'Smith', jobTitle: 'Designer' },
  to:   { id: 'e2', firstName: 'Tom',  lastName: 'Jones',  jobTitle: 'Engineer', department: 'Product' },
}

describe('KudosCard', () => {
  it('renders the kudos message', () => {
    render(<KudosCard kudos={mockKudos} />)
    expect(screen.getByText('Amazing work on the product launch!')).toBeInTheDocument()
  })

  it('renders from and to names', () => {
    render(<KudosCard kudos={mockKudos} />)
    expect(screen.getByText(/Jane Smith/)).toBeInTheDocument()
    expect(screen.getByText(/Tom Jones/)).toBeInTheDocument()
  })

  it('renders reaction count', () => {
    render(<KudosCard kudos={mockKudos} />)
    expect(screen.getByText('5')).toBeInTheDocument()
  })
})
