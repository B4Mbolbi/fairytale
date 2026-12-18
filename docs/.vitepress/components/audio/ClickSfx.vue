<!-- theme/components/ClickSfx.vue -->
<script>
// ============================================================
//  ClickSfx — ручной звуковой блок: играет только по клику,
//  все звуки одновременно (авторский микс). Вне авто-цепочек.
//  По умолчанию играет один раз; loop — вечный луп.
//  Затихает, уходя из виду.

// <ClickSfx title="Сковородка" :sounds="[{ src: '/sizzle.mp3', title: 'Шкворчание' }]" />
// <ClickSfx title="Дождь" loop :sounds="[{ src: '/rain.mp3', title: 'Дождь' }]" />


// ============================================================
import * as bus from './audioBus.js'

const registered = new Set()

if (typeof window !== 'undefined') {
  window.addEventListener('scroll', () => {
    for (const c of registered) c.tick?.()
  }, { passive: true })
}

function register(api) {
  registered.add(api)
  return () => registered.delete(api)
}

export default { name: 'ClickSfx' }
</script>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { ensureCtx, getBus, ramp, fetchBuffer } from './audioBus.js'

const props = defineProps({
  bus:    { type: String, default: 'sfx' },
  sounds: { type: Array, required: true },
  title:  { type: String, default: 'Звук' },
  icon:   { type: String, default: '🔊' },
  volume: { type: Number, default: 0.3 },
  fade:   { type: Number, default: 1.5 },
  loop:   { type: Boolean, default: false }
})

const el = ref(null)
const playing = ref(false)
const loading = ref(false)
const failed = ref(false)

let layers = []
let blockGain = null
let prepared = false
let preparing = false
let lastBuffers = []
let unregister = null
let endedCount = 0

const subtitle = computed(() => {
  if (failed.value) return 'файл звука не найден'
  if (loading.value) return 'загружаю звук…'
  return playing.value
    ? props.sounds.map((s) => s.title).join(' · ')
    : 'играет только по клику · включить ▶'
})

function gainOf(i) {
  return props.sounds[i]?.gain ?? props.volume
}

function buildSources() {
  layers.forEach((l) => {
    try { l.source.stop() } catch (e) {}
    try { l.gain.disconnect() } catch (e) {}
  })
  layers = []
  endedCount = 0
  const c = ensureCtx()
  lastBuffers.forEach((buffer) => {
    const gain = c.createGain()
    gain.gain.value = 0
    gain.connect(blockGain)
    const source = c.createBufferSource()
    source.buffer = buffer
    source.loop = props.loop
    if (!props.loop) source.onended = onEnded
    source.connect(gain)
    source.start()
    layers.push({ gain, source })
  })
}

function onEnded() {
  endedCount++
  if (endedCount >= layers.length) stop(props.fade)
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
    prepared = true
  } catch (e) {
    failed.value = true
    console.warn('[ClickSfx]', e)
  } finally {
    loading.value = false
    preparing = false
  }
}

function applyMix() {
  if (!prepared) return
  layers.forEach((l, i) => ramp(l.gain, gainOf(i), props.fade))
  ramp(blockGain, 1, 1)
}

function stop(fadeSec = 1.5) {
  if (!playing.value) return
  playing.value = false
  if (blockGain) ramp(blockGain, 0, fadeSec)
}

function tick() {
  if (!playing.value || !el.value) return
  const r = el.value.getBoundingClientRect()
  if (r.bottom < -60 || r.top > window.innerHeight + 60) stop(1.5)
}

async function toggle() {
  if (playing.value) { stop(1); return }
  const c = ensureCtx()
  await c.resume()
  await prepare()
  if (!prepared || failed.value) return
  buildSources()
  playing.value = true
  applyMix()
}

onMounted(() => { unregister = register({ tick }) })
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
  <div ref="el" class="click-sfx">
    <button class="click-card" :class="{ 'is-on': playing }" @click="toggle">
      <span class="click-icon">{{ icon }}</span>
      <span class="click-text">
        <strong>{{ title }}</strong>
        <small>{{ subtitle }}</small>
      </span>
      <span class="click-state">{{ playing ? '⏸' : '▶' }}</span>
    </button>
  </div>
</template>

<style>
.click-sfx { margin: 12px 0; }
.click-card {
  display: flex; align-items: center; gap: 12px; width: 100%;
  padding: 8px 14px; border: 1px dashed var(--vp-c-divider);
  border-radius: 10px; background: var(--vp-c-bg-soft);
  cursor: pointer; text-align: left;
}
.click-card.is-on { border-color: var(--vp-c-brand-1); border-style: solid; }
.click-icon { font-size: 1.3em; }
.click-text { flex: 1; display: flex; flex-direction: column; }
.click-text small { opacity: 0.7; }
.click-state { font-size: 1.1em; opacity: 0.8; }
</style>