/**
 * @jest-environment node
 */
import { prisma } from '../../lib/prisma'

describe('Plan 3 schema extensions', () => {
  it('has Goal model', () => {
    expect(typeof prisma.goal).toBe('object')
  })
  it('has Kudos model', () => {
    expect(typeof prisma.kudos).toBe('object')
  })
})
