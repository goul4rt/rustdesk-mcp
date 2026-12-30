import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { countTokens } from '../login.mjs'

test('counts only writes of a non-empty token', t => {
  const profile = mkdtempSync(join(tmpdir(), 'rustdesk-mcp-'))
  t.after(() => rmSync(profile, { recursive: true }))
  assert.equal(countTokens(profile), 0) // profile that does not exist yet

  const db = join(profile, 'Default', 'Local Storage', 'leveldb')
  mkdirSync(db, { recursive: true })
  const key = 'option:local:access_token'
  writeFileSync(join(db, '000003.log'), `${key}\x01\x01${key}\x15\x01${'a'.repeat(20)}\x00`, 'latin1')
  assert.equal(countTokens(profile), 1)
})
