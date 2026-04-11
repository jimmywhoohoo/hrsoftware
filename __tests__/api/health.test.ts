/**
 * @jest-environment node
 */
describe('Health endpoint', () => {
  it('returns 200 with status ok', async () => {
    const { GET } = await import('../../app/api/health/route')
    const res = await GET()
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(body.status).toBe('ok')
    expect(typeof body.timestamp).toBe('string')
  })
})
