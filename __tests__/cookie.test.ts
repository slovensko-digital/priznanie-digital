import { checkCookie } from '../src/lib/cookie'

describe('cookie', () => {
  describe('#checkCookie', () => {
    const originalDocument = global['document']

    beforeAll(() => {
      global['document'] = {
        cookie: '',
      } as Document
    })

    afterAll(() => {
      global['document'] = originalDocument
    })

    it('should return true if cookie has expected value', () => {
      document.cookie = 'foo=bar;'
      expect(checkCookie('foo', 'bar')).toBe(true)
    })

    it('should return false if cookie has different value', () => {
      document.cookie = 'foo=barbar;'
      expect(checkCookie('foo', 'bar')).toBe(false)
    })

    it('should return false if cookie does not exist', () => {
      document.cookie = 'foobar=bar;'
      expect(checkCookie('foo', 'bar')).toBe(false)
    })

    it('should return false sever-side (if document is undefined)', () => {
      global['document'] = undefined
      expect(checkCookie('foo', 'bar')).toBe(false)
    })

    it('should return value from passed string', () => {
      global['document'] = undefined
      expect(checkCookie('foo', 'bar', 'foo=bar')).toBe(true)
    })
  })
})
