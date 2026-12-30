// Opens the web client in a regular Chrome so the user can log in, and closes it once the login is saved.
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { PROFILE, WEB_CLIENT } from './profile.mjs'

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

// Counts writes of a non-empty token to localStorage (LevelDB); the value itself is never shown.
export function countTokens(profile) {
  const dir = join(profile, 'Default', 'Local Storage', 'leveldb')
  if (!existsSync(dir)) return 0
  return readdirSync(dir).filter(f => f.endsWith('.log')).reduce((n, f) =>
    n + (readFileSync(join(dir, f), 'latin1').match(/option:local:access_token[\s\S]{1,3}\x01[\x21-\x7e]{16,}/g)?.length ?? 0), 0)
}

// Resolves with the exit code: 0 if the login was saved, 1 if not.
export function login() {
  if (!existsSync(CHROME)) {
    console.error(`Chrome not found at ${CHROME}. For now, login only works on macOS.`)
    return Promise.resolve(1)
  }
  mkdirSync(PROFILE, { recursive: true, mode: 0o700 })
  const before = countTokens(PROFILE)
  const chrome = spawn(CHROME, [`--user-data-dir=${PROFILE}`, '--no-first-run', '--no-default-browser-check', '--window-size=1100,860', WEB_CLIENT], { stdio: 'ignore' })
  console.log('In the window that opened: ⋮ menu (top right corner) > Login > Google or GitHub. Then quit with Cmd+Q, or wait for it to close by itself.')
  setInterval(() => { if (countTokens(PROFILE) > before) chrome.kill('SIGTERM') }, 1000)
  // Chrome takes a while to write the login to disk, but always does so on exit: that is why we check both times.
  return new Promise(resolve => chrome.on('exit', () => {
    const ok = countTokens(PROFILE) > before
    console.log(ok ? 'Login saved.' : 'Window closed without logging in.')
    resolve(ok ? 0 : 1)
  }))
}
