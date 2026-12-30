# Instructions for agents contributing to this repository

This is for whoever is **changing rustdesk-mcp**. To use the server, see `README.md`. The full rules and the file map are
in [`CONTRIBUTING.md`](./CONTRIBUTING.md).

## Before opening the PR

1. `npm ci --ignore-scripts && npm run check` passes.
2. For a bug that does not depend on a remote PC, there is a test that fails on `main` and passes with the fix.
3. New or renamed tool: update the table in `README.md` and `README.pt-BR.md`, and the list in `test/server.test.mjs`.
4. The PR says what was tested with a real remote PC and what was not ("not tested: ...").

## Careful

- Do not call `connect` in tests or to experiment unless the user asks: it opens Chrome and controls a real computer.
- Do not read or show the contents of `.env` or `~/.rustdesk-mcp/`: the password and login are there.
- `isolateFromUser`, `installBridge` and `grabFrame` are serialized and run in the page. Do not use anything from the Node scope in them.
- The server's stdout is the MCP channel. A `console.log` there breaks the protocol; use `console.error`.
- Do not loosen the window isolation or accept connections without end-to-end encryption.

## Style

Plain JavaScript (ESM, Node 22+), no build step. No semicolons, single quotes. Text and comments in English. Avoid new
dependencies when Node or Playwright already solve it.
