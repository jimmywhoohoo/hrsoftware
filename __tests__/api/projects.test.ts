/**
 * @jest-environment node
 */
describe('Projects API', () => {
  beforeEach(() => jest.resetModules())

  it('GET /api/projects returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { project: { findMany: jest.fn() } } }))
    const { GET } = await import('../../app/api/projects/route')
    const res = await GET()
    expect(res.status).toBe(401)
  })

  it('GET /api/projects returns project list', async () => {
    const mockFindMany = jest.fn().mockResolvedValue([
      { id: 'p1', name: 'Office Reno', status: 'not_started', _count: { tasks: 3 } },
    ])
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('../../lib/prisma', () => ({ prisma: { project: { findMany: mockFindMany } } }))
    const { GET } = await import('../../app/api/projects/route')
    const res = await GET()
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data).toHaveLength(1)
    expect(data[0].name).toBe('Office Reno')
  })

  it('POST /api/projects returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { project: { create: jest.fn() } } }))
    const { POST } = await import('../../app/api/projects/route')
    const req = new Request('http://localhost/api/projects', {
      method: 'POST',
      body: JSON.stringify({ name: 'Test' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(401)
  })

  it('POST /api/projects returns 400 when name missing', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('../../lib/prisma', () => ({ prisma: { project: { create: jest.fn() } } }))
    const { POST } = await import('../../app/api/projects/route')
    const req = new Request('http://localhost/api/projects', {
      method: 'POST',
      body: JSON.stringify({}),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(400)
  })

  it('POST /api/projects creates project and returns 201', async () => {
    const mockCreate = jest.fn().mockResolvedValue({ id: 'p1', name: 'Office Reno', status: 'not_started' })
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('../../lib/prisma', () => ({ prisma: { project: { create: mockCreate } } }))
    const { POST } = await import('../../app/api/projects/route')
    const req = new Request('http://localhost/api/projects', {
      method: 'POST',
      body: JSON.stringify({ name: 'Office Reno' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(201)
    expect(mockCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ orgId: 'org1', name: 'Office Reno' }),
      })
    )
  })
})
