<template>
  <div class="glossary-list">
    <div v-for="(term, id) in filteredTerms" :key="id" class="glossary-item">
      <h3 class="glossary-title">{{ term.title }}</h3>
      <div class="glossary-text" v-html="renderedText(term.text)"></div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { glossary } from '../../data/glossary.js'

const props = defineProps({
  section: { type: String, required: true } // 'it' или 'ta'
})

const filteredTerms = computed(() => {
  return glossary[props.section] || {}
})

// Функция для рендера **жирного** и `кода` внутри текста
const renderedText = (text) => {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\n/g, '<br>')
}
</script>

<style scoped>
.glossary-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.glossary-item {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 16px;
}

.glossary-title {
  margin-top: 0;
  margin-bottom: 8px;
  color: var(--vp-c-brand-1);
  font-size: 1.1rem;
}

.glossary-text {
  color: var(--vp-c-text-1);
  line-height: 1.6;
  font-size: 0.95rem;
}
</style>