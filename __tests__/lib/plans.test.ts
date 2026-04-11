import { calculateSeatPrice, VOLUME_TIERS } from '../../lib/stripe/plans'

describe('calculateSeatPrice', () => {
  it('returns full price for 1-10 seats', () => {
    expect(calculateSeatPrice(20, 1)).toBe(20)
    expect(calculateSeatPrice(20, 10)).toBe(20)
  })

  it('applies 10% discount for 11-50 seats', () => {
    expect(calculateSeatPrice(20, 11)).toBe(18)
    expect(calculateSeatPrice(20, 50)).toBe(18)
  })

  it('applies 20% discount for 51-200 seats', () => {
    expect(calculateSeatPrice(20, 51)).toBe(16)
    expect(calculateSeatPrice(25, 200)).toBe(20)
  })

  it('applies 20% discount for 200+ seats', () => {
    expect(calculateSeatPrice(35, 201)).toBe(28)
  })
})
