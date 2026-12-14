<template>
  <div class="terminal-block">
    <div class="terminal-header">
      <span class="dot red"></span>
      <span class="dot yellow"></span>
      <span class="dot green"></span>
      <span class="terminal-title">Логи проекта «Атлантида»</span>
    </div>
    <div class="terminal-body">
      <slot></slot>
      <!-- Курсор в конце -->
      <span class="cursor">█</span>
    </div>
  </div>
</template>

<style scoped>
.terminal-block {
  background: #0d1117;
  border: 1px solid #30363d;
  border-radius: 12px;
  margin: 24px 0;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  font-family: 'JetBrains Mono', monospace;
}

.terminal-header {
  background: #161b22;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  border-bottom: 1px solid #30363d;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}
.dot.red { background: #ff5f56; }
.dot.yellow { background: #ffbd2e; }
.dot.green { background: #27c93f; }

.terminal-title {
  margin-left: 8px;
  font-size: 0.8rem;
  color: #8b949e;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.terminal-body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-height: 80px;
  position: relative;
}

/* Курсор */
.cursor {
  color: var(--vp-c-brand-1, #00e5ff);
  font-size: 0.9rem;
  line-height: 1;
  animation: blink 1s step-end infinite;
  margin-top: 2px;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
</style>