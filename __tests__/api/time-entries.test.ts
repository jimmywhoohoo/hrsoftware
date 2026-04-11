/**
 * @jest-environment node
 */
describe('Time Entries API', () => {
  beforeEach(() => jest.resetModules())

  it('GET /api/time-entries returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { timeEntry: { findMany: jest.fn() } } }))
    const { GET } = await import('../../app/api/time-entries/route')
    const req = new Request('http://localhost/api/time-entries')
    const res = await GET(req)
    expect(res.status).toBe(401)
  })

  it('POST /api/time-entries returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { timeEntry: { create: jest.fn() } } }))
    const { POST } = await import('../../app/api/time-entries/route')
    const req = new Request('http://localhost/api/time-entries', {
      method: 'POST',
      body: JSON.stringify({ employeeId: 'emp1' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(401)
  })
})
