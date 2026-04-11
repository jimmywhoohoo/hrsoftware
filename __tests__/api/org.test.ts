/**
 * @jest-environment node
 */
describe('Org API', () => {
  beforeEach(() => jest.resetModules())

  it('GET returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { organisation: { findUnique: jest.fn() } } }))
    const { GET } = await import('../../app/api/org/route')
    const res = await GET()
    expect(res.status).toBe(401)
  })

  it('GET returns org data when org exists', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        organisation: {
          findUnique: jest.fn().mockResolvedValue({ id: 'org1', name: 'Acme', slug: 'acme', charityMode: false, charityStatus: 'none' }),
        },
      },
    }))
    const { GET } = await import('../../app/api/org/route')
    const res = await GET()
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(body.name).toBe('Acme')
  })

  it('PATCH returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { organisation: { update: jest.fn() } } }))
    const { PATCH } = await import('../../app/api/org/route')
    const req = new Request('http://localhost/api/org', {
      method: 'PATCH',
      body: JSON.stringify({ name: 'New Name' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await PATCH(req)
    expect(res.status).toBe(401)
  })

  it('PATCH updates org name', async () => {
    const mockUpdate = jest.fn().mockResolvedValue({ id: 'org1', name: 'New Name', slug: 'acme', charityMode: false })
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('../../lib/prisma', () => ({ prisma: { organisation: { update: mockUpdate } } }))
    const { PATCH } = await import('../../app/api/org/route')
    const req = new Request('http://localhost/api/org', {
      method: 'PATCH',
      body: JSON.stringify({ name: 'New Name' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await PATCH(req)
    expect(res.status).toBe(200)
    expect(mockUpdate).toHaveBeenCalledWith(expect.objectContaining({
      where: { id: 'org1' },
      data: expect.objectContaining({ name: 'New Name' }),
    }))
  })
})
