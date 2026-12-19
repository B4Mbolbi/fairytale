<template>
  <div class="terminal-block js" :class="{ playing: started }">
    <div class="terminal-header">
      <span class="dot red"></span>
      <span class="dot yellow"></span>
      <span class="dot green"></span>
      <span class="terminal-title">Логи проекта «Атлантида»</span>
    </div>
    <div class="terminal-body">
      <div ref="lines" class="lines">
        <slot></slot>
      </div>
      <!-- Курсор в конце -->
      <span class="cursor">█</span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  // пауза между строками в мс
  lineDelay: { type: Number, default: 750 },
  // доля блока, которая должна попасть в экран, чтобы стартовать
  threshold: { type: Number, default: 0.1 }
})

const lines = ref(null)
const started = ref(false)
let observer = null

function play() {
  if (started.value || !lines.value) return
  Array.from(lines.value.children).forEach((el, i) => {
    el.style.setProperty('--line-delay', `${(i * props.lineDelay) / 1000}s`)
  })
  started.value = true
}

onMounted(() => {
  if (typeof IntersectionObserver === 'undefined') {
    play()
    return
  }

  observer = new IntersectionObserver((entries) => {
    if (entries.some(e => e.isIntersecting)) {
      play()
      observer.disconnect()
      observer = null
    }
  }, {
    threshold: props.threshold,
    rootMargin: '0px 0px -5% 0px'
  })

  observer.observe(lines.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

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

/* до старта анимации курсор не мигает — стоит как в закрытом терминале */
.terminal-block:not(.playing) .cursor {
  animation: none;
  opacity: 0.6;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

/* Строки слота */
.terminal-block.js:not(.playing) .lines > :deep(*) {
  opacity: 0;
}

.terminal-block.playing .lines > :deep(*) {
  animation: line-in 1ms linear both;
  animation-delay: var(--line-delay, 0s);
}

@keyframes line-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .terminal-block .lines > :deep(*) {
    opacity: 1 !important;
    animation: none !important;
  }
}


/* Сводка */
.terminal-footer {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
  padding: 8px 16px;
  background: #161b22;
  border-top: 1px solid #30363d;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
}

.summary-label {
  color: #8b949e;
  font-weight: 700;
  text-transform: uppercase;
}

.summary-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.summary-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.9;
}

/* Цвета из палитры LogLine — без скоупа до детей, текущий цвет наследуется */
.terminal-footer .lvl-error   { color: #f85149; }
.terminal-footer .lvl-fatal   { color: #ff9b2e; }
.terminal-footer .lvl-warning { color: #e3b341; }
.terminal-footer .lvl-alert   { color: #b45af7; }
.terminal-footer .lvl-success { color: #3fb950; }

/* Тревожный режим: сводка подсвечена красной рамкой */
.terminal-footer.has-errors {
  border-top-color: #f85149;
  box-shadow: inset 0 1px 0 rgba(248, 81, 73, 0.4);
}


</style>