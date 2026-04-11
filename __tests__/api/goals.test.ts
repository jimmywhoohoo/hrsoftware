/**
 * @jest-environment node
 */
describe('Goals API', () => {
  beforeEach(() => jest.resetModules())

  it('GET /api/goals returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { goal: { findMany: jest.fn() } } }))
    const { GET } = await import('../../app/api/goals/route')
    const res = await GET()
    expect(res.status).toBe(401)
  })

  it('POST /api/goals returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { goal: { create: jest.fn() } } }))
    const { POST } = await import('../../app/api/goals/route')
    const req = new Request('http://localhost/api/goals', {
      method: 'POST',
      body: JSON.stringify({ title: 'Ship v2' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(401)
  })

  it('POST /api/goals returns 400 when title missing', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('../../lib/prisma', () => ({ prisma: { goal: { create: jest.fn() } } }))
    const { POST } = await import('../../app/api/goals/route')
    const req = new Request('http://localhost/api/goals', {
      method: 'POST',
      body: JSON.stringify({}),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(400)
  })
})
