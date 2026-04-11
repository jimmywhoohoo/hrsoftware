/**
 * @jest-environment node
 */
describe('Employee API', () => {
  beforeEach(() => jest.resetModules())

  it('GET /api/employees returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { employee: { findMany: jest.fn() } } }))
    const { GET } = await import('../../app/api/employees/route')
    const res = await GET()
    expect(res.status).toBe(401)
  })

  it('POST /api/employees returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { employee: { create: jest.fn(), count: jest.fn() } } }))
    const { POST } = await import('../../app/api/employees/route')
    const req = new Request('http://localhost/api/employees', {
      method: 'POST',
      body: JSON.stringify({ firstName: 'Jane', lastName: 'Smith' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(401)
  })
})
