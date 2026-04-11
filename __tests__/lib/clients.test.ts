describe('Service clients', () => {
  it('resend client exports sendEmail function', async () => {
    process.env.RESEND_API_KEY = 'test-key'
    jest.mock('resend', () => ({
      Resend: jest.fn().mockImplementation(() => ({
        emails: { send: jest.fn() },
      })),
    }))
    const { sendEmail } = await import('../../lib/resend/client')
    expect(typeof sendEmail).toBe('function')
  })

  it('redis client is an object', async () => {
    process.env.UPSTASH_REDIS_REST_URL = 'https://test.upstash.io'
    process.env.UPSTASH_REDIS_REST_TOKEN = 'test-token'
    jest.mock('@upstash/redis', () => ({
      Redis: jest.fn().mockImplementation(() => ({
        get: jest.fn(),
        set: jest.fn(),
      })),
    }))
    const { redis } = await import('../../lib/redis/client')
    expect(typeof redis).toBe('object')
  })
})
