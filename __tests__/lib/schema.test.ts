/**
 * @jest-environment node
 */
import { prisma } from '../../lib/prisma'

describe('Extended Prisma schema', () => {
  it('has Employee model', () => {
    expect(typeof prisma.employee).toBe('object')
  })
  it('has LeaveType model', () => {
    expect(typeof prisma.leaveType).toBe('object')
  })
  it('has LeaveRequest model', () => {
    expect(typeof prisma.leaveRequest).toBe('object')
  })
  it('has TimeEntry model', () => {
    expect(typeof prisma.timeEntry).toBe('object')
  })
})
