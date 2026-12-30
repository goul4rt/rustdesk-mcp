// Starts the real server and speaks MCP to it. Does not call connect: that would open Chrome.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import pkg from '../package.json' with { type: 'json' }

test('the server answers an MCP client', async t => {
  const client = new Client({ name: 'test', version: '1.0.0' })
  t.after(() => client.close())
  await client.connect(new StdioClientTransport({
    command: process.execPath,
    args: [fileURLToPath(new URL('../server.mjs', import.meta.url))],
  }))
  assert.equal(client.getServerVersion().version, pkg.version)

  const { tools } = await client.listTools()
  assert.deepEqual(tools.map(t => t.name).sort(),
    ['click', 'connect', 'disconnect', 'drag', 'key', 'move', 'screenshot', 'scroll', 'switch_display', 'type'])

  // Without a session, every action fails with a clear instruction instead of hanging.
  for (const [name, args] of [['screenshot', {}], ['click', { x: 1, y: 1 }], ['type', { text: 'hi' }], ['key', { keys: 'enter' }]]) {
    const res = await client.callTool({ name, arguments: args })
    assert.equal(res.isError, true, name)
    assert.match(res.content[0].text, /Call connect/, name)
  }
})
