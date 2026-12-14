<template>
  <span class="log-line log-error">[Error] <slot /></span>
</template>
<style scoped>
.log-line {
  font-size: 0.9rem;
  line-height: 1.5;
  white-space: pre-wrap;
}
.log-error {
  color: #ff7b72; /* Красный неон */
  font-family: 'JetBrains Mono', monospace;
}
</style>

<!-- .log-system { color: #8b949e; }
.log-info { color: #79c0ff; }
.log-debug { color: #d2a8ff; }font-family: 'Inter', sans-serif;

.log-alert { color: #f0883e; }
.log-warning { color: #ffbd2e; } -->