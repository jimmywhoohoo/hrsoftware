import { render, screen } from '@testing-library/react'
import { GoalCard } from '../../components/performance/goal-card'

const baseGoal = {
  id: '1',
  title: 'Ship v2.0',
  description: 'Launch the new version',
  type: 'team',
  status: 'on-track',
  progress: 75,
  ownerId: null,
  owner: null,
  dueDate: null,
  completedAt: null,
  orgId: 'org1',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}

describe('GoalCard', () => {
  it('renders goal title', () => {
    render(<GoalCard goal={baseGoal} />)
    expect(screen.getByText('Ship v2.0')).toBeInTheDocument()
  })

  it('renders progress percentage', () => {
    render(<GoalCard goal={baseGoal} />)
    expect(screen.getByText('75%')).toBeInTheDocument()
  })

  it('renders at-risk status', () => {
    render(<GoalCard goal={{ ...baseGoal, status: 'at-risk', progress: 20 }} />)
    expect(screen.getByText('at-risk')).toBeInTheDocument()
  })
})
