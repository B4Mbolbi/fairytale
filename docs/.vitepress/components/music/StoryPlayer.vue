<template>
  <div class="story-player">
    <div class="player-info">
      <div class="player-cover">🎵</div>
      <div class="player-text">
        <span class="player-label">Саундтрек сцены</span>
        <strong class="player-title">{{ title }}</strong>
        <span class="player-artist">{{ artist }}</span>
      </div>
    </div>
    
    <div class="player-controls">
      <button @click="togglePlay" :class="{ 'is-playing': isPlaying }">
        {{ isPlaying ? '⏸' : '▶' }}
      </button>
      <div class="player-progress">
        <div class="progress-bar" :style="{ width: progress + '%' }"></div>
      </div>
      <span class="player-time">{{ formattedTime }}</span>
    </div>

    <!-- Скрытый аудио-плеер, управляемый через Vue -->
    <audio 
      ref="audioPlayer" 
      :src="src" 
      @timeupdate="updateProgress"
      @ended="isPlaying = false"
      @loadedmetadata="updateDuration"
      preload="metadata"
    ></audio>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  artist: { type: String, required: true },
  src: { type: String, required: true }
})

const audioPlayer = ref(null)
const isPlaying = ref(false)
const progress = ref(0)
const duration = ref(0)

const togglePlay = () => {
  const audio = audioPlayer.value
  if (!audio) return

  if (isPlaying.value) {
    audio.pause()
    isPlaying.value = false
  } else {
    // Пытаемся воспроизвести. Браузеры разрешают это делать только по клику пользователя.
    const playPromise = audio.play()
    
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          isPlaying.value = true
        })
        .catch(error => {
          console.error("Ошибка воспроизведения:", error)
          // Если браузер заблокировал, выводим подсказку
          alert("Пожалуйста, нажмите на кнопку Play еще раз, чтобы разрешить воспроизведение.")
        })
    } else {
      isPlaying.value = true
    }
  }
}

const updateProgress = () => {
  if (audioPlayer.value && duration.value > 0) {
    progress.value = (audioPlayer.value.currentTime / duration.value) * 100
  }
}

const updateDuration = () => {
  if (audioPlayer.value) {
    duration.value = audioPlayer.value.duration
  }
}

const formattedTime = computed(() => {
  if (!audioPlayer.value || isNaN(audioPlayer.value.currentTime)) return '0:00'
  const current = Math.floor(audioPlayer.value.currentTime)
  const mins = Math.floor(current / 60)
  const secs = current % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
})
</script>

<style scoped>
.story-player {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 16px;
  margin: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}

.player-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.player-cover {
  width: 48px;
  height: 48px;
  background: var(--vp-c-brand-1);
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 24px;
}

.player-text {
  display: flex;
  flex-direction: column;
}

.player-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  color: var(--vp-c-text-2);
  letter-spacing: 0.5px;
}

.player-title {
  color: var(--vp-c-text-1);
  font-size: 1.1rem;
}

.player-artist {
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
}

.player-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.player-controls button {
  background: var(--vp-c-brand-1);
  color: white;
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: transform 0.2s;
  font-size: 14px;
}

.player-controls button:hover {
  transform: scale(1.1);
}

.player-progress {
  flex-grow: 1;
  height: 6px;
  background: var(--vp-c-divider);
  border-radius: 3px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: var(--vp-c-brand-1);
  width: 0%;
  transition: width 0.1s linear;
}

.player-time {
  font-family: var(--vp-font-family-mono);
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}
</style>