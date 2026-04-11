/**
 * @jest-environment node
 */
describe('Stripe webhook', () => {
  it('returns 400 when stripe-signature header is missing', async () => {
    jest.resetModules()
    jest.mock('next/headers', () => ({
      headers: jest.fn().mockResolvedValue({ get: () => null }),
    }))
    jest.mock('../../../lib/stripe/client', () => ({
      stripe: { webhooks: { constructEvent: jest.fn() } },
    }))
    jest.mock('@prisma/client', () => ({
      PrismaClient: jest.fn().mockImplementation(() => ({
        subscription: { findUnique: jest.fn(), update: jest.fn() },
        $disconnect: jest.fn(),
      })),
    }))

    const { POST } = await import('../../../app/api/webhooks/stripe/route')
    const req = new Request('http://localhost/api/webhooks/stripe', {
      method: 'POST',
      body: '{}',
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(400)
  })
})
