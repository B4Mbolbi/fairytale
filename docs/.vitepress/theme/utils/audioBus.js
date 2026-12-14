// ============================================================
//  audioBus — общая аудио-обвязка для всех звуковых блоков.
//  Один AudioContext на сайт и отдельная шина громкости на каждый
//  план: 'ambient' (фон главы) и 'sfx' (передний план). Планы
//  смешиваются независимо и не глушат друг друга.
// ============================================================
import { ref } from 'vue'

// «Звук разрешён» — один флаг на весь сайт: одно нажатие включает
// и атмосферу, и звуки переднего плана
export const armed = ref(false)

let ctx = null
const buses = new Map()
const bufferCache = new Map()   // src -> AudioBuffer (кэш на всю сессию)

export function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    ctx = new AC()
  }
  return ctx
}

// Отдельная шина на каждый план: громкость планов управляется независимо
export function getBus(name) {
  if (!buses.has(name)) {
    const bus = ctx.createGain()
    bus.gain.value = 1
    bus.connect(ctx.destination)
    buses.set(name, bus)
  }
  return buses.get(name)
}

// Плавное изменение громкости средствами Web Audio — без рывков
export function ramp(node, value, seconds) {
  node.gain.setTargetAtTime(value, ctx.currentTime, Math.max(seconds, 0.05) / 3)
}

export async function fetchBuffer(src) {
  if (bufferCache.has(src)) return bufferCache.get(src)
  const res = await fetch(src)
  if (!res.ok) throw new Error('Файл не найден: ' + src)
  const buf = await ctx.decodeAudioData(await res.arrayBuffer())
  bufferCache.set(src, buf)
  return buf
}