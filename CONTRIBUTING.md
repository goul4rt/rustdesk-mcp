# Contributing

Thanks for your interest! Issues and PRs can be in English or Portuguese.

## Reporting a problem or suggesting something

Open an [issue](https://github.com/goul4rt/rustdesk-mcp/issues/new/choose). Before attaching a screenshot or log,
**remove the RustDesk ID, passwords and any data shown on the remote screen**. Security issues do not go in public
issues: see [SECURITY.md](./SECURITY.md).

## Picking up an issue

- Comment on the issue saying you will do it. The reservation lasts **7 days** without an open PR; after that it is free again.
- Check first that there is no open PR on the same subject.
- Small fixes can go straight to a PR. For a new tool or a large change in behavior, open an issue first.

## Setting up

```bash
git clone https://github.com/goul4rt/rustdesk-mcp.git
cd rustdesk-mcp
npm ci --ignore-scripts
npm run check
```

`npm run check` needs no Chrome, login or remote PC. To try it for real, run `npm run login`, copy `.env.example` to
`.env` and add your clone to your agent with the command `node /path/to/rustdesk-mcp/server.mjs`.

## Where things are

| File | Contents |
| --- | --- |
| `server.mjs` | MCP tools, connection and the bridge to the web client |
| `keys.mjs` | Translates shortcuts (`ctrl+c`) to RustDesk's format |
| `login.mjs` | Login window and detection that the login was saved |
| `profile.mjs` | Paths in `~/.rustdesk-mcp/` and the web client address |
| `test/` | Tests with `node --test` |

The server does not click on the web client's interface. It calls `window.setByName(...)` and listens to `onRgba` and
`onGlobalEvent`, the same bridge the Flutter interface uses. The functions `isolateFromUser`, `installBridge` and
`grabFrame` run inside the page, so they cannot see Node variables.

## Rules that must not break

- The viewer's keyboard, mouse and clipboard never reach the remote PC through the window.
- Connections without end-to-end encryption are refused.
- The password and login token never appear in logs, error messages or tool responses.
- Nothing but MCP messages goes to the server's stdout. Use `console.error` to debug.

## Pull requests

- One change per PR, saying what changes and why. Use `Closes #N` only if it resolves the whole issue.
- Say how you tested it and on which system. For what you did not run, write "not tested: ...".
- A bug fix comes with a test that fails on `main` and passes with the fix, when it does not depend on a remote PC.
- If you change `README.md`, update `README.pt-BR.md` too. If you do not speak Portuguese, say so in the PR and we will do it.
- Commits follow [Conventional Commits](https://www.conventionalcommits.org/): `fix: ...`, `feat: ...`, `docs: ...`.

## Use of AI

PRs made with the help of AI are welcome, with no need to declare it. Whoever opens the PR understands and answers for
what they sent, and ran the checks above. [`AGENTS.md`](./AGENTS.md) sums up these rules for the agent you are using.

## License of contributions

By contributing, you agree to license your contribution under [MIT](./LICENSE).
