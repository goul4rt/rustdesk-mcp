// Abre o cliente web num Chrome comum para o usuário entrar na conta e fecha sozinho quando o login é salvo.
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { PROFILE, WEB_CLIENT } from './profile.mjs'

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
mkdirSync(PROFILE, { recursive: true, mode: 0o700 })

// Conta gravações de um token não vazio no localStorage (LevelDB); o valor em si nunca é exibido.
export function countTokens(profile) {
  const dir = join(profile, 'Default', 'Local Storage', 'leveldb')
  if (!existsSync(dir)) return 0
  return readdirSync(dir).filter(f => f.endsWith('.log')).reduce((n, f) =>
    n + (readFileSync(join(dir, f), 'latin1').match(/option:local:access_token[\s\S]{1,3}\x01[\x21-\x7e]{16,}/g)?.length ?? 0), 0)
}

if (import.meta.filename === process.argv[1]) {
  const before = countTokens(PROFILE)
  const chrome = spawn(CHROME, [`--user-data-dir=${PROFILE}`, '--no-first-run', '--no-default-browser-check', '--window-size=1100,860', WEB_CLIENT], { stdio: 'ignore' })
  // O Chrome demora a gravar o login em disco, mas sempre grava ao sair: por isso conferimos nos dois momentos.
  chrome.on('exit', () => {
    const ok = countTokens(PROFILE) > before
    console.log(ok ? 'Login salvo.' : 'Janela fechada sem login.')
    process.exit(ok ? 0 : 1)
  })
  console.log('Na janela que abriu: menu ⋮ (canto superior direito) > Login > Google ou GitHub. Depois encerre com Cmd+Q, ou espere ela fechar sozinha.')
  setInterval(() => { if (countTokens(PROFILE) > before) chrome.kill('SIGTERM') }, 1000)
}
