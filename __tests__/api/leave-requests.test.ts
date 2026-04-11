/**
 * @jest-environment node
 */
describe('Leave Requests API', () => {
  beforeEach(() => jest.resetModules())

  it('GET /api/leave-requests returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { leaveRequest: { findMany: jest.fn() } } }))
    const { GET } = await import('../../app/api/leave-requests/route')
    const res = await GET()
    expect(res.status).toBe(401)
  })

  it('POST /api/leave-requests returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { leaveRequest: { create: jest.fn() } } }))
    const { POST } = await import('../../app/api/leave-requests/route')
    const req = new Request('http://localhost/api/leave-requests', {
      method: 'POST',
      body: JSON.stringify({}),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(401)
  })
})
