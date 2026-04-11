/**
 * @jest-environment node
 */
describe('Comms Channels API', () => {
  beforeEach(() => jest.resetModules())

  it('GET returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { commChannel: { findMany: jest.fn() } } }))
    const { GET } = await import('../../app/api/comms/channels/route')
    const res = await GET()
    expect(res.status).toBe(401)
  })

  it('GET returns channels list', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('@clerk/nextjs/server', () => ({ auth: jest.fn().mockResolvedValue({ userId: 'clerk_1' }) }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        user: { findFirst: jest.fn().mockResolvedValue({ id: 'u1', email: 'alice@test.com', role: 'admin' }) },
        employee: { findFirst: jest.fn().mockResolvedValue(null) },
        commChannel: {
          count: jest.fn().mockResolvedValue(1),
          findMany: jest.fn().mockResolvedValue([
            { id: 'ch1', name: 'General', description: null, audience: 'all', createdAt: new Date() },
          ]),
        },
      },
    }))
    const { GET } = await import('../../app/api/comms/channels/route')
    const res = await GET()
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(Array.isArray(body)).toBe(true)
    expect(body[0].name).toBe('General')
  })

  it('POST returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { commChannel: { create: jest.fn() } } }))
    const { POST } = await import('../../app/api/comms/channels/route')
    const req = new Request('http://localhost/api/comms/channels', {
      method: 'POST',
      body: JSON.stringify({ name: 'Test' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(401)
  })

  it('POST creates a channel', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('@clerk/nextjs/server', () => ({ auth: jest.fn().mockResolvedValue({ userId: 'clerk_1' }) }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        user: { findFirst: jest.fn().mockResolvedValue({ id: 'u1', role: 'admin' }) },
        commChannel: {
          create: jest.fn().mockResolvedValue({ id: 'ch1', name: 'Engineering', audience: 'Engineering', orgId: 'org1' }),
        },
      },
    }))
    const { POST } = await import('../../app/api/comms/channels/route')
    const req = new Request('http://localhost/api/comms/channels', {
      method: 'POST',
      body: JSON.stringify({ name: 'Engineering', audience: 'Engineering' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(201)
    const body = await res.json()
    expect(body.name).toBe('Engineering')
  })

  it('PATCH returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { commChannel: { updateMany: jest.fn() } } }))
    const { PATCH } = await import('../../app/api/comms/channels/[id]/route')
    const req = new Request('http://localhost/api/comms/channels/ch1', {
      method: 'PATCH',
      body: JSON.stringify({ name: 'Updated' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await PATCH(req, { params: Promise.resolve({ id: 'ch1' }) })
    expect(res.status).toBe(401)
  })

  it('DELETE returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { commChannel: { deleteMany: jest.fn() } } }))
    const { DELETE } = await import('../../app/api/comms/channels/[id]/route')
    const req = new Request('http://localhost/api/comms/channels/ch1', { method: 'DELETE' })
    const res = await DELETE(req, { params: Promise.resolve({ id: 'ch1' }) })
    expect(res.status).toBe(401)
  })
})
