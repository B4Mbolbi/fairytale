<template>
  <div class="music-card" ref="blockRef">
    <div class="music-card-icon">🎵</div>
    <div class="music-card-content">
      <span class="music-card-label">Фоновая музыка</span>
      <strong class="music-card-title">{{ title || 'Атмосфера' }}</strong>
    </div>
    <button class="music-card-btn" @click="togglePlay">
      {{ isPlaying ? '⏸' : '▶' }}
    </button>
    <div class="music-visualizer" v-if="isPlaying">
      <span></span><span></span><span></span><span></span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  src: { type: String, required: true },
  title: { type: String, default: '' }
})

const blockRef = ref(null)
const isPlaying = ref(false)
let observer = null

// Глобальная функция для управления аудио
const getCtx = () => {
  if (!window.globalAudioContext) {
    window.globalAudioContext = new (window.AudioContext || window.webkitAudioContext)()
  }
  return window.globalAudioContext
}

const playTrack = async () => {
  if (window.isMusicMuted) return

  const ctx = getCtx()
  if (ctx.state === 'suspended') await ctx.resume()

  // Если этот трек уже играет, ничего не делаем
  if (window.currentPlayingTrack === props.src) {
    isPlaying.value = true
    return
  }

  // Плавно глушим старый
  if (window.currentGainNode) {
    window.currentGainNode.gain.setTargetAtTime(0, ctx.currentTime, 0.5)
    const oldSource = window.currentSourceNode
    setTimeout(() => { if (oldSource) oldSource.stop() }, 1000)
  }

  // Загружаем и играем новый
  try {
    const response = await fetch(props.src)
    const arrayBuffer = await response.arrayBuffer()
    const audioBuffer = await ctx.decodeAudioData(arrayBuffer)

    const source = ctx.createBufferSource()
    source.buffer = audioBuffer
    source.loop = true

    const gainNode = ctx.createGain()
    gainNode.gain.setValueAtTime(0, ctx.currentTime)
    // Берем громкость из глобального состояния (если есть) или ставим 0.4
    const targetVolume = window.globalVolume !== undefined ? window.globalVolume : 0.4;
    gainNode.gain.linearRampToValueAtTime(targetVolume, ctx.currentTime + 1.5)

    source.connect(gainNode)
    gainNode.connect(ctx.destination)
    source.start()

    window.currentSourceNode = source
    window.currentGainNode = gainNode
    window.currentPlayingTrack = props.src
    isPlaying.value = true
  } catch (error) {
    console.warn("Ошибка загрузки:", error)
  }
}

const togglePlay = () => {
  if (isPlaying.value) {
    // Если играет, останавливаем ГЛОБАЛЬНО
    if (window.currentGainNode && window.globalAudioContext) {
      window.currentGainNode.gain.setTargetAtTime(0, window.globalAudioContext.currentTime, 0.5)
      setTimeout(() => {
        if (window.currentSourceNode) window.currentSourceNode.stop()
        window.currentPlayingTrack = null
      }, 1000)
    }
    isPlaying.value = false
  } else {
    // Если не играет, запускаем
    playTrack()
  }
}

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Если глобальный звук включен, пытаемся играть
        if (!window.isMusicMuted) {
          playTrack()
        }
      }
    })
  }, { threshold: 0.4 })

  if (blockRef.value) observer.observe(blockRef.value)

  // СЛУШАТЕЛЬ ДОЛЖЕН БЫТЬ ЗДЕСЬ!
  window.addEventListener('force-play-music', handleForcePlay)
})

// Выносим функцию отдельно, чтобы можно было её удалить
const handleForcePlay = () => {
  if (blockRef.value) {
    const rect = blockRef.value.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
    if (isVisible) {
      playTrack();
    }
  }
}

onUnmounted(() => {
  if (observer) observer.disconnect()
  // Удаляем слушатель, чтобы не было утечек памяти
  window.removeEventListener('force-play-music', handleForcePlay)
  
  // ОСТАНОВКА МУЗЫКИ ПРИ УХОДЕ СО СТРАНИЦЫ
  if (window.currentGainNode && window.globalAudioContext) {
    const ctx = window.globalAudioContext
    window.currentGainNode.gain.setTargetAtTime(0, ctx.currentTime, 0.3)
    
    setTimeout(() => {
      if (window.currentSourceNode) {
        try { window.currentSourceNode.stop(); } catch(e) {}
      }
      window.currentPlayingTrack = null
    }, 500)
  }
})
</script>

<style scoped>
/* Стили остаются прежними */
.music-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 12px 16px;
  margin: 24px 0;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  transition: all 0.3s;
}
.music-card:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 6px 16px rgba(0,0,0,0.1);
}
.music-card-icon { font-size: 24px; }
.music-card-content { display: flex; flex-direction: column; flex-grow: 1; }
.music-card-label { font-size: 0.75rem; text-transform: uppercase; color: var(--vp-c-text-2); letter-spacing: 0.5px; }
.music-card-title { font-size: 1rem; color: var(--vp-c-text-1); }
.music-card-btn { background: var(--vp-c-brand-1); color: white; border: none; width: 36px; height: 36px; border-radius: 50%; cursor: pointer; display: flex; justify-content: center; align-items: center; font-size: 14px; transition: transform 0.2s; }
.music-card-btn:hover { transform: scale(1.1); }
.music-visualizer { display: flex; gap: 3px; align-items: flex-end; height: 20px; }
.music-visualizer span { width: 4px; background: var(--vp-c-brand-1); border-radius: 2px; animation: bounce 1s infinite alternate; }
.music-visualizer span:nth-child(1) { height: 10px; animation-delay: 0s; }
.music-visualizer span:nth-child(2) { height: 18px; animation-delay: 0.2s; }
.music-visualizer span:nth-child(3) { height: 14px; animation-delay: 0.4s; }
.music-visualizer span:nth-child(4) { height: 8px; animation-delay: 0.6s; }
@keyframes bounce { from { transform: scaleY(0.5); } to { transform: scaleY(1); } }
</style>