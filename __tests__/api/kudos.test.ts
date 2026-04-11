/**
 * @jest-environment node
 */
describe('Kudos API', () => {
  beforeEach(() => jest.resetModules())

  it('GET /api/kudos returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { kudos: { findMany: jest.fn() } } }))
    const { GET } = await import('../../app/api/kudos/route')
    const res = await GET()
    expect(res.status).toBe(401)
  })

  it('POST /api/kudos returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { kudos: { create: jest.fn() } } }))
    const { POST } = await import('../../app/api/kudos/route')
    const req = new Request('http://localhost/api/kudos', {
      method: 'POST',
      body: JSON.stringify({ toEmployeeId: 'emp1', fromEmployeeId: 'emp2', message: 'Great work!' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(401)
  })

  it('POST /api/kudos returns 400 when required fields missing', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('../../lib/prisma', () => ({ prisma: { kudos: { create: jest.fn() } } }))
    const { POST } = await import('../../app/api/kudos/route')
    const req = new Request('http://localhost/api/kudos', {
      method: 'POST',
      body: JSON.stringify({ message: 'Great!' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(400)
  })
})
