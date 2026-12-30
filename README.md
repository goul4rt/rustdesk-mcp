# rustdesk-mcp

**English** | [Português](./README.pt-BR.md)

[![CI](https://github.com/goul4rt/rustdesk-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/goul4rt/rustdesk-mcp/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-yellow.svg)](./LICENSE)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

An [MCP](https://modelcontextprotocol.io) server that lets an AI agent see and control the screen of a remote PC through
[RustDesk](https://rustdesk.com). The agent receives screenshots and uses the mouse and keyboard. It works with Claude
Code, Codex, Gemini CLI, Cursor, OpenCode and other MCP clients that run local servers.

The remote PC only needs RustDesk open: there is no agent, script or MCP server to install there. On your side, the
server uses the official web client (<https://rustdesk.com/web/>) in a Chrome window.

## What it is for

- Operating programs with a graphical interface that have no API or command line.
- Running tasks on another computer by describing what you want in plain language.
- Reading what is on the remote screen, with zoom for small text, and switching between monitors.

When it connects, a window opens with the live remote screen, the current action and a circle on the last click.
It is view-only: your computer's keyboard, mouse and clipboard do not go through it.
**Closing the window ends the session.**

## Installation

You need macOS, Node 22 or later, git and Google Chrome. Only the login requires macOS: Windows and Linux depend on
[issue #1](https://github.com/goul4rt/rustdesk-mcp/issues/1).

### 1. Install and log in to RustDesk

```bash
npm install -g --allow-git=root github:goul4rt/rustdesk-mcp
rustdesk-mcp login
```

`--allow-git=root` is required from npm 12 on, which blocks packages from git by default. To update, run the first
command again.

You only log in once. Use Google or GitHub. It is free, and RustDesk's public server requires it from the controlling
side. The login is stored in `~/.rustdesk-mcp/`, in a Chrome profile separate from yours.

### 2. Set the remote PC

Create the file `~/.rustdesk-mcp/.env`:

```bash
RUSTDESK_ID=123456789
# Optional. Without a password, each connection waits up to 2 min for someone to click "Accept" on the remote PC.
RUSTDESK_PASSWORD=
```

If you set the password, restrict who can read the file: `chmod 600 ~/.rustdesk-mcp/.env`. It is shared by all your
agents. Environment variables with the same names take priority over it.

### 3. Add it to your agent

**Claude Code**

```bash
claude mcp add rustdesk --scope user -- rustdesk-mcp
```

**Codex**

```bash
codex mcp add rustdesk -- rustdesk-mcp
```

If you connect without a password, set `tool_timeout_sec = 180` under `[mcp_servers.rustdesk]` in
`~/.codex/config.toml`, so there is time for someone to accept on the remote PC.

**Gemini CLI**

```bash
gemini mcp add --scope user rustdesk rustdesk-mcp
```

**OpenCode**, in `opencode.json`:

```json
{
  "mcp": {
    "rustdesk": {
      "type": "local",
      "command": ["rustdesk-mcp"]
    }
  }
}
```

**Cursor** (`~/.cursor/mcp.json`) and other clients that use `mcpServers`:

```json
{
  "mcpServers": {
    "rustdesk": {
      "command": "rustdesk-mcp"
    }
  }
}
```

If the agent cannot find the command, use the full path shown by `which rustdesk-mcp`.

Then just ask: *"connect to the remote PC and tell me what is on the screen"*.

## Tools

| Tool | What it does |
| --- | --- |
| `connect` | Connects to the remote PC and returns the screen |
| `screenshot` | Captures the screen; with `region`, zooms in on an area |
| `click` | Clicks with the left, right or middle button, 1 to 3 times |
| `move` | Moves the mouse without clicking |
| `drag` | Drags with the left button |
| `scroll` | Scrolls up or down |
| `type` | Types text into the focused field |
| `key` | Presses a key or shortcut, such as `ctrl+c` or `win+r` |
| `switch_display` | Switches the remote monitor |
| `disconnect` | Ends the session |

Coordinates always refer to the last full-screen screenshot. Every action returns the resulting screen.

## Security and limits

- Only use it on computers you are authorized to control.
- Everything on the remote screen goes to the model as an image.
- The agent acts with the permissions of whoever is logged in on the remote PC. Watch the window and keep tool confirmation on in your client.
- Traffic goes through RustDesk's public servers, with end-to-end encryption. Connections without it are refused.
- The web client is a preview served by rustdesk.com: if they change the JS bridge (`setByName`), this server breaks.
- No support for 2FA, file transfer or remote terminal.
- On Windows, UAC screens only respond if RustDesk is installed as a service.
- One agent at a time: the Chrome profile cannot be opened twice.

Found a security issue? See [SECURITY.md](./SECURITY.md).

## Contributing

Start with the issues labeled
[good first issue](https://github.com/goul4rt/rustdesk-mcp/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22)
and [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[MIT](./LICENSE). Independent project, not affiliated with RustDesk.
