<template>
  <span class="code-wrapper" @click="showModal = true">
    {{ label }}
    <Teleport to="body">
      <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
        <div class="modal-content">
          <div class="modal-header">
            <h3>💻 {{ title }}</h3>
            <button class="close-btn" @click="showModal = false">×</button>
          </div>
          <div class="modal-body">
            <p>{{ text }}</p>
            <pre v-if="codeSnippet"><code>{{ codeSnippet }}</code></pre>
          </div>
        </div>
      </div>
    </Teleport>
  </span>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  label: { type: String, required: true }, // Что написано в тексте
  title: { type: String, default: 'Код' },
  text: { type: String, default: 'Объяснение:' },
  codeSnippet: { type: String, default: '' } // Необязательный кусок кода
})

const showModal = ref(false)
</script>

<style scoped>
/* Стили для инлайн-кода в тексте */
.code-wrapper {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.92em;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-brand-1);
  cursor: pointer;
  transition: all 0.2s ease;
}

.code-wrapper:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 0 0 3px var(--vp-c-brand-soft);
  transform: translateY(-1px);
}

/* ============================================
   СТИЛИ МОДАЛЬНОГО ОКНА (Консоль)
   ============================================ */

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  backdrop-filter: blur(8px);
}

.modal-content {
  background: #0d1117; /* Тёмный фон терминала */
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
  background: #161b22; /* Чуть светлее для шапки */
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

.close-btn:hover {
  color: #fff;
}

.modal-body {
  padding: 20px;
  color: #c9d1d9;
  line-height: 1.6;
  font-size: 0.95rem;
}

/* Мигающий курсор в конце текста */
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

/* Блок с кодом внутри модалки */
pre {
  background: #010409; /* Самый тёмный фон для кода */
  padding: 16px;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 0.85em;
  border: 1px solid #30363d;
  margin-top: 16px;
  color: #79c0ff; /* Голубой неон для кода */
}

pre code {
  font-family: 'JetBrains Mono', monospace;
}
</style>