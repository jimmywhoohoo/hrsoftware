describe('Supabase clients', () => {
  beforeEach(() => {
    jest.resetModules()
  })

  it('createBrowserClient returns object with from method', async () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test.supabase.co'
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'test-anon-key'
    const { createBrowserClient } = await import('../../lib/supabase/client')
    const client = createBrowserClient()
    expect(typeof client.from).toBe('function')
  })

  it('createAdminClient returns object with from method', async () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test.supabase.co'
    process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-service-key'
    const { createAdminClient } = await import('../../lib/supabase/admin')
    const client = createAdminClient()
    expect(typeof client.from).toBe('function')
  })
})
