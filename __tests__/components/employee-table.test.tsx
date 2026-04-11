import { render, screen } from '@testing-library/react'
import { EmployeeTable } from '../../components/people/employee-table'

const mockEmployees = [
  {
    id: '1', employeeId: 'EMP001', firstName: 'Jane', lastName: 'Smith',
    email: 'jane@example.com', jobTitle: 'Designer', department: 'Product',
    employmentType: 'full-time', status: 'active',
    startDate: new Date('2024-01-01').toISOString(),
    phone: null, location: 'Auckland', avatar: null, managerId: null,
    manager: null, orgId: 'org1',
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
  },
]

describe('EmployeeTable', () => {
  it('renders employee name', () => {
    render(<EmployeeTable employees={mockEmployees} />)
    expect(screen.getByText('Jane Smith')).toBeInTheDocument()
  })
  it('renders job title', () => {
    render(<EmployeeTable employees={mockEmployees} />)
    expect(screen.getByText('Designer')).toBeInTheDocument()
  })
  it('renders department', () => {
    render(<EmployeeTable employees={mockEmployees} />)
    expect(screen.getByText('Product')).toBeInTheDocument()
  })
})
