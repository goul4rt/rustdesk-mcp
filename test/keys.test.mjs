import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseChord } from '../keys.mjs'

test('traduz teclas e atalhos para o formato do RustDesk', () => {
  assert.deepEqual(parseChord('enter'), { name: 'VK_RETURN', down: 'false', press: 'true' })
  assert.deepEqual(parseChord('Ctrl+Shift+T'), { name: 'VK_T', down: 'false', press: 'true', ctrl: 'true', shift: 'true' })
  assert.deepEqual(parseChord('win+r'), { name: 'VK_R', down: 'false', press: 'true', command: 'true' })
})

test('aceita a tecla + sozinha e com modificadores', () => {
  assert.deepEqual(parseChord('+'), { name: '+', down: 'false', press: 'true' })
  assert.deepEqual(parseChord(' + '), { name: '+', down: 'false', press: 'true' })
  assert.deepEqual(parseChord('ctrl++'), { name: '+', down: 'false', press: 'true', ctrl: 'true' })
  assert.deepEqual(parseChord('CTRL++'), { name: '+', down: 'false', press: 'true', ctrl: 'true' })
  assert.deepEqual(parseChord('ctrl+shift++'), { name: '+', down: 'false', press: 'true', ctrl: 'true', shift: 'true' })
  assert.deepEqual(parseChord('ctrl + +'), { name: '+', down: 'false', press: 'true', ctrl: 'true' })
  assert.deepEqual(parseChord('ctrl++ '), { name: '+', down: 'false', press: 'true', ctrl: 'true' })
})

test('recusa tecla e modificador desconhecidos', () => {
  assert.throws(() => parseChord('ctrl+banana'), /Tecla desconhecida: "banana"/)
  assert.throws(() => parseChord('foo+c'), /Modificador desconhecido: "foo"/)
  assert.throws(() => parseChord(''), /Tecla desconhecida: ""/)
  assert.throws(() => parseChord('   '), /Tecla desconhecida: ""/)
  assert.throws(() => parseChord('ctrl+'), /Tecla desconhecida: ""/)
  assert.throws(() => parseChord('ctrl+ '), /Tecla desconhecida: ""/)
  assert.throws(() => parseChord('ctrl+shift+'), /Tecla desconhecida: ""/)
  assert.throws(() => parseChord('++'), /Modificador desconhecido: ""/)
  assert.throws(() => parseChord('+ +'), /Modificador desconhecido: ""/)
  assert.throws(() => parseChord('ctrl+++'), /Modificador desconhecido: ""/)
  assert.throws(() => parseChord('ctrl++a'), /Modificador desconhecido: ""/)
  assert.throws(() => parseChord('+a'), /Modificador desconhecido: ""/)
  assert.throws(() => parseChord('ctrl++shift'), /Tecla desconhecida: "shift"/)
  assert.throws(() => parseChord('ctrl+++shift'), /Tecla desconhecida: "shift"/)
})
