<!-- theme/components/TextCue.vue -->
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { ensureCtx, getBus, fetchBuffer, ramp, duck, unduck } from '../../../theme/composables/ambientNew/audioBus.js'

const props = defineProps({
  src:       { type: String, required: true },
  gain:      { type: Number, default: 0.5 },
  fadeIn:    { type: Number, default: 0.5 },  // сек
  fadeOut:   { type: Number, default: 1.2 },  // сек
  duck:      { type: Boolean, default: true },
  duckDepth: { type: Number, default: 0.25 },
  // Настройки визуала
  color:     { type: String, default: 'var(--vp-c-brand-1)' }, // цвет подсветки
  effect:    { type: String, default: 'glow' } // 'glow' (свечение) или 'sweep' (волна)
})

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
      gainNode = null
      source = null
      playing = false
    }

    source.start()
    playing = true
    ramp(gainNode.gain, props.gain, props.fadeIn)
  } catch (e) {
    console.warn('[TextCue]', e)
  }
}

onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      isVisible.value = true
      play()
    } else {
      // Если текст ушел из кадра, можно убрать свечение (по желанию)
      // isVisible.value = false
    }
  }, { threshold: 0.5 }) // срабатывает, когда текст в центре экрана
  observer.observe(el.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  if (source) {
    try { source.onended = null; source.stop() } catch {}
  }
  if (gainNode) { try { gainNode.disconnect() } catch {} }
  if (playing && props.duck) unduck(['ambient', 'music'], 0.3)
})
</script>

<template>
  <span 
    ref="el" 
    class="text-cue" 
    :class="[`is-${effect}`, { 'is-visible': isVisible }]"
    :style="{ '--cue-color': color }"
  >
    <slot></slot>
  </span>
</template>

<style scoped>
/* Базовые стили */
.text-cue {
  position: relative;
  display: inline;
  transition: all 0.5s ease;
}

/* Эффект 1: Мягкое свечение (Glow) */
.text-cue.is-glow {
  border-radius: 4px;
  padding: 0 2px;
  margin: 0 -2px;
}
.text-cue.is-glow.is-visible {
  background-color: color-mix(in srgb, var(--cue-color) 15%, transparent);
  box-shadow: 0 0 12px color-mix(in srgb, var(--cue-color) 30%, transparent);
  /* Если нужно, чтобы текст сам стал цветным: */
  /* color: var(--cue-color); */
}

/* Эффект 2: Волна (Sweep) - текст подсвечивается слева направо */
.text-cue.is-sweep {
  background-image: linear-gradient(90deg, var(--cue-color), var(--cue-color));
  background-size: 0% 3px;
  background-position: 0 100%;
  background-repeat: no-repeat;
  transition: background-size 1.5s ease; /* Скорость прорисовки линии */
}
.text-cue.is-sweep.is-visible {
  background-size: 100% 3px; /* Линия прорисовывается полностью */
  text-shadow: 0 0 8px color-mix(in srgb, var(--cue-color) 40%, transparent);
}

/* Чтобы анимация волны работала красиво, можно сделать обводку/подчеркивание */
.text-cue.is-sweep {
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 4px;
  transition: text-decoration-color 1s ease;
}
.text-cue.is-sweep.is-visible {
  text-decoration-color: var(--cue-color);
}
</style>