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
.code-wrapper {
  font-family: var(--vp-font-family-mono);
  font-size: 0.92em;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-brand-1);
  cursor: pointer;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.code-wrapper:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 0 0 3px var(--vp-c-brand-soft);
}
pre { background: var(--vp-c-bg); padding: 12px; border-radius: 8px; overflow-x: auto; font-size: 0.85em; }
/* Стили модалки (скопируй из EasterEgg) */
.modal-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.6); display: flex; justify-content: center; align-items: center; z-index: 9999; backdrop-filter: blur(4px); }
.modal-content { background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-divider); border-radius: 12px; padding: 24px; max-width: 500px; width: 90%; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3); }
.modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.modal-header h3 { margin: 0; font-size: 1.2rem; color: var(--vp-c-text-1); }
.close-btn { background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--vp-c-text-2); }
.modal-body { color: var(--vp-c-text-1); line-height: 1.6; }
</style>