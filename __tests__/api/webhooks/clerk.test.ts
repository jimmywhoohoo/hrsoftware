/**
 * @jest-environment node
 */

describe('Clerk webhook', () => {
  it('returns 400 when svix headers are missing', async () => {
    // Mock next/headers and @prisma/client to avoid Next.js server context
    jest.resetModules()
    jest.mock('next/headers', () => ({
      headers: () => ({ get: () => null }),
    }))
    jest.mock('@prisma/client', () => ({
      PrismaClient: jest.fn().mockImplementation(() => ({
        user: { upsert: jest.fn() },
        organisation: { upsert: jest.fn(), findUnique: jest.fn() },
        $disconnect: jest.fn(),
      })),
    }))

    const { POST } = await import('../../../app/api/webhooks/clerk/route')
    const req = new Request('http://localhost/api/webhooks/clerk', {
      method: 'POST',
      body: JSON.stringify({}),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(400)
  })
})
