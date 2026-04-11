jest.mock('@clerk/nextjs/server', () => ({
  clerkMiddleware: (handler: unknown) => handler,
  createRouteMatcher: (routes: string[]) => (req: unknown) => false,
}))

describe('middleware', () => {
  it('exports a default function', async () => {
    const mod = await import('../middleware')
    expect(typeof mod.default).toBe('function')
  })

  it('exports config with matcher', async () => {
    const { config } = await import('../middleware')
    expect(Array.isArray(config.matcher)).toBe(true)
    expect(config.matcher.length).toBeGreaterThan(0)
  })
})
