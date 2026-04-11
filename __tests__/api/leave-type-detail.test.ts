/**
 * @jest-environment node
 */
describe('Leave Type Detail API', () => {
  beforeEach(() => jest.resetModules())

  it('PATCH returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { leaveType: { updateMany: jest.fn() } } }))
    const { PATCH } = await import('../../app/api/leave-types/[id]/route')
    const req = new Request('http://localhost/api/leave-types/lt1', {
      method: 'PATCH',
      body: JSON.stringify({ name: 'Study Leave' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await PATCH(req, { params: Promise.resolve({ id: 'lt1' }) })
    expect(res.status).toBe(401)
  })

  it('DELETE returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({
      prisma: { leaveType: { findFirst: jest.fn() }, leaveRequest: { count: jest.fn() } },
    }))
    const { DELETE } = await import('../../app/api/leave-types/[id]/route')
    const req = new Request('http://localhost/api/leave-types/lt1', { method: 'DELETE' })
    const res = await DELETE(req, { params: Promise.resolve({ id: 'lt1' }) })
    expect(res.status).toBe(401)
  })

  it('DELETE returns 400 when leave type has existing requests', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        leaveType: {
          findFirst: jest.fn().mockResolvedValue({ id: 'lt1', orgId: 'org1', name: 'Annual Leave' }),
          deleteMany: jest.fn(),
        },
        leaveRequest: { count: jest.fn().mockResolvedValue(3) },
      },
    }))
    const { DELETE } = await import('../../app/api/leave-types/[id]/route')
    const req = new Request('http://localhost/api/leave-types/lt1', { method: 'DELETE' })
    const res = await DELETE(req, { params: Promise.resolve({ id: 'lt1' }) })
    expect(res.status).toBe(400)
  })
})
