<template>
  <div class="terminal-block">
    <div class="terminal-header">
      <span class="dot red"></span>
      <span class="dot yellow"></span>
      <span class="dot green"></span>
      <span class="terminal-title">Логи проекта «Атлантида»</span>
    </div>
    
    <div class="terminal-body">
      <div 
        v-for="(line, index) in visibleLines" 
        :key="index"
        class="log-line"
        :class="getLogClass(line)"
      >
        {{ line }}
      </div>
      
      <!-- Мигающий курсор -->
      <div class="cursor-line" v-if="isDone">
        <span class="cursor">█</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  logs: {
    type: Array,
    required: true,
    default: () => []
  },
  speed: {
    type: Number,
    default: 30 // Скорость печати (мс)
  }
})

const visibleLines = ref([])
const isDone = ref(false)
let timeoutId = null

const getLogClass = (line) => {
  if (line.includes('[System]')) return 'log-system'
  if (line.includes('[Info]')) return 'log-info'
  if (line.includes('[Debug]')) return 'log-debug'
  if (line.includes('[Success]')) return 'log-success'
  if (line.includes('[Alert]')) return 'log-alert'
  if (line.includes('[Warning]')) return 'log-warning'
  return ''
}

const typeLine = (line, index) => {
  if (index >= props.logs.length) {
    isDone.value = true
    return
  }

  let charIndex = 0
  const currentLine = props.logs[index]
  
  const typeChar = () => {
    if (charIndex <= currentLine.length) {
      // Обновляем текущую строку
      if (visibleLines.value[index] === undefined) {
        visibleLines.value[index] = ''
      }
      visibleLines.value[index] = currentLine.slice(0, charIndex)
      charIndex++
      timeoutId = setTimeout(typeChar, props.speed)
    } else {
      // Переходим к следующей строке
      timeoutId = setTimeout(() => typeLine(currentLine, index + 1), 200)
    }
  }

  // Небольшая пауза перед каждой строкой
  timeoutId = setTimeout(typeChar, 300)
}

onMounted(() => {
  if (props.logs.length > 0) {
    typeLine(props.logs[0], 0)
  }
})

onUnmounted(() => {
  if (timeoutId) clearTimeout(timeoutId)
})
</script>

<style scoped>
.terminal-block {
  background: #0d1117;
  border: 1px solid var(--vp-c-divider);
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
  min-height: 150px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.log-line {
  font-size: 0.9rem;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-all;
}

.log-system { color: #8b949e; }
.log-info { color: #79c0ff; }
.log-debug { color: #d2a8ff; }
.log-success { color: #3fb950; font-weight: bold; }
.log-alert { color: #f0883e; }
.log-warning { color: #ffbd2e; }

.cursor-line {
  margin-top: 4px;
}

.cursor {
  color: var(--vp-c-brand-1);
  animation: blink 1s step-end infinite;
  font-size: 0.9rem;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
</style>