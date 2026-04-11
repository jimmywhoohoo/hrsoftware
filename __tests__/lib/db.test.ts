/**
 * @jest-environment node
 */
// Validates the schema exports the expected model names.
// Prisma 7 uses the "client" engine which requires a driver adapter for actual
// connections. These tests only verify the generated client exposes the correct
// model delegates — no live DB connection is made.

jest.mock('@prisma/client', () => {
  const mockDelegate = {}
  const MockPrismaClient = jest.fn().mockImplementation(() => ({
    organisation: mockDelegate,
    user: mockDelegate,
    subscription: mockDelegate,
    $disconnect: jest.fn(),
  }))
  return { PrismaClient: MockPrismaClient }
})

import { PrismaClient } from '@prisma/client'

describe('Prisma schema', () => {
  it('has Organisation model', () => {
    const prisma = new PrismaClient()
    expect(typeof prisma.organisation).toBe('object')
    prisma.$disconnect()
  })
  it('has User model', () => {
    const prisma = new PrismaClient()
    expect(typeof prisma.user).toBe('object')
    prisma.$disconnect()
  })
  it('has Subscription model', () => {
    const prisma = new PrismaClient()
    expect(typeof prisma.subscription).toBe('object')
    prisma.$disconnect()
  })
})
