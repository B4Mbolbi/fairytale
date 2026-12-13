<script setup>
import { computed } from 'vue'
import { changelog } from '../../../data/changelog.js'

// Тот же слаг, что генерирует VitePress: строчными, пробелы -> дефисы,
// скобки с содержимым выбрасываем («Система DevTag (Теги разработки)» -> «система-devtag»)
const slugify = (title) =>
  title
    .toLowerCase()
    .replace(/\(.*?\)/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')

const asList = (v) => (Array.isArray(v) ? v : v ? [v] : [])

const entries = computed(() =>
  changelog.map((entry) => {
    const slug = slugify(entry.title)
    return {
      ...entry,
      slug,
      link: `/fairytale/pages/dev-log/changelog#${slug}`,
      whatsNewList: asList(entry.whatsNew),
      bugfixesList: asList(entry.bugfixes),
      insightsList: asList(entry.insights)
    }
  })
)
// Функция копирования ссылки
const copyLink = (link) => {
  const fullUrl = window.location.origin + link
  navigator.clipboard.writeText(fullUrl).then(() => {
    alert('Ссылка на обновление скопирована! 📋')
  })
}

// Функция для определения цвета бейджа
const getStatusClass = (status) => {
  if (!status) return 'status-default'
  const s = status.toLowerCase()
  if (s.includes('разработке') || s.includes('alpha')) return 'status-dev'
  if (s.includes('хотфикс') || s.includes('hotfix')) return 'status-hotfix'
  if (s.includes('архив') || s.includes('заморожено')) return 'status-archive'
  return 'status-stable'
}


</script>

<template>
  <section v-for="entry in entries" :key="entry.slug" class="log-entry">
    
    <!-- Водяной знак с версией на фоне -->
    <div class="version-watermark" v-if="entry.thisNewsCard?.version">
      {{ entry.thisNewsCard.version }}
    </div>

    <!-- Шапка с заголовком и кнопкой "Поделиться" -->
    <div class="log-header">
      <h2 :id="entry.slug">{{ entry.title }}</h2>
      <button class="share-btn" @click="copyLink(entry.link)" title="Скопировать ссылку на это обновление">
        🔗
      </button>
    </div>

    <!-- Бейдж статуса и DevTag -->
    <div class="log-badges">
      <DevTag :date="entry.date" :code="entry.code" :link="entry.link" />
      <span class="status-badge" :class="getStatusClass(entry.status)">
        {{ entry.status || 'Обновление' }}
      </span>
    </div>

    <!-- Таймлайн -->
    <TimelineBadge
      :status="''" 
      :time="entry.time"
      :day="entry.day"
      :location="entry.location"
    />

    <!-- Цитата -->
    <blockquote v-if="entry.quote">
      <p><em>«{{ entry.quote }}»</em></p>
    </blockquote>

    <!-- Вступление -->
    <p v-if="entry.intro">{{ entry.intro }}</p>

    <!-- Список нововведений -->
    <div v-if="entry.whatsNewList.length">
      <h3>✨ Что нового:</h3>
      <ul><li v-for="item in entry.whatsNewList" :key="item">{{ item }}</li></ul>
    </div>

    <!-- Исправления -->
    <div v-if="entry.bugfixesList.length">
      <h3>🐛 Исправления:</h3>
      <ul><li v-for="item in entry.bugfixesList" :key="item">{{ item }}</li></ul>
    </div>

    <!-- Инсайды -->
    <div v-if="entry.insightsList.length">
      <h3>👀 Инсайды:</h3>
      <ul><li v-for="item in entry.insightsList" :key="item">{{ item }}</li></ul>
    </div>

    <!-- Простыми словами -->
    <div v-if="entry.plainWords">
        <h3>🧩 Простыми словами</h3>
        <div class="plain-words-block" v-html="entry.plainWords" />
    </div>

    <!-- Где использовано -->
    <div v-if="entry.where">
      <h3>🏔️ Где это будет использовано?</h3>
      <div class="where-block">{{ entry.where }}</div>
    </div>

    <!-- Дополнительный HTML (если есть) -->
    <div v-if="entry.html" v-html="entry.html" />

    <!-- Примечание -->
    <p v-if="entry.note" class="log-entry-note"><em>{{ entry.note }}</em></p>

  </section>
</template>
<style scoped>
/* ============================================
   ОБЩИЙ КОНТЕЙНЕР ЗАПИСИ
   ============================================ */
.log-entry {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  padding: 32px;
  margin-bottom: 32px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;
}

/* Левая цветная полоска */
.log-entry::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  width: 4px;
  background: var(--vp-c-brand-1);
}

/* ============================================
   ВОДЯНОЙ ЗНАК ВЕРСИИ (Убираем из фона, делаем бейджем)
   ============================================ */
.version-watermark {
  display: inline-block;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 6px;
  margin-bottom: 12px;
  letter-spacing: 1px;
}

/* ============================================
   ШАПКА С КНОПКОЙ "ПОДЕЛИТЬСЯ"
   ============================================ */
.log-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start; /* Выравниваем по верхнему краю */
  margin-bottom: 16px;
  gap: 16px;
}

.log-header h2 {
  font-family: 'Caveat', cursive;
  font-size: 2.4rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin: 0;
  line-height: 1.1;
}

.share-btn {
  background: transparent;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 1rem;
  color: var(--vp-c-text-2);
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.share-btn:hover {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

/* ============================================
   БЕЙДЖИ (DevTag и Статус)
   ============================================ */
.log-badges {
  display: flex;
  align-items: center;
  flex-wrap: column;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.status-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border: 1px solid;
}

.status-dev { color: #f0883e; border-color: #f0883e; background: rgba(240, 136, 62, 0.1); }
.status-stable { color: #3fb950; border-color: #3fb950; background: rgba(63, 185, 80, 0.1); }
.status-hotfix { color: #ff5f56; border-color: #ff5f56; background: rgba(255, 95, 86, 0.1); }
.status-archive { color: #8b949e; border-color: #8b949e; background: rgba(139, 148, 158, 0.1); }
.status-default { color: var(--vp-c-brand-1); border-color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); }

/* ============================================
   ЦИТАТА
   ============================================ */
.log-entry blockquote {
  background: var(--vp-c-bg);
  border-left: 4px solid var(--vp-c-brand-1);
  padding: 16px 20px;
  margin: 24px 0;
  border-radius: 0 8px 8px 0;
  box-shadow: 0 2px 8px rgba(0,0,0,0.02);
}

.log-entry blockquote p {
  margin: 0;
  font-family: 'Merriweather', serif;
  font-style: italic;
  font-size: 1.05rem;
  color: var(--vp-c-text-1);
  line-height: 1.6;
}

/* ============================================
   ТЕКСТ И СПИСКИ
   ============================================ */
.log-entry h3 {
  font-family: 'Inter', sans-serif;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  margin-top: 32px;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.log-entry ul {
  padding-left: 20px;
  margin-bottom: 16px;
}

.log-entry li {
  font-family: 'Merriweather', serif;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  margin-bottom: 8px;
}

.log-entry li::marker {
  color: var(--vp-c-brand-1);
}

/* ============================================
   СПЕЦИАЛЬНЫЕ БЛОКИ
   ============================================ */
.plain-words-block {
  background: #0d1117;
  border: 1px solid #30363d;
  border-radius: 12px;
  padding: 16px 20px;
  margin-top: 12px;
  color: #c9d1d9;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.95rem;
}

.plain-words-block strong {
  color: var(--vp-c-brand-1);
}

.where-block {
  background: var(--vp-c-brand-soft);
  border: 1px dashed var(--vp-c-brand-1);
  border-radius: 8px;
  padding: 16px;
  margin-top: 12px;
  color: var(--vp-c-text-1);
  font-size: 0.95rem;
}

.log-entry-note {
  opacity: 0.7;
  font-size: 0.9em;
  font-style: italic;
  color: var(--vp-c-text-2);
  margin-top: 32px;
  text-align: right;
}
</style>