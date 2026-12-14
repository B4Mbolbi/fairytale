<script>
// ============================================================
//  AmbientBlock — фоновая атмосфера главы (шина 'ambient').
//  С механизмом сюжетной музыки не связан; поверх него играет
//  передний план (SfxBlock на шине 'sfx') — они не глушат друг друга.
//
//  Два режима одного компонента:
//  1) Авто (по умолчанию): блок — часть атмосферы главы.
//     Звучит сам, когда читатель доскроллил, и передаёт звук
//     следующему блоку на стыке сцен.
//  2) manual: блок вне авто-цепочки. Играет только по клику,
//     все свои звуки одновременно (авторский микс). По умолчанию
//     играет ОДИН раз и затихает сам; нужен вечный луп — проп `loop`.
//     Уступает дорогу авто-зонам и затихает, уходя из виду.
//
//  Использование:
//  <AmbientBlock title="Атмосфера главы" :sounds="[{ src: '...', title: 'Пурга' }]" />
//  <AmbientBlock title="Сковородка" manual :sounds="[{ src: '...', title: 'Шкворчание' }]" />
// ============================================================
import * as bus from '../../../theme/composables/ambientNew/audioBus.js'

const registered = new Set()    // все AmbientBlock текущей страницы

// В цепочке авто-зон участвуют только блоки без manual
function sortedBlocks() {
  return [...registered].filter((b) => !b.isManual).sort((a, b) => a.getStart() - b.getStart())
}

// Кто владеет звуком сейчас: последний блок, чей старт выше центра экрана.
// Если читатель ещё не долистал до первого блока — звучит первый блок.
function currentOwner() {
  const blocks = sortedBlocks()
  if (!blocks.length) return null
  const center = window.scrollY + window.innerHeight / 2
  let target = blocks[0]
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

export default { name: 'AmbientBlock' }
</script>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import {
  armed, ensureCtx, getBus, ramp, fetchBuffer,
  state, unduck
} from '../../../theme/composables/ambientNew/audioBus.js'

const props = defineProps({
  // Звуки зоны: [{ src, title, gain }] — gain опционален (0..1)
  sounds: { type: Array, required: true },
  title:  { type: String, default: 'Атмосфера' },
  icon:   { type: String, default: '🎧' },
  volume: { type: Number, default: 0.3 },  // громкость по умолчанию
  fade:   { type: Number, default: 2.5 },  // длительность кроссфейда, сек
  // Ручной режим: вне авто-цепочки, звучит только по клику
  manual: { type: Boolean, default: false },
  // Только для manual: зациклить звук. По умолчанию — один проигрыш
  loop:   { type: Boolean, default: false }
})

const el = ref(null)
const active = ref(false)        // авто-режим: эта зона сейчас звучит
const manualPlaying = ref(false) // ручной режим: играет по клику
const loading = ref(false)
const failed = ref(false)
const current = ref(0)           // индекс звучащего слоя (авто-режим)

let layers = []                  // [{ gain, source }]
let blockGain = null
let preparing = false
let prepared = false
let unregister = null
let endedCount = 0
let lastBuffers = []             // декодированные буферы текущего набора звуков

const playing = computed(() =>
  props.manual ? manualPlaying.value : armed.value && active.value
)

const subtitle = computed(() => {
  if (failed.value) return 'файл звука не найден'
  if (loading.value) return 'загружаю звук…'
  if (props.manual) {
    return manualPlaying.value
      ? props.sounds.map((s) => s.title).join(' · ')
      : 'играет только по клику · включить ▶'
  }
  if (armed.value && active.value) return props.sounds[current.value]?.title
  if (armed.value) return 'звук включён — эта зона впереди'
  return 'атмосфера · нажми, чтобы включить'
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
    blockGain.connect(getBus('ambient'))   // фоновая шина
    // прогреваем кэш и запоминаем буферы для buildSources
    lastBuffers = []
    for (const spec of props.sounds) lastBuffers.push(await fetchBuffer(spec.src))
    buildSources()          // <-- добавить эту строку
    prepared = true
  } catch (e) {
    failed.value = true
    console.warn('[AmbientBlock]', e)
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

// Блоку сообщили: теперь ты владеешь звуком (или перестал)
function setActive(v) {
  if (props.manual) return
  if (v === active.value) return
  active.value = v

  if (v) {
    // Если блок стал активным — включаем звук
    prepare().then(applyGains)
  } else {
    // Если блок ПОТЕРЯЛ активность — принудительно глушим ВСЁ
    if (blockGain) ramp(blockGain, 0, props.fade)
    
    // Также глушим сами слои (на случай, если они остались в памяти)
    layers.forEach((l) => {
      ramp(l.gain, 0, props.fade)
    })
  }
}
// Позиция читателя внутри зоны: по мере прокрутки кроссфейдим
// от первого звука блока к последнему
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

// Ручной блок уступает дорогу авто-зоне, когда читатель до неё доскроллил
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
    unduck(['ambient'], 0.8)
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
  <div ref="el" class="ambient-block">
    <button
      class="ambient-card"
      :class="{ 'is-on': playing, 'is-manual': manual }"
      @click="toggle"
    >
      <span class="ambient-icon">{{ icon }}</span>
      <span class="ambient-text">
        <strong>{{ title }}</strong>
        <small>{{ subtitle }}</small>
      </span>

      <!-- ВОТ ЭТА ЧАСТЬ: Эквалайзер -->
      <div class="eq-visualizer">
        <span></span><span></span><span></span><span></span>
      </div>

      <span class="ambient-state">{{ playing ? '⏸' : '▶' }}</span>
    </button>
  </div>
</template>

<style>
.ambient-block { margin: 16px 0; }
.ambient-card {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 10px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  cursor: pointer;
  text-align: left;
}
.ambient-card.is-on { border-color: var(--vp-c-brand-1); }
/* Ручной блок виден сразу: пунктирная рамка = «играет только по клику» */
.ambient-card.is-manual { border-style: dashed; }
.ambient-icon { font-size: 1.4em; }
.ambient-text { flex: 1; display: flex; flex-direction: column; }
.ambient-text small { opacity: 0.7; }
.ambient-state { font-size: 1.1em; opacity: 0.8; }

/* ============================================
   ВИЗУАЛИЗАЦИЯ ЗВУКА (Эквалайзер Spotify)
   ============================================ */

/* Контейнер для эквалайзера */
.eq-visualizer {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 20px;
  margin-left: auto; /* Прижимаем вправо */
  margin-right: 12px;
}

/* Полоски эквалайзера */
.eq-visualizer span {
  width: 3px;
  background: var(--vp-c-brand-1);
  border-radius: 3px;
  box-shadow: 0 0 6px var(--vp-c-brand-soft);
  /* Анимация по умолчанию (пауза) */
  height: 4px; 
  transition: height 0.3s ease;
}

/* Когда музыка играет (класс is-on на карточке) */
.ambient-card.is-on .eq-visualizer span {
  animation: eqBounce 1.2s ease-in-out infinite alternate;
}

/* Задержки для каждой полоски, чтобы они прыгали вразнобой */
.ambient-card.is-on .eq-visualizer span:nth-child(1) { animation-delay: 0.1s; }
.ambient-card.is-on .eq-visualizer span:nth-child(2) { animation-delay: 0.4s; }
.ambient-card.is-on .eq-visualizer span:nth-child(3) { animation-delay: 0.2s; }
.ambient-card.is-on .eq-visualizer span:nth-child(4) { animation-delay: 0.5s; }

/* Анимация прыгающих полосок */
@keyframes eqBounce {
  0% { height: 4px; opacity: 0.7; }
  100% { height: 100%; opacity: 1; }
}

/* Модификация для ручного блока (пунктирная рамка) */
.ambient-card.is-manual {
  border-style: dashed;
  background: linear-gradient(135deg, var(--vp-c-bg-soft), transparent);
}

.ambient-card.is-manual:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 4px 12px rgba(0, 229, 255, 0.1);
}


</style>