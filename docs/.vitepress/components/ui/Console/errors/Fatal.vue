<template>
  <span class="log-system">[Fatal]<slot /></span>
</template>
<style scoped>
.log-system { 
    color: #ec2704;  /* Серый */
    font-family: 'JetBrains Mono', monospace;
}
</style>

<!-- .log-system { color: #8b949e; }
.log-info { color: #79c0ff; }
.log-debug { color: #d2a8ff; }

.log-alert { color: #f0883e; }
.log-warning { color: #ffbd2e; } -->