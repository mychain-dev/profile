import { expect, test } from 'bun:test'
import { profileFields } from '../src/model'

test('read the public fields while preserving application metadata', () => {
  expect(profileFields('')).toEqual({})
  expect(profileFields('{"name":"Laura","custom":42}')).toEqual({ name: 'Laura', custom: 42 })
  for (const value of ['[]', 'null', '42', 'invalid']) expect(() => profileFields(value)).toThrow()
})
