<script setup>
import LogLine from '../LogLine.vue'
</script>

<template>
  <LogLine level="error">
    <slot />
  </LogLine>
</template>

<!-- .log-system { color: #8b949e; }
.log-info { color: #79c0ff; }
.log-debug { color: #d2a8ff; }font-family: 'Inter', sans-serif;

.log-alert { color: #f0883e; }
.log-warning { color: #ffbd2e; } -->