/**
 * @jest-environment node
 */
import { prisma } from '../../lib/prisma'

describe('Plan 4 schema extensions', () => {
  it('has PayRun model', () => {
    expect(typeof prisma.payRun).toBe('object')
  })
  it('has PayslipLine model', () => {
    expect(typeof prisma.payslipLine).toBe('object')
  })
  it('has JobPosting model', () => {
    expect(typeof prisma.jobPosting).toBe('object')
  })
  it('has Applicant model', () => {
    expect(typeof prisma.applicant).toBe('object')
  })
})
