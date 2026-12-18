<template>
  <div class="timeline-badge">
    <!-- <div class="badge-icon">🕒</div> -->
    <div class="badge-content">
      <div v-if="status && status.trim() !== 'None'" class="badge-status-chip">
        {{ status }}
      </div>
      <div class="badge-row">
        <span class="badge-label" style="color:purple">День:</span>
        <span class="badge-value" style="color:green">{{ day }}</span>
      </div>
      <div class="badge-row">
        <span class="badge-label" style="color:purple">Время:</span>
        <span class="badge-value" style="color:gold">{{ time }}</span>
      </div>
      <div class="badge-row">
        <span class="badge-label" style="color:red">Локация:</span>
        <span class="badge-value">{{ location }}</span>
      </div>
    </div>
    <div class="badge-accent"></div>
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
:root {
  --badge-bg: #0f1115;
  --badge-border: #2a2d35;
  --accent-color: #6c5ce7;
  --accent-glow: rgba(108, 92, 231, 0.4);
  --text-main: #e0e0e0;
  --text-muted: #8e929d;
  --status-bg: rgba(108, 92, 231, 0.15);
}

.timeline-badge {
  position: relative;
  background-color: var(--badge-bg);
  border: 1px solid var(--badge-border);
  border-radius: 16px;
  padding: 16px 20px;
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  color: var(--text-main);

  display: flex;
  align-items: flex-start;
  gap: 16px;
  overflow: hidden;
  backdrop-filter: blur(8px);
}

.badge-accent {
  position: absolute;
  top: 50%;
  left: -1px;
  transform: translateY(-50%);
  width: 2px;
  height: 80%;
  background: linear-gradient(
    to bottom, 
    var(--accent-color), 
    transparent
  );
  box-shadow: 0 0 15px var(--accent-glow);
  border-radius: 0 4px 4px 0;
}

.badge-icon {
  font-size: 1.5rem;
  line-height: 1;
  align-self: flex-start;
  opacity: 0.8;
  filter: drop-shadow(0 0 8px var(--accent-glow));
  flex-shrink: 0;
}

.badge-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-grow: 1;
}

.badge-status-chip {
  background: var(--status-bg);
  color: var(--accent-color);
  padding: 4px 10px;
  border-radius: 99px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  align-self: flex-start;
  border: 1px solid rgba(108, 92, 231, 0.3);
}

.badge-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  font-size: 0.95rem;
}

.badge-label {
  color: var(--text-muted);
  font-weight: 500;
  min-width: 60px;
  flex-shrink: 0;
}

.badge-value {
  color: var(--text-main);
  font-weight: 600;
  line-height: 1.4;
  word-break: break-word;
}



@media (max-width: 600px) {
  .timeline-badge {
    padding: 14px 16px;
    flex-direction: column;
    align-items: stretch;
  }

  .badge-accent {
    top: 0;
    height: 6px;
    width: 100%;
    border-radius: 4px 4px 0 0;
    transform: translateY(0);
  }

  .badge-icon {
    margin-bottom: 10px;
  }

  .badge-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

  .badge-label {
    min-width: auto;
  }
}
</style>