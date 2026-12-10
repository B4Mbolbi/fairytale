<template>
  <div class="music-player">
    <div class="volume-panel" v-if="!isMuted">
      <input 
        type="range" 
        min="0" 
        max="1" 
        step="0.01" 
        v-model="volume" 
        @input="changeVolume"
        class="volume-slider"
      />
    </div>
    
    <button @click="toggleMute" :class="{ 'is-muted': isMuted }">
      {{ isMuted ? '🔇' : '🎵' }}
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const isMuted = ref(true)
const volume = ref(0.4) // Базовая громкость

const toggleMute = () => {
  if (!window.globalAudioContext) {
    window.globalAudioContext = new (window.AudioContext || window.webkitAudioContext)()
  }
  
  const ctx = window.globalAudioContext
  if (ctx.state === 'suspended') ctx.resume()

  isMuted.value = !isMuted.value
  window.isMusicMuted = isMuted.value

  if (isMuted.value) {
    // Выключаем
    if (window.currentGainNode) {
      window.currentGainNode.gain.setTargetAtTime(0, ctx.currentTime, 0.1)
    }
  } else {
    // Включаем
    if (window.currentGainNode) {
      window.currentGainNode.gain.setTargetAtTime(volume.value, ctx.currentTime, 0.5)
    } else {
      // Если музыка ещё не загружена, отправляем сигнал блокам
      window.dispatchEvent(new Event('force-play-music'))
    }
  }
}

const changeVolume = () => {
  window.globalVolume = volume.value; // Сохраняем глобально
  if (window.currentGainNode && window.globalAudioContext && !isMuted.value) {
    window.currentGainNode.gain.setTargetAtTime(volume.value, window.globalAudioContext.currentTime, 0.1)
  }
}

onMounted(() => {
  window.isMusicMuted = true
})
</script>

<style scoped>
.music-player {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 12px;
}

.volume-panel {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 20px;
  padding: 8px 16px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  display: flex;
  align-items: center;
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from { opacity: 0; transform: translateX(10px); }
  to { opacity: 1; transform: translateX(0); }
}

.volume-slider {
  width: 100px;
  cursor: pointer;
  accent-color: var(--vp-c-brand-1);
}

.music-player button {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--vp-c-bg-soft);
  border: 2px solid var(--vp-c-divider);
  font-size: 20px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.music-player button:hover {
  transform: scale(1.1);
  border-color: var(--vp-c-brand-1);
}

.music-player button.is-muted {
  opacity: 0.6;
  border-color: var(--vp-c-divider);
}
</style>