import { render, screen } from '@testing-library/react'
import { PayRunCard } from '../../components/payroll/pay-run-card'

const baseRun = {
  id: 'r1',
  period: '2026-04',
  status: 'draft',
  totalGross: 120000,
  totalNet: 96000,
  totalTax: 24000,
  employeeCount: 10,
  notes: null,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  _count: { payslips: 10 },
}

describe('PayRunCard', () => {
  it('renders the pay period', () => {
    render(<PayRunCard run={baseRun} />)
    expect(screen.getByText('April 2026')).toBeInTheDocument()
  })

  it('renders the status badge', () => {
    render(<PayRunCard run={baseRun} />)
    expect(screen.getByText('draft')).toBeInTheDocument()
  })

  it('renders employee count', () => {
    render(<PayRunCard run={baseRun} />)
    expect(screen.getByText('10 employees')).toBeInTheDocument()
  })
})
