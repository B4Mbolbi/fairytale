<template>
  <div class="track-info-box">
    <div class="track-icon">🎵</div>
    <div class="track-text">
      <span class="track-label">Саундтрек главы</span>
      <strong class="track-title">{{ currentTitle }}</strong>
    </div>
    <div class="track-visualizer" v-if="isPlaying">
      <span></span><span></span><span></span><span></span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isPlaying = ref(false)
const currentTitle = ref('Тишина')

// Слушаем события от MusicBlock
const handleTrackChange = (event) => {
  currentTitle.value = event.detail.title || 'Фоновая музыка'
  isPlaying.value = true
}

const handlePause = () => {
  isPlaying.value = false
}

onMounted(() => {
  window.addEventListener('music-track-changed', handleTrackChange)
  window.addEventListener('music-paused', handlePause)
})

onUnmounted(() => {
  window.removeEventListener('music-track-changed', handleTrackChange)
  window.removeEventListener('music-paused', handlePause)
})
</script>

<style scoped>
.track-info-box {
  display: flex;
  align-items: center;
  gap: 16px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 12px 16px;
  margin-bottom: 24px;
}
.track-icon { font-size: 24px; }
.track-text { display: flex; flex-direction: column; }
.track-label { font-size: 0.75rem; color: var(--vp-c-text-2); text-transform: uppercase; }
.track-title { font-size: 1rem; color: var(--vp-c-text-1); }
.track-visualizer { display: flex; gap: 3px; align-items: flex-end; height: 20px; margin-left: auto; }
.track-visualizer span { width: 4px; background: var(--vp-c-brand-1); border-radius: 2px; animation: bounce 1s infinite alternate; }
.track-visualizer span:nth-child(1) { height: 10px; animation-delay: 0s; }
.track-visualizer span:nth-child(2) { height: 18px; animation-delay: 0.2s; }
.track-visualizer span:nth-child(3) { height: 14px; animation-delay: 0.4s; }
.track-visualizer span:nth-child(4) { height: 8px; animation-delay: 0.6s; }
@keyframes bounce { from { transform: scaleY(0.5); } to { transform: scaleY(1); } }
</style>