import { homedir } from 'node:os'
import { join } from 'node:path'

export const HOME = join(homedir(), '.rustdesk-mcp')
// Chrome profile used only by this server: keeps the RustDesk login apart from your everyday Chrome.
export const PROFILE = join(HOME, 'chrome-profile')
export const WEB_CLIENT = 'https://rustdesk.com/web/'
