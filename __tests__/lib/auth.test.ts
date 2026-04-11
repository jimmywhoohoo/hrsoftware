/**
 * @jest-environment node
 */
describe('getOrgId', () => {
  beforeEach(() => jest.resetModules())

  it('returns null when no Clerk org', async () => {
    jest.mock('@clerk/nextjs/server', () => ({
      auth: jest.fn().mockResolvedValue({ orgId: null }),
    }))
    jest.mock('../../lib/prisma', () => ({
      prisma: { organisation: { findUnique: jest.fn() } },
    }))
    const { getOrgId } = await import('../../lib/auth')
    const result = await getOrgId()
    expect(result).toBeNull()
  })

  it('returns orgId when org exists', async () => {
    jest.mock('@clerk/nextjs/server', () => ({
      auth: jest.fn().mockResolvedValue({ orgId: 'clerk_org_123' }),
    }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        organisation: {
          findUnique: jest.fn().mockResolvedValue({ id: 'internal_org_abc' }),
        },
      },
    }))
    const { getOrgId } = await import('../../lib/auth')
    const result = await getOrgId()
    expect(result).toBe('internal_org_abc')
  })
})
