<template>
  <span
    class="easter-egg-wrapper"
    :class="`egg-${variant}`"
    role="button"
    tabindex="0"
    @click="showModal = true"
    @keydown.enter="showModal = true"
    @keydown.space.prevent="showModal = true"
  >
    <!-- Если передан эмодзи — показываем его. Если нет — показываем текст (label) -->
    <span v-if="emoji">{{ emoji }}</span>
    <span v-else>{{ label }}</span>

    <Teleport to="body">
      <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
        <div class="modal-content">
          <div class="modal-header">
            <h3>{{ modalTitle }}</h3>
            <button class="close-btn" @click="showModal = false">×</button>
          </div>
          <div class="modal-body">
            <!-- Рендерим текст. v-html безопасен, так как данные из твоего glossary.js -->
            <p v-if="resolvedText" v-html="renderedText" />
            <slot name="modal" />
          </div>
        </div>
      </div>
    </Teleport>
  </span>
</template>

<script setup>
import { ref, computed } from 'vue'
import { getTerm } from '../../data/glossary.js' // Убедись, что путь правильный!

const props = defineProps({
  emoji: { type: String, default: '' },
  label: { type: String, default: '' },
  text: { type: String, default: '' },
  title: { type: String, default: '' },
  variant: { type: String, default: 'egg' }, // 'egg' | 'term' | 'code'
  section: { type: String, default: '' },    // 'it' | 'ta'
  termId: { type: String, default: '' },
})

const showModal = ref(false)

// Подтягиваем данные из словаря, если передан section и termId
const term = computed(() => {
  if (props.section && props.termId) {
    return getTerm(props.section, props.termId)
  }
  return null
})

// Приоритет: title из пропсов -> title из словаря -> дефолтный заголовок
const resolvedTitle = computed(() => props.title || term.value?.title || '')
const resolvedText = computed(() => props.text || term.value?.text || '')

const modalTitle = computed(() => {
  if (resolvedTitle.value) return resolvedTitle.value
  if (props.emoji) return `${props.emoji} Пасхалка`
  return props.label || 'Объяснение'
})

// Парсим **жирный** и `код` в тексте модалки
const renderedText = computed(() =>
  resolvedText.value
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
)
</script>

<style scoped>
.easter-egg-wrapper {
  cursor: pointer;
  display: inline-block;
  margin: 0 3px;
  line-height: 1.4;
  vertical-align: middle;
  user-select: none;
  touch-action: manipulation;
  transition: transform 0.2s, background 0.2s, box-shadow 0.2s;
}

/* 1. Пасхалка (эмодзи) */
.egg-egg {
  font-size: 1.05em;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  border: 1px solid var(--vp-c-brand-1);
}
.egg-egg:hover {
  transform: scale(1.15) translateY(-1px);
  background: var(--vp-c-brand-1);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

/* 2. Термин (текст с пунктиром) */
.egg-term {
  color: var(--vp-c-brand-1);
  border-bottom: 2px dashed var(--vp-c-brand-1);
  padding: 0 1px;
  font-weight: 500;
}
.egg-term:hover {
  background: var(--vp-c-brand-soft);
  border-bottom-style: solid;
}

/* 3. Кусок кода */
.egg-code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.92em;
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-brand-1);
}
.egg-code:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 0 0 3px var(--vp-c-brand-soft);
}

/* Стили для модального окна (у тебя были, оставляю их) */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  backdrop-filter: blur(4px);
}

.modal-content {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 24px;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.modal-header h3 {
  margin: 0;
  font-size: 1.2rem;
  color: var(--vp-c-text-1);
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--vp-c-text-2);
}

.modal-body {
  color: var(--vp-c-text-1);
  line-height: 1.6;
}
</style>