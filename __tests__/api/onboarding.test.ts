/**
 * @jest-environment node
 */
describe('POST /api/onboarding', () => {
  beforeEach(() => jest.resetModules())

  function makeReq(body: object) {
    return new Request('http://localhost/api/onboarding', {
      method: 'POST',
      body: JSON.stringify(body),
      headers: { 'content-type': 'application/json' },
    })
  }

  it('returns 401 when not authenticated', async () => {
    jest.mock('@clerk/nextjs/server', () => ({
      auth: jest.fn().mockResolvedValue({ userId: null, orgId: null }),
      clerkClient: jest.fn(),
    }))
    jest.mock('../../lib/prisma', () => ({ prisma: {} }))
    jest.mock('../../lib/stripe/client', () => ({ stripe: {} }))
    const { POST } = await import('../../app/api/onboarding/route')
    const res = await POST(makeReq({ companyName: 'Acme', planId: 'pro' }))
    expect(res.status).toBe(401)
  })

  it('returns 400 when companyName is missing', async () => {
    jest.mock('@clerk/nextjs/server', () => ({
      auth: jest.fn().mockResolvedValue({ userId: 'user_1', orgId: null }),
      clerkClient: jest.fn(),
    }))
    jest.mock('../../lib/prisma', () => ({ prisma: {} }))
    jest.mock('../../lib/stripe/client', () => ({ stripe: {} }))
    const { POST } = await import('../../app/api/onboarding/route')
    const res = await POST(makeReq({ planId: 'pro' }))
    expect(res.status).toBe(400)
  })

  it('returns 400 when planId is invalid', async () => {
    jest.mock('@clerk/nextjs/server', () => ({
      auth: jest.fn().mockResolvedValue({ userId: 'user_1', orgId: null }),
      clerkClient: jest.fn(),
    }))
    jest.mock('../../lib/prisma', () => ({ prisma: {} }))
    jest.mock('../../lib/stripe/client', () => ({ stripe: {} }))
    const { POST } = await import('../../app/api/onboarding/route')
    const res = await POST(makeReq({ companyName: 'Acme', planId: 'enterprise' }))
    expect(res.status).toBe(400)
  })

  it('returns 200 on successful onboarding', async () => {
    const mockClerkOrg = { id: 'clerk_org_1' }
    const mockClerkClient = {
      organizations: {
        createOrganization: jest.fn().mockResolvedValue(mockClerkOrg),
        createOrganizationMembership: jest.fn().mockResolvedValue({}),
      },
      users: { getUser: jest.fn().mockResolvedValue({ emailAddresses: [{ emailAddress: 'test@example.com' }] }) },
    }
    jest.mock('@clerk/nextjs/server', () => ({
      auth: jest.fn().mockResolvedValue({ userId: 'user_1', orgId: null }),
      clerkClient: jest.fn().mockResolvedValue(mockClerkClient),
    }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        organisation: {
          findUnique: jest.fn().mockResolvedValue(null),
          upsert: jest.fn().mockResolvedValue({ id: 'org_1' }),
        },
        user: { update: jest.fn().mockResolvedValue({}) },
        subscription: { create: jest.fn().mockResolvedValue({}) },
      },
    }))
    jest.mock('../../lib/stripe/client', () => ({
      stripe: {
        customers: { create: jest.fn().mockResolvedValue({ id: 'cus_1' }) },
        subscriptions: { create: jest.fn().mockResolvedValue({ id: 'sub_1', items: { data: [{ price: { id: 'price_1' } }] } }) },
      },
    }))
    const { POST } = await import('../../app/api/onboarding/route')
    const res = await POST(makeReq({ companyName: 'Acme Corp', planId: 'pro' }))
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data.success).toBe(true)
  })
})
