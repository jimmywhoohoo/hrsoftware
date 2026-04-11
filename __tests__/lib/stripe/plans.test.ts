import { PLANS, getPlanByPriceId } from '../../../lib/stripe/plans'

describe('PLANS', () => {
  it('has core, pro, and elite plans', () => {
    expect(PLANS.core).toBeDefined()
    expect(PLANS.pro).toBeDefined()
    expect(PLANS.elite).toBeDefined()
  })

  it('core plan has basePrice of 20', () => {
    expect(PLANS.core.basePrice).toBe(20)
  })

  it('pro plan has basePrice of 25', () => {
    expect(PLANS.pro.basePrice).toBe(25)
  })

  it('elite plan has basePrice of 35', () => {
    expect(PLANS.elite.basePrice).toBe(35)
  })
})

describe('getPlanByPriceId', () => {
  it('returns undefined for unknown price id', () => {
    expect(getPlanByPriceId('unknown')).toBeUndefined()
  })
})
