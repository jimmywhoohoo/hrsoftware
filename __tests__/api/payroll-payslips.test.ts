/**
 * @jest-environment node
 */
describe('Payroll Run Detail + Payslips API', () => {
  beforeEach(() => jest.resetModules())

  it('PATCH /api/payroll/runs/[id] returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { payRun: { updateMany: jest.fn() } } }))
    const { PATCH } = await import('../../app/api/payroll/runs/[id]/route')
    const req = new Request('http://localhost/api/payroll/runs/r1', {
      method: 'PATCH',
      body: JSON.stringify({ status: 'approved' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await PATCH(req, { params: Promise.resolve({ id: 'r1' }) })
    expect(res.status).toBe(401)
  })

  it('POST /api/payroll/runs/[id]/payslips returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        payRun: { findFirst: jest.fn() },
        employee: { findMany: jest.fn() },
        payslipLine: { createMany: jest.fn(), findMany: jest.fn() },
      },
    }))
    const { POST } = await import('../../app/api/payroll/runs/[id]/payslips/route')
    const req = new Request('http://localhost/api/payroll/runs/r1/payslips', {
      method: 'POST',
      body: JSON.stringify({ payslips: [] }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req, { params: Promise.resolve({ id: 'r1' }) })
    expect(res.status).toBe(401)
  })
})
