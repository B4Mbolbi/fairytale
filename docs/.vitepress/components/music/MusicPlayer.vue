<template>
  <div class="music-player">
    <button @click="toggleMute" :class="{ 'is-muted': isMuted }">
      {{ isMuted ? '🔇' : '🎵' }}
    </button>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'

const isMuted = ref(true) // По умолчанию выключено

const toggleMute = () => {
  if (!window.globalAudioContext) {
    window.globalAudioContext = new (window.AudioContext || window.webkitAudioContext)()
  }
  
  const ctx = window.globalAudioContext
  if (ctx.state === 'suspended') ctx.resume()

  isMuted.value = !isMuted.value
  window.isMusicMuted = isMuted.value

  if (isMuted.value) {
    // ВЫКЛЮЧАЕМ
    if (window.currentGainNode) {
      window.currentGainNode.gain.setTargetAtTime(0, ctx.currentTime, 0.1)
      setTimeout(() => {
        if (window.currentSourceNode) {
          try { window.currentSourceNode.stop() } catch(e) {}
        }
        window.currentPlayingTrack = null
      }, 200)
    }
  } else {
    // ВКЛЮЧАЕМ
    // Отправляем сигнал блокам, чтобы они заиграли (если они на экране)
    window.dispatchEvent(new Event('force-play-music'))
  }
}

onMounted(() => {
  // Принудительно ставим статус "выключено" при загрузке
  window.isMusicMuted = true
})
</script>
<style scoped>
.music-player {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 100;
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