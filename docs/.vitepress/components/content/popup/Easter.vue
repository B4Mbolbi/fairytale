<template>
  <span class="easter-egg-wrapper" @click="showModal = true">
    {{ emoji }}
    <Teleport to="body">
      <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
        <div class="modal-content">
          <div class="modal-header">
            <h3>{{emoji}} Пасхалка</h3>
            <button class="close-btn" @click="showModal = false">×</button>
          </div>
          <div class="modal-body">
            <!-- Если есть картинка, показываем её -->
            <img v-if="image" :src="image" alt="Пасхалка" class="egg-image" />
            <p v-html="renderedText" />
          </div>
        </div>
      </div>
    </Teleport>
  </span>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
    text: { type: String, required: true },
    emoji: { type: String, default: '🥚' },
    image: { type: String, default: '' } // <-- Новый пропс для картинки
})

const showModal = ref(false)

const renderedText = computed(() =>
  props.text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
)
</script>

<style scoped>
.easter-egg-wrapper {
  cursor: pointer;
  display: inline-block;
  margin: 0 4px;
  font-size: 1.1em;
  transition: transform 0.2s, filter 0.2s;
  user-select: none;
}
.easter-egg-wrapper:hover {
  transform: scale(1.2);
  filter: drop-shadow(0 0 8px var(--vp-c-brand-1));
}

/* Стили для модального окна в виде консоли */
.modal-overlay {
  position: fixed;
  top: 0; left: 0; width: 100vw; height: 100vh;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  backdrop-filter: blur(8px);
}

.modal-content {
  background: #0d1117; /* Темный фон консоли */
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 0;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5), 0 0 0 1px var(--vp-c-brand-soft);
  font-family: 'JetBrains Mono', monospace;
  overflow: hidden;
}

.modal-header {
  background: #161b22;
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #30363d;
}

/* Три точки как в macOS */
.modal-header::before {
  content: '● ● ●';
  color: #30363d;
  font-size: 0.6rem;
  letter-spacing: 4px;
}

.modal-header h3 {
  margin: 0;
  font-size: 0.9rem;
  color: #c9d1d9;
  font-weight: 400;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  color: #8b949e;
  transition: color 0.2s;
}
.close-btn:hover { color: #fff; }

.modal-body {
  padding: 20px;
  color: #c9d1d9;
  line-height: 1.6;
  font-size: 0.95rem;
}

/* Мигающий курсор */
.modal-body::after {
  content: '█';
  color: var(--vp-c-brand-1);
  animation: blink 1s step-end infinite;
  font-size: 0.8em;
  margin-left: 4px;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.egg-image {
  width: 100%;
  max-height: 300px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: 16px;
  border: 1px solid #30363d;
}
</style>