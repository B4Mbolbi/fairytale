// theme/composables/ambientNew/audioBus.js
import { reactive, ref } from 'vue'

// ── глобальное состояние каналов ─────────────────────────────
export const state = reactive({
  master: 1,
  channels: {
    music:   { gain: 0.6, base: 0.6, ducked: false },
    ambient: { gain: 0.5, base: 0.5, ducked: false },
    sfx:     { gain: 0.8, base: 0.8, ducked: false }
  }
})

// «звук разрешён» — сработал первый клик
export const armed = ref(false)

// ── AudioContext ─────────────────────────────────────────────
let ctx = null
const buffers = new Map()   // src -> AudioBuffer (кэш)
const busGains = new Map()  // channel -> GainNode (глобальная шина канала)

export function ensureCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

export function getCtx() { return ctx }

// ── Буферы ──────────────────────────────────────────────────
export async function fetchBuffer(src) {
  if (buffers.has(src)) return buffers.get(src)
  const p = fetch(src)
    .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + src); return r.arrayBuffer() })
    .then((ab) => ensureCtx().decodeAudioData(ab))
  buffers.set(src, p)
  try { return await p } catch (e) { buffers.delete(src); throw e }
}

// ── Глобальные шины каналов ─────────────────────────────────
// Каждый компонент подключает свой blockGain к getBus('ambient'|'sfx'|'music').
// Cue-маркеры меняют громкость именно этих узлов — не трогая источники.
export function getBus(channel) {
  if (!busGains.has(channel)) {
    const c = ensureCtx()
    const g = c.createGain()
    g.gain.value = state.channels[channel].gain * state.master
    g.connect(c.destination)
    busGains.set(channel, g)
  }
  return busGains.get(channel)
}

// ── ramp-хелпер ─────────────────────────────────────────────
export function ramp(nodeOrParam, to, duration = 1) {
  const c = ensureCtx()
  const t = c.currentTime
  // Если передали узел GainNode, достаем из него AudioParam (.gain)
  const param = nodeOrParam.gain && nodeOrParam.gain.cancelScheduledValues ? nodeOrParam.gain : nodeOrParam
  
  if (!param || !param.cancelScheduledValues) return // защита от дурака

  param.cancelScheduledValues(t)
  param.setValueAtTime(param.value, t)
  param.linearRampToValueAtTime(to, t + Math.max(duration, 0.01))
}

// ── Руль канала (для VolumeCue) ─────────────────────────────
export function setChannelGain(channel, target, duration = 1.2) {
  const ch = state.channels[channel]
  if (!ch) return
  ch.base = target
  if (!ch.ducked) ch.gain = target
  const g = busGains.get(channel)
  if (g) ramp(g.gain, ch.gain * state.master, duration)
}

// ── Ducking (для MusicCue и любых one-shot) ─────────────────
export function duck(channels, depth = 0.25, duration = 0.6) {
  for (const name of channels) {
    const ch = state.channels[name]
    if (!ch || ch.ducked) continue
    ch.ducked = true
    ch.gain = ch.base * depth
    const g = busGains.get(name)
    if (g) ramp(g.gain, ch.gain * state.master, duration)
  }
}

export function unduck(channels, duration = 1.5) {
  for (const name of channels) {
    const ch = state.channels[name]
    if (!ch || !ch.ducked) continue
    ch.ducked = false
    ch.gain = ch.base
    const g = busGains.get(name)
    if (g) ramp(g.gain, ch.gain * state.master, duration)
  }
}

// ── Master ──────────────────────────────────────────────────
export function setMaster(target, duration = 0.8) {
  state.master = target
  for (const [name, ch] of Object.entries(state.channels)) {
    const g = busGains.get(name)
    if (g) ramp(g.gain, ch.gain * target, duration)
  }
}