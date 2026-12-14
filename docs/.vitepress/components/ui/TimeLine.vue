<template>
  <div class="timeline-badge">
    <div class="badge-icon">🕒</div>
    <div class="badge-content">
      <div v-if="status && status.trim() !== 'None'" class="badge-row">
        <span class="badge-label">Статус : </span>
        <span class="badge-value">{{ status }}</span>
      </div>
      <div class="badge-row">
        <span class="badge-label">День:</span>
        <span class="badge-value">{{ day }}</span>
      </div>
      <div class="badge-row">
        <span class="badge-label">Время:</span>
        <span class="badge-value">{{ time }}</span>
      </div>

      <div class="badge-row">
        <span class="badge-label">Локация:</span>
        <span class="badge-value">{{ location }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  time: {
    type: String,
    required: true
  },
  day: {
    type: String,
    required: true
  },
  location: {
    type: String,
    default: 'Неизвестно'
  },
  status: {
    type: String,
    default: "None"
  }
})
</script>

<style scoped>
.timeline-badge {
  display: flex;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-left: 4px solid var(--vp-c-brand-1);
  border-radius: 8px;
  padding: 12px 16px;
  margin: 24px 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  font-family: var(--vp-font-family-base);
  font-size: 0.9rem;
  transition: transform 0.2s ease;
}

.timeline-badge:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
}

.badge-icon {
  font-size: 1.5rem;
  margin-right: 16px;
  display: flex;
  align-items: center;
}

.badge-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex-grow: 1;
}

.badge-row {
  display: flex;
  gap: 8px;
}

.badge-label {
  color: var(--vp-c-text-2);
  font-weight: 600;
  min-width: 70px;
}

.badge-value {
  color: var(--vp-c-text-1);
}

/* Адаптация под мобильные устройства */
@media (max-width: 600px) {
  .timeline-badge {
    flex-direction: column;
    padding: 12px;
  }
  .badge-icon {
    margin-right: 0;
    margin-bottom: 8px;
  }
  .badge-row {
    flex-direction: column;
    gap: 2px;
  }
}
</style>