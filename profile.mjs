import { homedir } from 'node:os'
import { join } from 'node:path'

// Perfil do Chrome só deste MCP: guarda o login no RustDesk, separado do seu Chrome do dia a dia.
export const PROFILE = join(homedir(), '.rustdesk-mcp', 'chrome-profile')
export const WEB_CLIENT = 'https://rustdesk.com/web/'
