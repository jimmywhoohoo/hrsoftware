/**
 * @jest-environment node
 */
describe('Comms Comments API', () => {
  beforeEach(() => jest.resetModules())

  it('GET returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { commPost: { findFirst: jest.fn() }, commComment: { findMany: jest.fn() } } }))
    const { GET } = await import('../../app/api/comms/posts/[id]/comments/route')
    const res = await GET(new Request('http://localhost'), { params: Promise.resolve({ id: 'p1' }) })
    expect(res.status).toBe(401)
  })

  it('POST returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { commPost: { findFirst: jest.fn() }, commComment: { create: jest.fn() } } }))
    const { POST } = await import('../../app/api/comms/posts/[id]/comments/route')
    const req = new Request('http://localhost', {
      method: 'POST',
      body: JSON.stringify({ body: 'Nice post!' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req, { params: Promise.resolve({ id: 'p1' }) })
    expect(res.status).toBe(401)
  })

  it('POST creates a comment', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('@clerk/nextjs/server', () => ({ auth: jest.fn().mockResolvedValue({ userId: 'clerk_1' }) }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        user: { findFirst: jest.fn().mockResolvedValue({ id: 'u1', role: 'member' }) },
        commPost: { findFirst: jest.fn().mockResolvedValue({ id: 'p1', orgId: 'org1' }) },
        commComment: {
          create: jest.fn().mockResolvedValue({
            id: 'c1', body: 'Nice post!', createdAt: new Date(),
            author: { id: 'u1', name: 'Alice' },
          }),
        },
      },
    }))
    const { POST } = await import('../../app/api/comms/posts/[id]/comments/route')
    const req = new Request('http://localhost', {
      method: 'POST',
      body: JSON.stringify({ body: 'Nice post!' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req, { params: Promise.resolve({ id: 'p1' }) })
    expect(res.status).toBe(201)
    const data = await res.json()
    expect(data.body).toBe('Nice post!')
  })
})