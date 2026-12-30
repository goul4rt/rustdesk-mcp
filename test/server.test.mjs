// Sobe o servidor de verdade e fala MCP com ele. Não chama connect: isso abriria o Chrome.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import pkg from '../package.json' with { type: 'json' }

test('o servidor responde a um cliente MCP', async t => {
  const client = new Client({ name: 'teste', version: '1.0.0' })
  t.after(() => client.close())
  await client.connect(new StdioClientTransport({
    command: process.execPath,
    args: [fileURLToPath(new URL('../server.mjs', import.meta.url))],
  }))
  assert.equal(client.getServerVersion().version, pkg.version)

  const { tools } = await client.listTools()
  assert.deepEqual(tools.map(t => t.name).sort(),
    ['click', 'connect', 'disconnect', 'drag', 'key', 'move', 'screenshot', 'scroll', 'switch_display', 'type'])

  // Sem sessão, toda ação falha com uma instrução clara em vez de travar.
  for (const [name, args] of [['screenshot', {}], ['click', { x: 1, y: 1 }], ['type', { text: 'oi' }], ['key', { keys: 'enter' }]]) {
    const res = await client.callTool({ name, arguments: args })
    assert.equal(res.isError, true, name)
    assert.match(res.content[0].text, /Chame connect/, name)
  }
})
