/**
 * @jest-environment node
 */
describe('Jobs API', () => {
  beforeEach(() => jest.resetModules())

  it('GET /api/jobs returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { jobPosting: { findMany: jest.fn() } } }))
    const { GET } = await import('../../app/api/jobs/route')
    const res = await GET()
    expect(res.status).toBe(401)
  })

  it('POST /api/jobs returns 400 when required fields missing', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('../../lib/prisma', () => ({ prisma: { jobPosting: { create: jest.fn() } } }))
    const { POST } = await import('../../app/api/jobs/route')
    const req = new Request('http://localhost/api/jobs', {
      method: 'POST',
      body: JSON.stringify({ title: 'Engineer' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(400)
  })

  it('POST /api/jobs returns 201 with all required fields', async () => {
    const mockCreate = jest.fn().mockResolvedValue({ id: 'j1', title: 'Engineer', status: 'open' })
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('../../lib/prisma', () => ({ prisma: { jobPosting: { create: mockCreate } } }))
    const { POST } = await import('../../app/api/jobs/route')
    const req = new Request('http://localhost/api/jobs', {
      method: 'POST',
      body: JSON.stringify({ title: 'Engineer', department: 'Engineering', location: 'Remote', description: 'Build stuff' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(201)
  })
})
