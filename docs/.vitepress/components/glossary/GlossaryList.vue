<template>
  <div class="glossary-container" :class="`theme-${section}`">
    <div v-for="(term, id) in filteredTerms" :key="id" class="glossary-item">
      <div class="glossary-header">
        <span class="glossary-icon">{{ section === 'it' ? '💻' : '🧶' }}</span>
        <h3 class="glossary-title">{{ term.title }}</h3>
      </div>
      <div class="glossary-text" v-html="renderedText(term.text)"></div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { glossary } from '../../data/glossary.js'

const props = defineProps({
  section: { type: String, required: true }
})

const filteredTerms = computed(() => {
  return glossary[props.section] || {}
})

const renderedText = (text) => {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\n/g, '<br>')
}
</script>

<style scoped>
.glossary-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 20px;
}

.glossary-item {
  padding: 20px;
  border-radius: 16px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.glossary-item:hover {
  transform: translateY(-3px);
}

.glossary-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.glossary-icon {
  font-size: 1.5rem;
}

.glossary-title {
  margin: 0;
  font-size: 1.4rem;
}

.glossary-text {
  line-height: 1.7;
  font-size: 1rem;
}

/* ============================================
   ТЕМА IT (Сережа)
   ============================================ */
.theme-it .glossary-item {
  background: #0d1117;
  border: 1px solid #30363d;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.theme-it .glossary-title {
  font-family: 'JetBrains Mono', monospace;
  color: #79c0ff; /* Неоново-голубой */
  text-transform: uppercase;
  letter-spacing: 1px;
}

.theme-it .glossary-text {
  color: #c9d1d9;
}

.theme-it .glossary-text :deep(code) {
  color: #79c0ff;
  background: rgba(110, 118, 129, 0.4);
  padding: 2px 6px;
  border-radius: 4px;
}

/* ============================================
   ТЕМА TA (Таня)
   ============================================ */
.theme-ta .glossary-item {
  background: var(--vp-c-bg-soft);
  border: 1px dashed var(--vp-c-brand-1); /* Пунктирная рамка */
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.theme-ta .glossary-title {
  font-family: 'Caveat', cursive;
  font-size: 1.8rem; /* Рукописный и крупный */
  color: var(--vp-c-brand-1);
}

.theme-ta .glossary-text {
  font-family: 'Merriweather', serif;
  color: var(--vp-c-text-1);
}

.theme-ta .glossary-text :deep(strong) {
  color: var(--vp-c-brand-2);
}
</style>