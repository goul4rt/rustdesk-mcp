// Traduz atalhos como "ctrl+c" para o formato que o RustDesk espera em input_key.
const KEYS = {
  enter: 'VK_RETURN', return: 'VK_RETURN', esc: 'VK_ESCAPE', escape: 'VK_ESCAPE', tab: 'VK_TAB', space: 'VK_SPACE',
  backspace: 'VK_BACK', delete: 'VK_DELETE', insert: 'VK_INSERT', home: 'VK_HOME', end: 'VK_END',
  pageup: 'VK_PRIOR', pagedown: 'VK_NEXT', up: 'VK_UP', down: 'VK_DOWN', left: 'VK_LEFT', right: 'VK_RIGHT',
  printscreen: 'VK_SNAPSHOT', win: 'Meta', cmd: 'Meta', meta: 'Meta',
  ...Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`f${i + 1}`, `VK_F${i + 1}`])),
}
const MODS = { ctrl: 'ctrl', control: 'ctrl', alt: 'alt', option: 'alt', shift: 'shift', win: 'command', cmd: 'command', meta: 'command' }

export function parseChord(chord) {
  const parts = chord.toLowerCase().split('+').map(p => p.trim())
  let last = parts.pop()
  // "ctrl++" gera dois vazios no fim (o separador e a tecla "+"); "ctrl+" gera só um.
  if (!last && parts.at(-1) === '') {
    parts.pop()
    last = '+'
  }
  const name = KEYS[last] ?? (/^[a-z0-9]$/.test(last) ? `VK_${last.toUpperCase()}` : last.length === 1 ? last : null)
  if (!name) throw new Error(`Tecla desconhecida: "${last}"`)
  const ev = { name, down: 'false', press: 'true' }
  for (const m of parts) {
    if (!MODS[m]) throw new Error(`Modificador desconhecido: "${m}"`)
    ev[MODS[m]] = 'true'
  }
  return ev
}
