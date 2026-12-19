<!-- theme/components/AudioZone.vue -->
<script>
// ============================================================
//  AudioZone — звуковая зона главы.
//  Один компонент для фона (bus="ambient") и переднего плана
//  (bus="sfx"). Шины независимы и могут звучать одновременно.
// ============================================================
import * as bus from './audioBus.js'

const registeredByBus = {
  ambient: new Set(),
  sfx: new Set(),
}

function sortedZones(busName) {
  return [...registeredByBus[busName]].sort((a, b) => a.getStart() - b.getStart())
}

function currentOwner(busName) {
  const zones = sortedZones(busName)
  if (!zones.length) return null
  const center = window.scrollY + window.innerHeight / 2
  let target = zones[0].fallbackToFirst ? zones[0] : null
  for (const z of zones) if (center >= z.getStart()) target = z
  const last = zones[zones.length - 1]
  if (target !== last && last.getStart() - window.scrollY < window.innerHeight) {
    target = last
  }
  return target
}

function refreshBus(busName) {
  const owner = currentOwner(busName)
  for (const z of registeredByBus[busName]) {
    z.setActive(z === owner)
    if (z === owner) z.updateProgress()
  }
}

function refreshAll() {
  refreshBus('ambient')
  refreshBus('sfx')
}

if (typeof window !== 'undefined') {
  window.addEventListener('scroll', () => {
    if (bus.armed.value) refreshAll()
  }, { passive: true })
}

function register(api, busName) {
  registeredByBus[busName].add(api)
  return () => registeredByBus[busName].delete(api)
}

export default { name: 'AudioZone' }
</script>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { armed, ensureCtx, getBus, ramp, fetchBuffer, unduck } from './audioBus.js'

const props = defineProps({
  bus:             { type: String, default: 'ambient' }, // 'ambient' | 'sfx'
  fallbackToFirst: { type: Boolean, default: undefined }, // undefined => bus==='ambient'
  sounds:          { type: Array, required: true },       // [{ src, title, gain? }]
  title:           { type: String, default: 'Звук' },
  icon:            { type: String, default: '🎧' },
  volume:          { type: Number, default: 0.3 },
  fade:            { type: Number, default: 2.5 }
})

const isAmbient = computed(() => props.bus === 'ambient')
const fallback = computed(() =>
  props.fallbackToFirst === undefined ? isAmbient.value : props.fallbackToFirst
)

const el = ref(null)
const active = ref(false)
const loading = ref(false)
const failed = ref(false)
const current = ref(0)

let layers = []
let blockGain = null
let preparing = false
let prepared = false
let unregister = null
let lastBuffers = []

const playing = computed(() => armed.value && active.value)


const subtitle = computed(() => {
  if (failed.value) return 'файл звука не найден'
  if (loading.value) return 'загружаю звук…'
  if (armed.value && active.value) {
    return fallback.value
      ? props.sounds[current.value]?.title
      : props.sounds.map(s => s.title).join(' · ')
  }
  if (armed.value) return 'звук включён — эта зона впереди'
  return isAmbient.value
    ? 'атмосфера · нажми, чтобы включить'
    : 'звук сцены · нажми, чтобы включить'
})

function gainOf(i) {
  return props.sounds[i]?.gain ?? props.volume
}

function getStart() {
  return el.value.getBoundingClientRect().top + window.scrollY
}

function buildSources() {
  layers.forEach((l) => {
    try { l.source.stop() } catch (e) {}
    try { l.gain.disconnect() } catch (e) {}
  })
  layers = []
  const c = ensureCtx()
  lastBuffers.forEach((buffer) => {
    const gain = c.createGain()
    gain.gain.value = 0
    gain.connect(blockGain)
    const source = c.createBufferSource()
    source.buffer = buffer
    source.loop = true
    source.connect(gain)
    source.start()
    layers.push({ gain, source })
  })
}

async function prepare() {
  if (prepared || preparing) return
  preparing = true
  loading.value = true
  try {
    const c = ensureCtx()
    await c.resume()
    blockGain = c.createGain()
    blockGain.gain.value = 0
    blockGain.connect(getBus(props.bus))
    lastBuffers = []
    for (const spec of props.sounds) lastBuffers.push(await fetchBuffer(spec.src))
    buildSources()
    prepared = true
  } catch (e) {
    failed.value = true
    console.warn('[AudioZone]', e)
  } finally {
    loading.value = false
    preparing = false
  }
}


function applyGains() {
  if (!prepared) return
  if (fallback.value) {
    // старый режим «плейлиста»: звучит только текущий звук
    layers.forEach((l, i) => ramp(l.gain, i === current.value ? gainOf(i) : 0, props.fade))
  } else {
    // режим «слоёв»: все звуки одновременно, каждый со своим gain
    layers.forEach((l, i) => ramp(l.gain, gainOf(i), props.fade))
  }
  ramp(blockGain, 1, 1)
}

function setActive(v) {
  if (v === active.value) return
  active.value = v
  if (v) prepare().then(applyGains)
  else {
    if (blockGain) ramp(blockGain, 0, props.fade)
    layers.forEach((l) => ramp(l.gain, 0, props.fade))
  }
}

function updateProgress() {
  if (!prepared || !fallback.value) return   // ← добавлен !fallback.value
  const zones = sortedZones(props.bus)
  const i = zones.indexOf(api)
  const spanEnd = i >= 0 && zones[i + 1]
    ? zones[i + 1].getStart()
    : document.documentElement.scrollHeight
  const span = Math.max(spanEnd - getStart(), 1)
  const center = window.scrollY + window.innerHeight / 2
  const p = Math.min(1, Math.max(0, (center - getStart()) / span))
  const idx = Math.min(props.sounds.length - 1, Math.floor(p * props.sounds.length))
  if (idx !== current.value) {
    current.value = idx
    applyGains()
  }
}

function silence() {
  if (blockGain) ramp(blockGain, 0, 1)
}

async function toggle() {
  const c = ensureCtx()
  await c.resume()

  // Если звук ещё не разблокирован глобально — включаем его
  if (!armed.value) {
    armed.value = true
    // Запускаем обе шины согласно скроллу
    refreshAll()
    return
  }

  // Если глобально уже включён — переключаем ТОЛЬКО эту зону
  if (active.value) {
    // Выключаем только себя
    setActive(false)
  } else {
    // Включаем себя как владельца СВОЕЙ шины, не трогая соседнюю
    for (const z of registeredByBus[props.bus]) {
      z.setActive(z === api)
      if (z === api) z.updateProgress()
    }
  }
}

const api = {
  getStart,
  setActive,
  updateProgress,
  silence,
  fallbackToFirst: fallback.value,
  bus: props.bus
}

onMounted(() => {
  unregister = register(api, props.bus)
  if (armed.value) {
    unduck([props.bus], 0.8)
    refreshBus(props.bus)
  }
})

onUnmounted(() => {
  unregister?.()
  layers.forEach((l) => {
    try { l.gain.disconnect() } catch (e) {}
    try { l.source.stop() } catch (e) {}
  })
  layers = []
  if (blockGain) { try { blockGain.disconnect() } catch (e) {} blockGain = null }
})
</script>

<template>
  <div ref="el" class="audio-zone" :class="`is-${props.bus}`">
    <button class="zone-card" :class="{ 'is-on': playing }" @click="toggle">
      <span class="zone-icon">{{ icon }}</span>
      <span class="zone-text">
        <strong>{{ title }}</strong>
        <small>{{ subtitle }}</small>
      </span>
      <div class="zone-visualizer">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
      <span class="zone-state">{{ playing ? '⏸' : '▶' }}</span>
    </button>
  </div>
</template>

<style>
.audio-zone { margin: 14px 0; }
.zone-card {
  display: flex; align-items: center; gap: 12px; width: 100%;
  padding: 10px 14px; border: 1px solid var(--vp-c-divider);
  border-radius: 10px; background: transparent ;
  /* var(--vp-c-bg-soft) */
  cursor: pointer; text-align: left;
}
.audio-zone.is-ambient .zone-card.is-on { border-color: var(--vp-c-brand-1); }
.audio-zone.is-sfx .zone-card.is-on { border-color: var(--vp-c-brand-2); }
.zone-icon { font-size: 1.3em; }
.zone-text { flex: 1; display: flex; flex-direction: column; }
.zone-text small { opacity: 0.7; }
.zone-state { font-size: 1.1em; opacity: 0.8; }
.zone-visualizer {
  display: flex; align-items: flex-end; gap: 3px; height: 18px;
  margin-left: auto; margin-right: 12px;
}
.zone-visualizer span {
  width: 3px; height: 4px; border-radius: 3px;
  background: var(--vp-c-brand-1); transition: height 0.3s ease;
}
.audio-zone.is-sfx .zone-visualizer span { background: #4ade80; }
.zone-card.is-on .zone-visualizer span { animation: eqBounce 1s ease-in-out infinite alternate; }
.zone-card.is-on .zone-visualizer span:nth-child(2) { animation-delay: 0.2s; }
.zone-card.is-on .zone-visualizer span:nth-child(3) { animation-delay: 0.4s; }
.zone-card.is-on .zone-visualizer span:nth-child(4) { animation-delay: 0.1s; }
@keyframes eqBounce { 0% { height: 4px; opacity: 0.7; } 100% { height: 100%; opacity: 1; } }
</style>