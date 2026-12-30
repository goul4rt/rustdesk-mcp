# Security

Fixes always land on `main`, which is the version installed by `npm install -g`.

## Reporting a vulnerability

Use [GitHub's private form](https://github.com/goul4rt/rustdesk-mcp/security/advisories/new), in English or Portuguese.
Do not open a public issue.

Of particular interest: leaks of the RustDesk password or login, local user input reaching the remote PC through the
window, connections accepted without end-to-end encryption, and code execution on the machine running the server.

Flaws in RustDesk itself should go to [their project](https://github.com/rustdesk/rustdesk/security).
