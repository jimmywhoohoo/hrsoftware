/**
 * @jest-environment node
 */
describe('Applicants API', () => {
  beforeEach(() => jest.resetModules())

  it('POST /api/jobs/[id]/applicants returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({
      prisma: { jobPosting: { findFirst: jest.fn() }, applicant: { create: jest.fn() } },
    }))
    const { POST } = await import('../../app/api/jobs/[id]/applicants/route')
    const req = new Request('http://localhost/api/jobs/j1/applicants', {
      method: 'POST',
      body: JSON.stringify({ firstName: 'Jane', lastName: 'Doe', email: 'jane@example.com' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req, { params: Promise.resolve({ id: 'j1' }) })
    expect(res.status).toBe(401)
  })

  it('POST /api/jobs/[id]/applicants returns 400 when required fields missing', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue('org1') }))
    jest.mock('../../lib/prisma', () => ({
      prisma: {
        jobPosting: { findFirst: jest.fn().mockResolvedValue({ id: 'j1' }) },
        applicant: { create: jest.fn() },
      },
    }))
    const { POST } = await import('../../app/api/jobs/[id]/applicants/route')
    const req = new Request('http://localhost/api/jobs/j1/applicants', {
      method: 'POST',
      body: JSON.stringify({ firstName: 'Jane' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await POST(req, { params: Promise.resolve({ id: 'j1' }) })
    expect(res.status).toBe(400)
  })

  it('PATCH /api/applicants/[id] returns 401 when no org', async () => {
    jest.mock('../../lib/auth', () => ({ getOrgId: jest.fn().mockResolvedValue(null) }))
    jest.mock('../../lib/prisma', () => ({ prisma: { applicant: { updateMany: jest.fn() } } }))
    const { PATCH } = await import('../../app/api/applicants/[id]/route')
    const req = new Request('http://localhost/api/applicants/a1', {
      method: 'PATCH',
      body: JSON.stringify({ status: 'interview' }),
      headers: { 'content-type': 'application/json' },
    })
    const res = await PATCH(req, { params: Promise.resolve({ id: 'a1' }) })
    expect(res.status).toBe(401)
  })
})
