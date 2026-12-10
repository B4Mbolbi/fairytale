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
.egg-image {
  width: 100%;
  max-height: 300px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 16px;
  border: 1px solid var(--vp-c-divider);
}
.easter-egg-wrapper {
  cursor: pointer;
  display: inline-block;
  margin: 0 4px;
  font-size: 1.1em;
  transition: transform 0.2s;
  user-select: none;
}
.easter-egg-wrapper:hover {
  transform: scale(1.2);
}
/* Стили модалки оставляем как были */
.modal-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.6); display: flex; justify-content: center; align-items: center; z-index: 9999; backdrop-filter: blur(4px); }
.modal-content { background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-divider); border-radius: 12px; padding: 24px; max-width: 500px; width: 90%; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3); }
.modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.modal-header h3 { margin: 0; font-size: 1.2rem; color: var(--vp-c-text-1); }
.close-btn { background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--vp-c-text-2); }
.modal-body { color: var(--vp-c-text-1); line-height: 1.6; }
</style>