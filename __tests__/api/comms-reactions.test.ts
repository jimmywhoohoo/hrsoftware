/**
 * @jest-environment node
 */
describe('Comms Reactions API', () => {
  beforeEach(() => jest.resetModules())

  it('POST returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { commReaction: { findUnique: jest.fn() } } }))
    const { POST } = await import('../../app/api/comms/posts/[id]/reactions/route')
    const req = new Request('http://localhost', {
      method: 'POST',
      body: JSON.stringify({ emoji: '👍' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req, { params: Promise.resolve({ id: 'p1' }) })
    expect(res.status).toBe(401)
  })

  it('POST creates a reaction', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('@clerk/nextjs/server', () => ({ auth: jest.fn().mockResolvedValue({ userId: 'clerk_1' }) }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        user: { findFirst: jest.fn().mockResolvedValue({ id: 'u1', role: 'member' }) },
        commReaction: {
          findUnique: jest.fn().mockResolvedValue(null),
          create: jest.fn().mockResolvedValue({ id: 'r1', emoji: '👍', userId: 'u1', postId: 'p1' }),
          groupBy: jest.fn().mockResolvedValue([{ emoji: '👍', _count: { emoji: 1 } }]),
        },
      },
    }))
    const { POST } = await import('../../app/api/comms/posts/[id]/reactions/route')
    const req = new Request('http://localhost', {
      method: 'POST',
      body: JSON.stringify({ emoji: '👍' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req, { params: Promise.resolve({ id: 'p1' }) })
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data.counts).toBeDefined()
  })

  it('POST removes reaction when same emoji toggled', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('@clerk/nextjs/server', () => ({ auth: jest.fn().mockResolvedValue({ userId: 'clerk_1' }) }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        user: { findFirst: jest.fn().mockResolvedValue({ id: 'u1', role: 'member' }) },
        commReaction: {
          findUnique: jest.fn().mockResolvedValue({ id: 'r1', emoji: '👍', userId: 'u1', postId: 'p1' }),
          deleteMany: jest.fn().mockResolvedValue({ count: 1 }),
          groupBy: jest.fn().mockResolvedValue([]),
        },
      },
    }))
    const { POST } = await import('../../app/api/comms/posts/[id]/reactions/route')
    const req = new Request('http://localhost', {
      method: 'POST',
      body: JSON.stringify({ emoji: '👍' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req, { params: Promise.resolve({ id: 'p1' }) })
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data.myReaction).toBeNull()
  })
})