<!-- theme/components/MusicCue.vue -->
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { ensureCtx, getBus, fetchBuffer, ramp, duck, unduck } from '../../../theme/composables/ambientNew/audioBus.js'

const props = defineProps({
  src:       { type: String, required: true },
  gain:      { type: Number, default: 0.5 },
  fadeIn:    { type: Number, default: 0.3 },   // сек
  fadeOut:   { type: Number, default: 1.2 },   // сек
  duck:      { type: Boolean, default: true },
  duckDepth: { type: Number, default: 0.25 }
})

const el = ref(null)
const fired = ref(false)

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
      gainNode = null
      source = null
      playing = false
    }

    source.start()
    playing = true
    ramp(gainNode.gain, props.gain, props.fadeIn)
  } catch (e) {
    console.warn('[MusicCue]', e)
  }
}

onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) play()
  }, { threshold: 0.3 })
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
  <span ref="el" class="music-cue" aria-hidden="true"></span>
</template>

<style scoped>
.music-cue { display: inline; width: 0; height: 0; }
</style>