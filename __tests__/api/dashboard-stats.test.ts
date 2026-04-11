/**
 * @jest-environment node
 */
describe('Dashboard Stats API', () => {
  beforeEach(() => jest.resetModules())

  it('returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        employee: { count: jest.fn() },
        leaveRequest: { count: jest.fn(), findMany: jest.fn() },
        goal: { count: jest.fn() },
        kudos: { findMany: jest.fn() },
      },
    }))
    const { GET } = await import('../../app/api/dashboard/stats/route')
    const res = await GET()
    expect(res.status).toBe(401)
  })

  it('returns stats shape when org exists', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        employee: { count: jest.fn().mockResolvedValue(10) },
        leaveRequest: {
          count: jest.fn().mockResolvedValue(2),
          findMany: jest.fn().mockResolvedValue([]),
        },
        goal: { count: jest.fn().mockResolvedValue(5) },
        kudos: { findMany: jest.fn().mockResolvedValue([]) },
      },
    }))
    const { GET } = await import('../../app/api/dashboard/stats/route')
    const res = await GET()
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(body).toHaveProperty('totalEmployees')
    expect(body).toHaveProperty('pendingLeaveRequests')
    expect(body).toHaveProperty('recentLeaveRequests')
    expect(body).toHaveProperty('recentKudos')
  })
})
