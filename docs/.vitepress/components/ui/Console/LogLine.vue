<script setup>
defineProps({
  level: { type: String, default: 'info' },
  time: { type: String, default: '' }
})

const TAGS = {
  system: 'SYSTEM',
  info: 'INFO',
  warning: 'WARNING',
  debug: 'DEBUG',
  success: 'OK',
  alert: 'ALERT',
  error: 'ERROR'
}
</script>

<template>
  <div class="log-line" :class="`lvl-${level}`">
    <span v-if="time" class="log-time">{{ time }}</span>
    <span class="log-tag">[{{ TAGS[level] ?? level.toUpperCase() }}]</span>
    <span class="log-text"><slot /></span>
  </div>
</template>

<style scoped>
.log-line {
  display: flex;
  align-items: baseline;
  gap: 10px;
  font-size: 0.70rem;
  line-height: 1.6;
  white-space: pre-wrap;
}

.log-time {
  color: #555f6e;
  font-size: 0.75rem;
  flex-shrink: 0;
}

.log-tag {
  font-weight: 700;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
  min-width: 58px;
  flex-shrink: 0;
}

.log-text {
  color: #c9d1d9;
  word-break: break-word;
}

/* SYS — холодный сине-бирюзовый, «технический» уровень */
.lvl-system  .log-tag   { color: #39d0c3; background: #011f1c; }
.lvl-system  .log-text { color: #6cb6ff; background: #011f1c;  }

/* INF — нейтральный розово-лиловый, будничный уровень */
.lvl-info    .log-tag  { color: #d65db2; }
.lvl-info    .log-text { color: #c9a0dd; }

/* WRN — янтарный */
.lvl-warning .log-tag  { color: #e3b341;background: #bd0f0375; }
.lvl-warning .log-text { color: #e0c063; background: #df130409;}

/* DBG — кислотно-зелёный, отладка */
.lvl-debug   .log-tag  { color: #74ec03; }
.lvl-debug   .log-text { color: #9ee35a; }

/* OK — зелёный успех */
.lvl-success .log-tag  { color: #3fb950; background: #39e9031c; }
.lvl-success .log-text { color: #7ee787; }

/* ALERT — яркая пурпурная вспышка */
.lvl-alert   .log-tag  { color: #b45af7; }
.lvl-alert   .log-text { color: #e07bff; }

/* ERROR — красный, но с читаемым текстом */
.lvl-error   .log-tag  { color: #f85149; }
.lvl-error   .log-text { color: #ff7b72; }

/* FATAL — оранжево-красная тревога, ярче всех */
.lvl-fatal   .log-tag  { color: #ff9b2e; }
.lvl-fatal   .log-text { color: #ffb86b; }
</style>