/**
 * @jest-environment node
 */
describe('Payroll Runs API', () => {
  beforeEach(() => jest.resetModules())

  it('GET returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { payRun: { findMany: jest.fn() } } }))
    const { GET } = await import('../../app/api/payroll/runs/route')
    const res = await GET()
    expect(res.status).toBe(401)
  })

  it('GET returns list of pay runs', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('../../lib/prisma', () => ({
      prisma: { payRun: { findMany: jest.fn().mockResolvedValue([{ id: '1', period: '2026-04', status: 'draft' }]) } },
    }))
    const { GET } = await import('../../app/api/payroll/runs/route')
    const res = await GET()
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(Array.isArray(body)).toBe(true)
  })

  it('POST returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { payRun: { create: jest.fn() } } }))
    const { POST } = await import('../../app/api/payroll/runs/route')
    const req = new Request('http://localhost/api/payroll/runs', {
      method: 'POST',
      body: JSON.stringify({ period: '2026-04' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(401)
  })

  it('POST returns 400 when period missing', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('../../lib/prisma', () => ({ prisma: { payRun: { create: jest.fn() } } }))
    const { POST } = await import('../../app/api/payroll/runs/route')
    const req = new Request('http://localhost/api/payroll/runs', {
      method: 'POST',
      body: JSON.stringify({}),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(400)
  })
})
