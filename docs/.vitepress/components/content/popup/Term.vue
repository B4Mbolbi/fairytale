<template>
  <span class="term-wrapper" @click="showModal = true">
    {{ displayLabel }}
    <Teleport to="body">
      <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
        <div class="modal-content">
          <div class="modal-header">
            <h3>{{ resolvedTitle }}</h3>
            <button class="close-btn" @click="showModal = false">×</button>
          </div>
          <div class="modal-body">
            <p v-html="renderedText" />
          </div>
        </div>
      </div>
    </Teleport>
  </span>
</template>

<script setup>
import { ref, computed } from 'vue'
import { getTerm } from '../../../theme/data/glossary.js' // Твой файл словаря

const props = defineProps({
  label: { type: String, default: '' }, // Текст, который видно в книге
  section: { type: String, required: true }, // 'it' или 'ta'
  termId: { type: String, required: true } // ID в словаре
})

const showModal = ref(false)
const term = computed(() => getTerm(props.section, props.termId))

const displayLabel = computed(() => props.label || term.value?.title || 'Термин')
const resolvedTitle = computed(() => term.value?.title || 'Объяснение')
const resolvedText = computed(() => term.value?.text || 'Текст не найден.')

const renderedText = computed(() =>
  resolvedText.value
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
)
</script>

<style scoped>
/* ============================================
   ИНЛАЙН-ТЕРМИН В ТЕКСТЕ
   ============================================ */

.term-wrapper {
  position: relative;
  display: inline-flex;
  align-items: baseline;
  gap: 2px;
  color: var(--vp-c-brand-1);
  cursor: pointer;
  font-weight: 500;
  padding: 1px 5px 2px;
  margin: 0 2px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--vp-c-brand-1) 8%, transparent);
  /* box-shadow: inset 0 -2px 0 0 color-mix(in srgb, var(--vp-c-brand-1) 45%, transparent); */
  transition: 
    background 0.2s ease, 
    box-shadow 0.2s ease, 
    transform 0.15s ease,
    color 0.2s ease;
  user-select: none;
}

/* Маленький вопросик-подсказка */
.term-hint {
  font-size: 0.65em;
  font-weight: 700;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.25em;
  height: 1.25em;
  border-radius: 50%;
  background: color-mix(in srgb, var(--vp-c-brand-1) 25%, transparent);
  color: var(--vp-c-brand-1);
  transform: translateY(-0.35em); /* Приподнимаем как суперскрипт */
  opacity: 0.85;
  transition: all 0.2s ease;
}

/* Hover: подсветка, сплошная линия, лёгкий подъём */
.term-wrapper:hover {
  background: color-mix(in srgb, var(--vp-c-brand-1) 18%, transparent);
  box-shadow: 
    inset 0 -2px 0 0 var(--vp-c-brand-1),
    0 2px 10px color-mix(in srgb, var(--vp-c-brand-1) 25%, transparent);
  transform: translateY(-1px);
}

.term-wrapper:hover .term-hint {
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
  opacity: 1;
  transform: translateY(-0.45em) scale(1.1);
}

/* Нажатие */
.term-wrapper:active {
  transform: translateY(0) scale(0.97);
}

/* ============================================
   МОДАЛЬНОЕ ОКНО (Словарная статья в консоли)
   ============================================ */

.modal-overlay {
  position: fixed;
  top: 0; left: 0;
  width: 100vw; height: 100vh;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  backdrop-filter: blur(8px);
}

.modal-content {
  background: #0d1117;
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
  text-transform: uppercase;
  letter-spacing: 1px;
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
  line-height: 1.7;
  font-size: 0.95rem;
}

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

.modal-body :deep(strong) {
  color: var(--vp-c-brand-1);
  font-weight: 700;
}

.modal-body :deep(code) {
  background: rgba(110, 118, 129, 0.4);
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.9em;
  color: #79c0ff;
}
</style>