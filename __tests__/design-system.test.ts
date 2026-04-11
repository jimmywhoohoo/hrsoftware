import config from '../tailwind.config'

describe('design system tokens', () => {
  it('has PeopleOS green as primary', () => {
    expect(config.theme?.extend?.colors?.primary).toBe('#22c55e')
  })
  it('has dark background token', () => {
    expect(config.theme?.extend?.colors?.surface).toBe('#0d0d0d')
  })
  it('has base background token', () => {
    expect(config.theme?.extend?.colors?.base).toBe('#0a0a0a')
  })
})
