/**
 * @jest-environment node
 */
describe('getSubscriptionStatus', () => {
  beforeEach(() => jest.resetModules())

  it('returns none when no subscription record', async () => {
    jest.mock('../../lib/prisma', () => ({
      prisma: { subscription: { findUnique: jest.fn().mockResolvedValue(null) } },
    }))
    const { getSubscriptionStatus } = await import('../../lib/subscription')
    expect(await getSubscriptionStatus('org1')).toBe('none')
  })

  it('returns active when status is active', async () => {
    jest.mock('../../lib/prisma', () => ({
      prisma: { subscription: { findUnique: jest.fn().mockResolvedValue({ status: 'active', trialEndsAt: null }) } },
    }))
    const { getSubscriptionStatus } = await import('../../lib/subscription')
    expect(await getSubscriptionStatus('org1')).toBe('active')
  })

  it('returns trialing when status is trialing and trial not ended', async () => {
    const future = new Date(Date.now() + 86400_000)
    jest.mock('../../lib/prisma', () => ({
      prisma: { subscription: { findUnique: jest.fn().mockResolvedValue({ status: 'trialing', trialEndsAt: future }) } },
    }))
    const { getSubscriptionStatus } = await import('../../lib/subscription')
    expect(await getSubscriptionStatus('org1')).toBe('trialing')
  })

  it('returns expired when status is trialing but trial has ended', async () => {
    const past = new Date(Date.now() - 86400_000)
    jest.mock('../../lib/prisma', () => ({
      prisma: { subscription: { findUnique: jest.fn().mockResolvedValue({ status: 'trialing', trialEndsAt: past }) } },
    }))
    const { getSubscriptionStatus } = await import('../../lib/subscription')
    expect(await getSubscriptionStatus('org1')).toBe('expired')
  })

  it('returns past_due when status is past_due', async () => {
    jest.mock('../../lib/prisma', () => ({
      prisma: { subscription: { findUnique: jest.fn().mockResolvedValue({ status: 'past_due', trialEndsAt: null }) } },
    }))
    const { getSubscriptionStatus } = await import('../../lib/subscription')
    expect(await getSubscriptionStatus('org1')).toBe('past_due')
  })

  it('returns expired when status is canceled', async () => {
    jest.mock('../../lib/prisma', () => ({
      prisma: { subscription: { findUnique: jest.fn().mockResolvedValue({ status: 'canceled', trialEndsAt: null }) } },
    }))
    const { getSubscriptionStatus } = await import('../../lib/subscription')
    expect(await getSubscriptionStatus('org1')).toBe('expired')
  })
})

describe('requireActiveSubscription', () => {
  beforeEach(() => jest.resetModules())

  it('returns null when subscription is active', async () => {
    jest.mock('../../lib/prisma', () => ({
      prisma: { subscription: { findUnique: jest.fn().mockResolvedValue({ status: 'active', trialEndsAt: null }) } },
    }))
    const { requireActiveSubscription } = await import('../../lib/subscription')
    const result = await requireActiveSubscription('org1')
    expect(result).toBeNull()
  })

  it('returns 403 response when subscription is expired', async () => {
    const past = new Date(Date.now() - 86400_000)
    jest.mock('../../lib/prisma', () => ({
      prisma: { subscription: { findUnique: jest.fn().mockResolvedValue({ status: 'trialing', trialEndsAt: past }) } },
    }))
    const { requireActiveSubscription } = await import('../../lib/subscription')
    const result = await requireActiveSubscription('org1')
    expect(result).not.toBeNull()
    expect(result!.status).toBe(403)
  })

  it('returns 403 response when subscription is past_due', async () => {
    jest.mock('../../lib/prisma', () => ({
      prisma: { subscription: { findUnique: jest.fn().mockResolvedValue({ status: 'past_due', trialEndsAt: null }) } },
    }))
    const { requireActiveSubscription } = await import('../../lib/subscription')
    const result = await requireActiveSubscription('org1')
    expect(result!.status).toBe(403)
  })
})
