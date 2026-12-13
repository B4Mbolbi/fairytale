<script>
// ============================================================
//  SfxBlock — звуки переднего плана: сковородка, дождь, чайник.
//  Играет ПОВЕРХ фоновой атмосферы (AmbientBlock) на своей шине
//  'sfx', поэтому планы не глушат друг друга.
//
//  Поведение:
//  - по умолчанию: часть переднего плана главы. В отличие от
//    AmbientBlock (фон играет с самого верха), передний план
//    МОЛЧИТ, пока читатель не долистал до его сцены.
//  - manual: играет только по клику, вне цепочки зон.
//  - loop по умолчанию включён. Разовый звук — :loop="false".
// ============================================================
import * as bus from '../../../theme/composables/ambientNew/audioBus.js'

const registered = new Set()   // только SfxBlock текущей страницы — своя цепочка

function sortedBlocks() {
  return [...registered].filter((b) => !b.isManual).sort((a, b) => a.getStart() - b.getStart())
}

// Владелец переднего плана: последний блок, чей старт выше центра экрана.
// БЕЗ фолбэка на первый блок: пока до первой сцены не долистали — тишина.
function currentOwner() {
  const blocks = sortedBlocks()
  if (!blocks.length) return null
  const center = window.scrollY + window.innerHeight / 2
  let target = null
  for (const b of blocks) if (center >= b.getStart()) target = b
  // Последний блок получает звук, как только его карточка видна:
  // до конца страницы центр экрана может физически не дотянуться
  const last = blocks[blocks.length - 1]
  if (target !== last && last.getStart() - window.scrollY < window.innerHeight) {
    target = last
  }
  return target
}

function refresh() {
  const owner = currentOwner()
  for (const b of registered) {
    b.setActive(b === owner)
    if (b === owner) b.updateProgress()
    if (owner && b !== owner) b.yieldIfPlaying()
  }
}

// Скролл слушаем только в браузере: при сборке VitePress пререндерит
// страницы в Node, где window не существует
if (typeof window !== 'undefined') {
  window.addEventListener('scroll', () => {
    if (bus.armed.value) refresh()
    for (const b of registered) b.tickManual?.()
  }, { passive: true })
}

function register(api) {
  registered.add(api)
  return () => registered.delete(api)
}

export default { name: 'SfxBlock' }
</script>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import {
  armed, ensureCtx, getBus, ramp, fetchBuffer,
  state, unduck
} from '../../../theme/composables/ambientNew/audioBus.js'

const props = defineProps({
  // Звуки сцены: [{ src, title, gain }] — gain опционален (0..1)
  sounds: { type: Array, required: true },
  title:  { type: String, default: 'Звук сцены' },
  icon:   { type: String, default: '🔊' },
  volume: { type: Number, default: 0.25 },
  fade:   { type: Number, default: 2 },
  // Ручной режим: вне цепочки, звучит только по клику
  manual: { type: Boolean, default: false },
  // По умолчанию звук сцены крутится лупом
  loop:   { type: Boolean, default: true }
})

const el = ref(null)
const active = ref(false)
const manualPlaying = ref(false)
const loading = ref(false)
const failed = ref(false)
const current = ref(0)

let layers = []          // [{ gain, source }]
let blockGain = null
let preparing = false
let prepared = false
let unregister = null
let endedCount = 0
let lastBuffers = []     // декодированные буферы текущего набора звуков

const playing = computed(() =>
  props.manual ? manualPlaying.value : armed.value && active.value
)

const subtitle = computed(() => {
  if (failed.value) return 'файл звука не найден'
  if (loading.value) return 'загружаю звук…'
  if (props.manual) {
    return manualPlaying.value
      ? props.sounds.map((s) => s.title).join(' · ')
      : 'звук сцены · включить ▶'
  }
  if (armed.value && active.value) return props.sounds[current.value]?.title
  if (armed.value) return 'звук включён — эта сцена впереди'
  return 'звук сцены · нажми, чтобы включить'
})

function gainOf(i) {
  return props.sounds[i]?.gain ?? props.volume
}

function getStart() {
  return el.value.getBoundingClientRect().top + window.scrollY
}

// Создаём источники. Авто-блоки — всегда луп; ручные — по пропу loop
function buildSources() {
  layers.forEach((l) => {
    try { l.source.stop() } catch (e) {}
    try { l.gain.disconnect() } catch (e) {}
  })
  layers = []
  endedCount = 0
  const c = ensureCtx()
  const looping = props.manual ? props.loop : true
  lastBuffers.forEach((buffer) => {
    const gain = c.createGain()
    gain.gain.value = 0
    gain.connect(blockGain)
    const source = c.createBufferSource()
    source.buffer = buffer
    source.loop = looping
    if (!looping) source.onended = onLayerEnded
    source.connect(gain)
    source.start()
    layers.push({ gain, source })
  })
}

// Все треки блока доиграли (ручной режим без лупа)
function onLayerEnded() {
  endedCount++
  if (endedCount >= layers.length) stopManual(props.fade)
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
    blockGain.connect(getBus('sfx'))   // своя шина поверх фоновой
    // прогреваем кэш и запоминаем буферы для buildSources
    lastBuffers = []
    for (const spec of props.sounds) lastBuffers.push(await fetchBuffer(spec.src))
    buildSources()          // <-- добавить эту строку
    prepared = true
  } catch (e) {
    failed.value = true
    console.warn('[SfxBlock]', e)
  } finally {
    loading.value = false
    preparing = false
  }
}

// Авто-режим: включить слой current, остальные плавно заглушить
function applyGains() {
  if (!prepared) return
  layers.forEach((l, i) => ramp(l.gain, i === current.value ? gainOf(i) : 0, props.fade))
  ramp(blockGain, 1, 1)
}

// Ручной режим: все звуки блока играют одновременно (авторский микс)
function applyManualMix() {
  if (!prepared) return
  layers.forEach((l, i) => ramp(l.gain, gainOf(i), props.fade))
  ramp(blockGain, 1, 1)
}

function stopManual(fadeSec = 1.5) {
  if (!props.manual || !manualPlaying.value) return
  manualPlaying.value = false
  if (blockGain) ramp(blockGain, 0, fadeSec)
}

function setActive(v) {
  if (props.manual) return
  if (v === active.value) return
  active.value = v
  if (v) prepare().then(applyGains)
  else if (blockGain) ramp(blockGain, 0, props.fade)
}

function updateProgress() {
  if (!prepared || props.manual) return
  const blocks = sortedBlocks()
  const i = blocks.indexOf(api)
  const spanEnd = i >= 0 && blocks[i + 1]
    ? blocks[i + 1].getStart()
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

function yieldIfPlaying() {
  if (!props.manual) return
  stopManual(2)
}

// Ручной блок затихает, когда ушёл из виду при прокрутке
function tickManual() {
  if (!props.manual || !manualPlaying.value || !el.value) return
  const r = el.value.getBoundingClientRect()
  const outOfView = r.bottom < -60 || r.top > window.innerHeight + 60
  if (outOfView) stopManual(1.5)
}

function silence() {
  if (blockGain) ramp(blockGain, 0, 1)
  if (props.manual) manualPlaying.value = false
}

// Клик по карточке
async function toggle() {
  if (props.manual) return toggleManual()

  if (armed.value) {
    armed.value = false
    for (const b of registered) b.silence()
  } else {
    const c = ensureCtx()
    await c.resume()
    armed.value = true
    refresh()
  }
}

async function toggleManual() {
  if (manualPlaying.value) {
    stopManual(1)
    return
  }
  const c = ensureCtx()
  await c.resume()
  current.value = 0
  await prepare()
  if (!prepared || failed.value) return
  // После одного проигрыша старые источники закончились — нужны свежие
  buildSources()
  manualPlaying.value = true
  applyManualMix()
}

const api = {
  getStart,
  setActive,
  updateProgress,
  yieldIfPlaying,
  tickManual,
  silence,
  isManual: !!props.manual
}

onMounted(() => {
  unregister = register(api)
  if (armed.value) {
    unduck(['sfx'], 0.8)
    refresh()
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
  <div ref="el" class="sfx-block">
    <button
      class="sfx-card"
      :class="{ 'is-on': playing, 'is-manual': manual }"
      @click="toggle"
    >
      <span class="sfx-icon">{{ icon }}</span>
      <span class="sfx-text">
        <strong>{{ title }}</strong>
        <small>{{ subtitle }}</small>
      </span>

      <div class="sfx-visualizer">
        <span></span><span></span><span></span><span></span><span></span>
      </div>

      <span class="sfx-state">{{ playing ? '⏸' : '▶' }}</span>
    </button>
  </div>
</template>

<style>
.sfx-block { margin: 12px 0; }
.sfx-card {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 8px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  cursor: pointer;
  text-align: left;
}
/* Передний план: мягче акцент, отличимо от фонового блока */
.sfx-card.is-on { border-color: var(--vp-c-brand-2); }
.sfx-card.is-manual { border-style: dashed; }
.sfx-icon { font-size: 1.3em; }
.sfx-text { flex: 1; display: flex; flex-direction: column; }
.sfx-text small { opacity: 0.7; }
.sfx-state { font-size: 1.1em; opacity: 0.8; }

/* Визуализация для SFX (Звуки терминала) */
.sfx-visualizer {
  display: flex;
  gap: 2px;
  align-items: center;
  margin-left: auto;
  margin-right: 12px;
  height: 16px;
}

.sfx-visualizer span {
  width: 2px;
  height: 4px;
  background: #4ade80; /* Зеленый неон для терминала */
  border-radius: 1px;
}

.ambient-card.is-on .sfx-visualizer span {
  animation: sfxBounce 0.8s infinite alternate;
}

.ambient-card.is-on .sfx-visualizer span:nth-child(1) { animation-delay: 0s; }
.ambient-card.is-on .sfx-visualizer span:nth-child(2) { animation-delay: 0.1s; }
.ambient-card.is-on .sfx-visualizer span:nth-child(3) { animation-delay: 0.2s; }
.ambient-card.is-on .sfx-visualizer span:nth-child(4) { animation-delay: 0.3s; }
.ambient-card.is-on .sfx-visualizer span:nth-child(5) { animation-delay: 0.4s; }

@keyframes sfxBounce {
  0% { transform: scaleY(0.5); opacity: 0.6; }
  100% { transform: scaleY(1.5); opacity: 1; }
}


</style>