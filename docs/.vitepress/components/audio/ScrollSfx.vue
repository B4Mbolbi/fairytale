<!-- theme/components/ScrollSfx.vue -->
<script>
// ============================================================
//  ScrollSfx — одноразовый SFX, срабатывает при долистывании
//  до элемента. Опционально: ducking фона + визуальная подсветка
//  текста через слот (effect="glow" | "sweep").
//
//  Без слота — невидимая точка-триггер (как старый MusicCue).
//  Со слотом — оборачивает текст и подсвечивает (как TextCue).

//<!-- Невидимый триггер (бывший MusicCue) -->
//<ScrollSfx src="/music/stomp.mp3" />

//<!-- С подсветкой текста (бывший TextCue) -->
//<ScrollSfx src="/music/magic.mp3" effect="glow">
//  Магия возникла из ниоткуда
//</ScrollSfx>

//<ScrollSfx src="/music/danger.mp3" effect="sweep" color="#ff4444">
//  Опасность приближается
//</ScrollSfx>


// ============================================================
</script>

<script setup>
import { ref, onMounted, onBeforeUnmount, useSlots } from 'vue'
import { ensureCtx, getBus, fetchBuffer, ramp, duck, unduck } from './audioBus.js'

const props = defineProps({
  src:       { type: String, required: true },
  gain:      { type: Number, default: 0.5 },
  fadeIn:    { type: Number, default: 0.3 },
  fadeOut:   { type: Number, default: 1.2 },
  duck:      { type: Boolean, default: true },
  duckDepth: { type: Number, default: 0.25 },
  color:     { type: String, default: 'var(--vp-c-brand-1)' },
  effect:    { type: String, default: 'glow' }, // 'glow' | 'sweep' | 'none'
  threshold: { type: Number, default: 0.3 }
})

const slots = useSlots()
const hasSlot = !!slots.default

const el = ref(null)
const fired = ref(false)
const isVisible = ref(false)

let observer = null
let source = null
let gainNode = null
let playing = false

async function play() {
  if (fired.value) return
  fired.value = true
  observer?.disconnect(); observer = null
  try {
    const c = ensureCtx()
    const buffer = await fetchBuffer(props.src)
    gainNode = c.createGain()
    gainNode.gain.value = 0
    gainNode.connect(getBus('sfx'))
    source = c.createBufferSource()
    source.buffer = buffer
    source.loop = false
    source.connect(gainNode)
    if (props.duck) duck(['ambient', 'music'], props.duckDepth, props.fadeIn)
    source.onended = () => {
      if (props.duck) unduck(['ambient', 'music'], props.fadeOut)
      try { gainNode.disconnect() } catch {}
      gainNode = null; source = null; playing = false
    }
    source.start()
    playing = true
    ramp(gainNode.gain, props.gain, props.fadeIn)
  } catch (e) {
    console.warn('[ScrollSfx]', e)
  }
}

onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      isVisible.value = true
      play()
    }
  }, { threshold: props.threshold })
  observer.observe(el.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  if (source) { try { source.onended = null; source.stop() } catch {} }
  if (gainNode) { try { gainNode.disconnect() } catch {} }
  if (playing && props.duck) unduck(['ambient', 'music'], 0.3)
})
</script>

<template>
  <!-- Триггер без слота -->
  <span
    v-if="!hasSlot"
    ref="el"
    class="scroll-sfx"
    aria-hidden="true"
  ></span>

  <!-- Триггер с текстом и подсветкой -->
  <span
    v-else
    ref="el"
    class="scroll-sfx-text"
    :class="[`is-${effect}`, { 'is-visible': isVisible }]"
    :style="{ '--cue-color': color }"
  >
    <slot></slot>
  </span>
</template>

<style scoped>
.scroll-sfx { display: inline; width: 0; height: 0; }

.scroll-sfx-text { position: relative; display: inline; transition: all 0.5s ease; }
.scroll-sfx-text.is-glow { border-radius: 4px; padding: 0 2px; margin: 0 -2px; }
.scroll-sfx-text.is-glow.is-visible {
  background-color: color-mix(in srgb, var(--cue-color) 15%, transparent);
  box-shadow: 0 0 12px color-mix(in srgb, var(--cue-color) 30%, transparent);
}
.scroll-sfx-text.is-sweep {
  background-image: linear-gradient(90deg, var(--cue-color), var(--cue-color));
  background-size: 0% 3px;
  background-position: 0 100%;
  background-repeat: no-repeat;
  transition: background-size 1.5s ease;
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 4px;
}
.scroll-sfx-text.is-sweep.is-visible {
  background-size: 100% 3px;
  text-decoration-color: var(--cue-color);
  text-shadow: 0 0 8px color-mix(in srgb, var(--cue-color) 40%, transparent);
}
</style>