import { describe, expect, it } from 'vitest'

import en from '@/messages/en.json'
import es from '@/messages/es.json'
import { locales } from '@/i18n/config'

function flattenKeys(obj: Record<string, unknown>, prefix = ''): Array<string> {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key
    if (value !== null && typeof value === 'object') {
      return flattenKeys(value as Record<string, unknown>, path)
    }
    return [path]
  })
}

function flattenValues(
  obj: Record<string, unknown>,
  prefix = '',
): Record<string, string> {
  const result: Record<string, string> = {}
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key
    if (value !== null && typeof value === 'object') {
      Object.assign(
        result,
        flattenValues(value as Record<string, unknown>, path),
      )
    } else {
      result[path] = String(value)
    }
  }
  return result
}

describe('message files', () => {
  it('has one message file per configured locale', () => {
    expect(locales).toEqual(['es', 'en'])
  })

  it('has identical key structure in en.json and es.json', () => {
    const enKeys = flattenKeys(en).sort()
    const esKeys = flattenKeys(es).sort()

    const missingInEs = enKeys.filter((key) => !esKeys.includes(key))
    const missingInEn = esKeys.filter((key) => !enKeys.includes(key))

    expect(missingInEs, `keys missing in es.json`).toEqual([])
    expect(missingInEn, `keys missing in en.json`).toEqual([])
  })

  it('has no empty message values in either file', () => {
    for (const [file, messages] of [
      ['en.json', en],
      ['es.json', es],
    ] as const) {
      const values = flattenValues(messages)
      const emptyKeys = Object.entries(values)
        .filter(([, value]) => value.trim() === '')
        .map(([key]) => key)
      expect(emptyKeys, `empty values in ${file}`).toEqual([])
    }
  })
})
