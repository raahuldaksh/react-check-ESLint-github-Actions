import { readFile } from 'node:fs/promises'
import { expect, test } from 'vitest'

test('App.jsx defines the ArrowIcon function', async () => {
  const appSource = await readFile(new URL('./App.jsx', import.meta.url), 'utf8')

  expect(appSource).toMatch(/function\s+ArrowIcon\s*\(/)
})
