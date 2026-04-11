/**
 * @jest-environment node
 */
describe('Users API', () => {
  beforeEach(() => jest.resetModules())

  it('GET returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { user: { findMany: jest.fn() } } }))
    const { GET } = await import('../../app/api/users/route')
    const res = await GET()
    expect(res.status).toBe(401)
  })

  it('GET returns list of users', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        user: {
          findMany: jest.fn().mockResolvedValue([
            { id: 'u1', name: 'Alice', email: 'alice@example.com', role: 'admin', clerkUserId: 'clerk_1' },
          ]),
        },
      },
    }))
    const { GET } = await import('../../app/api/users/route')
    const res = await GET()
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(Array.isArray(body)).toBe(true)
    expect(body[0].name).toBe('Alice')
  })

  it('PATCH role returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { user: { findFirst: jest.fn(), updateMany: jest.fn() } } }))
    const { PATCH } = await import('../../app/api/users/[id]/route')
    const req = new Request('http://localhost/api/users/u1', {
      method: 'PATCH',
      body: JSON.stringify({ role: 'admin' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await PATCH(req, { params: Promise.resolve({ id: 'u1' }) })
    expect(res.status).toBe(401)
  })

  it('PATCH role returns 400 when targeting self', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('@clerk/nextjs/server', () => ({ auth: jest.fn().mockResolvedValue({ userId: 'clerk_1' }) }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        user: {
          findFirst: jest.fn().mockResolvedValue({ id: 'u1', clerkUserId: 'clerk_1', orgId: 'org1', role: 'admin' }),
          updateMany: jest.fn(),
        },
      },
    }))
    const { PATCH } = await import('../../app/api/users/[id]/route')
    const req = new Request('http://localhost/api/users/u1', {
      method: 'PATCH',
      body: JSON.stringify({ role: 'member' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await PATCH(req, { params: Promise.resolve({ id: 'u1' }) })
    expect(res.status).toBe(400)
  })
})
