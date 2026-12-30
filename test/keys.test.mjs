import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseChord } from '../keys.mjs'

test('traduz teclas e atalhos para o formato do RustDesk', () => {
  assert.deepEqual(parseChord('enter'), { name: 'VK_RETURN', down: 'false', press: 'true' })
  assert.deepEqual(parseChord('Ctrl+Shift+T'), { name: 'VK_T', down: 'false', press: 'true', ctrl: 'true', shift: 'true' })
  assert.deepEqual(parseChord('win+r'), { name: 'VK_R', down: 'false', press: 'true', command: 'true' })
})

test('recusa tecla e modificador desconhecidos', () => {
  assert.throws(() => parseChord('ctrl+banana'), /Tecla desconhecida: "banana"/)
  assert.throws(() => parseChord('foo+c'), /Modificador desconhecido: "foo"/)
})
