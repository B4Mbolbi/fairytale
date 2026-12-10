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
import { getTerm } from '../../data/glossary.js' // Твой файл словаря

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
.term-wrapper {
  color: var(--vp-c-brand-1);
  border-bottom: 2px dashed var(--vp-c-brand-1);
  cursor: pointer;
  font-weight: 500;
  transition: background 0.2s, border-color 0.2s;
}
.term-wrapper:hover {
  background: var(--vp-c-brand-soft);
  border-bottom-style: solid;
}
/* Стили модалки (скопируй из EasterEgg) */
.modal-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.6); display: flex; justify-content: center; align-items: center; z-index: 9999; backdrop-filter: blur(4px); }
.modal-content { background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-divider); border-radius: 12px; padding: 24px; max-width: 500px; width: 90%; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3); }
.modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.modal-header h3 { margin: 0; font-size: 1.2rem; color: var(--vp-c-text-1); }
.close-btn { background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--vp-c-text-2); }
.modal-body { color: var(--vp-c-text-1); line-height: 1.6; }
</style>