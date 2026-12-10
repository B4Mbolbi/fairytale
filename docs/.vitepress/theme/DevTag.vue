<template>
  <a :href="link" class="dev-tag">
    <span class="dev-tag-hash">#</span>{{ tag }}
  </a>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  date: { type: String, required: true }, // Формат: 20261211
  code: { type: String, required: true }, // Короткий код: arch, news, music
  link: { type: String, required: true }  // Ссылка на changelog с якорем
})

const tag = computed(() => `${props.date}-${props.code}`)
</script>

<style scoped>
.dev-tag {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.85em;
  color: var(--vp-c-brand-1);
  text-decoration: none !important;
  transition: all 0.2s;
  margin: 0 4px;
}
.dev-tag:hover {
  background: var(--vp-c-brand-1);
  color: white;
  border-color: var(--vp-c-brand-1);
}
.dev-tag-hash {
  opacity: 0.5;
  margin-right: 2px;
}
</style>