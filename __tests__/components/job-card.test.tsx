import { render, screen } from '@testing-library/react'
import { JobCard } from '../../components/hiring/job-card'

const baseJob = {
  id: 'j1',
  title: 'Senior Engineer',
  department: 'Engineering',
  location: 'Remote',
  type: 'full-time',
  status: 'open',
  description: 'Build great things.',
  requirements: null,
  salaryMin: 90000,
  salaryMax: 130000,
  orgId: 'org1',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  _count: { applicants: 5 },
}

describe('JobCard', () => {
  it('renders the job title', () => {
    render(<JobCard job={baseJob} />)
    expect(screen.getByText('Senior Engineer')).toBeInTheDocument()
  })

  it('renders department and location', () => {
    render(<JobCard job={baseJob} />)
    expect(screen.getByText('Engineering')).toBeInTheDocument()
    expect(screen.getByText('Remote')).toBeInTheDocument()
  })

  it('renders applicant count', () => {
    render(<JobCard job={baseJob} />)
    expect(screen.getByText('5 applicants')).toBeInTheDocument()
  })
})
