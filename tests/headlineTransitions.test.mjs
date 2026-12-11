import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

test('rotating dashboard headlines hide the previous phrase before fading the next one in', () => {
  const css = readFileSync('src/App.css', 'utf8')
  const outgoing = css.match(/\.dashboard-headline-track > span\s*\{([^}]*)\}/s)?.[1]
  const incoming = css.match(/\.dashboard-headline-track > span\.is-current\s*\{([^}]*)\}/s)?.[1]

  assert.ok(outgoing)
  assert.ok(incoming)
  assert.match(outgoing, /visibility:\s*hidden/)
  assert.match(outgoing, /opacity:\s*0/)
  assert.match(outgoing, /opacity 360ms ease/)
  assert.match(incoming, /visibility:\s*visible/)
  assert.match(incoming, /opacity:\s*1/)
})
