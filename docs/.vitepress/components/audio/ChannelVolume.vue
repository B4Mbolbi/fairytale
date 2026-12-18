<!-- theme/components/ChannelVolume.vue -->
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { setChannelGain } from './audioBus.js'

const props = defineProps({
  channel:   { type: String, default: 'ambient' },
  gain:      { type: Number, required: true },
  fade:      { type: Number, default: 1.5 },
  once:      { type: Boolean, default: true },
  threshold: { type: Number, default: 0.5 }
})

const el = ref(null)
const fired = ref(false)
let observer = null

onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    if (props.once && fired.value) return
    fired.value = true
    setChannelGain(props.channel, props.gain, props.fade)
    if (props.once) { observer.disconnect(); observer = null }
  }, { threshold: props.threshold })
  observer.observe(el.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <span ref="el" class="channel-volume" aria-hidden="true"></span>
</template>

<style scoped>
.channel-volume { display: inline; width: 0; height: 0; }
</style>