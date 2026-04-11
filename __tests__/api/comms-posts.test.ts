/**
 * @jest-environment node
 */
describe('Comms Posts API', () => {
  beforeEach(() => jest.resetModules())

  it('GET posts returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { commPost: { findMany: jest.fn() } } }))
    const { GET } = await import('../../app/api/comms/channels/[id]/posts/route')
    const res = await GET(new Request('http://localhost'), { params: Promise.resolve({ id: 'ch1' }) })
    expect(res.status).toBe(401)
  })

  it('POST creates a post', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('@clerk/nextjs/server', () => ({ auth: jest.fn().mockResolvedValue({ userId: 'clerk_1' }) }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        user: { findFirst: jest.fn().mockResolvedValue({ id: 'u1', role: 'member' }) },
        commChannel: { findFirst: jest.fn().mockResolvedValue({ id: 'ch1', orgId: 'org1' }) },
        commPost: {
          create: jest.fn().mockResolvedValue({
            id: 'p1', title: 'Hello', body: 'World', pinned: false, authorId: 'u1',
            author: { id: 'u1', name: 'Alice' },
            _count: { reactions: 0, comments: 0 },
          }),
        },
      },
    }))
    const { POST } = await import('../../app/api/comms/channels/[id]/posts/route')
    const req = new Request('http://localhost', {
      method: 'POST',
      body: JSON.stringify({ title: 'Hello', body: 'World' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req, { params: Promise.resolve({ id: 'ch1' }) })
    expect(res.status).toBe(201)
  })

  it('DELETE post returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { commPost: { findFirst: jest.fn() } } }))
    const { DELETE } = await import('../../app/api/comms/posts/[id]/route')
    const res = await DELETE(new Request('http://localhost'), { params: Promise.resolve({ id: 'p1' }) })
    expect(res.status).toBe(401)
  })
})