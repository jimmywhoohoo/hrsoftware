/**
 * @jest-environment node
 */
describe('GET /api/subscription/status', () => {
  beforeEach(() => jest.resetModules())

  it('returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/subscription', () => ({ getSubscriptionStatus: jest.fn() }))
    jest.mock('../../lib/prisma', () => ({ prisma: { subscription: { findUnique: jest.fn() } } }))
    const { GET } = await import('../../app/api/subscription/status/route')
    const res = await GET()
    expect(res.status).toBe(401)
  })

  it('returns status, plan, trialEndsAt, daysRemaining for trialing org', async () => {
    const trialEndsAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('../../lib/subscription', () => ({ getSubscriptionStatus: jest.fn().mockResolvedValue('trialing') }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        subscription: {
          findUnique: jest.fn().mockResolvedValue({ plan: 'pro', trialEndsAt, status: 'trialing' }),
        },
      },
    }))
    const { GET } = await import('../../app/api/subscription/status/route')
    const res = await GET()
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data.status).toBe('trialing')
    expect(data.plan).toBe('pro')
    expect(data.daysRemaining).toBeGreaterThanOrEqual(6)
  })

  it('returns daysRemaining 0 for expired', async () => {
    const trialEndsAt = new Date(Date.now() - 86400_000)
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('../../lib/subscription', () => ({ getSubscriptionStatus: jest.fn().mockResolvedValue('expired') }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        subscription: {
          findUnique: jest.fn().mockResolvedValue({ plan: 'core', trialEndsAt, status: 'trialing' }),
        },
      },
    }))
    const { GET } = await import('../../app/api/subscription/status/route')
    const res = await GET()
    const data = await res.json()
    expect(data.status).toBe('expired')
    expect(data.daysRemaining).toBe(0)
  })
})
