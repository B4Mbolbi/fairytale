<!-- theme/components/LogEntry.vue -->
<script setup>
import { changelog } from '../../../theme/data/changelog2.0.js'
import { normalizeChangelog } from '../../../theme/utils/changelog.js'

const entries = normalizeChangelog(changelog)

const asList = (v) => (Array.isArray(v) ? v : v ? [v] : [])

const copyLink = (link) => {
  const fullUrl = window.location.origin + link
  navigator.clipboard.writeText(fullUrl).then(() => {
    alert('Ссылка на обновление скопирована! 📋')
  })
}
</script>

<template>
  <section v-for="entry in entries" :key="entry.code" class="log-entry">
    <div class="version-watermark">{{ entry.version }}</div>

    <div class="log-header">
      <h2 :id="entry.slug">{{ entry.title }}</h2>
      <button class="share-btn" @click="copyLink(entry.link)" title="Скопировать ссылку">
        🔗
      </button>
    </div>

    <div class="log-badges">
      <DevTag :date="entry.date.replace(/-/g, '')" :code="entry.code" :link="entry.link" />
      <span class="status-badge" :class="`status-${entry.category}`">
        {{ entry.status }}
      </span>
    </div>

    <TimelineBadge
      :status="''"
      :time="entry.time"
      :day="entry.day"
      :location="entry.location || 'Квартира разработчика'"
    />

    <blockquote v-if="entry.quote">
      <p><em>«{{ entry.quote }}»</em></p>
    </blockquote>

    <p v-if="entry.intro">{{ entry.intro }}</p>

    <div v-if="asList(entry.whatsNew).length">
      <h3>✨ Что нового:</h3>
      <ul><li v-for="item in asList(entry.whatsNew)" :key="item">{{ item }}</li></ul>
    </div>

    <div v-if="asList(entry.bugfixes).length">
      <h3>🐛 Исправления:</h3>
      <ul><li v-for="item in asList(entry.bugfixes)" :key="item">{{ item }}</li></ul>
    </div>

    <div v-if="asList(entry.insights).length">
      <h3>👀 Инсайды:</h3>
      <ul><li v-for="item in asList(entry.insights)" :key="item">{{ item }}</li></ul>
    </div>

    <div v-if="entry.plainWords">
      <h3>🧩 Простыми словами</h3>
      <div class="plain-words-block" v-html="entry.plainWords" />
    </div>

    <div v-if="entry.where">
      <h3>🏔️ Где это будет использовано?</h3>
      <div class="where-block">{{ entry.where }}</div>
    </div>

    <div v-if="entry.html" v-html="entry.html" />

    <p v-if="entry.note" class="log-entry-note"><em>{{ entry.note }}</em></p>
  </section>
</template>

<style scoped>
/* ... стили без изменений ... */
.log-entry { background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-divider); border-radius: 16px; padding: 32px; margin-bottom: 32px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); position: relative; overflow: hidden; }
.log-entry::before { content: ''; position: absolute; top: 0; left: 0; bottom: 0; width: 4px; background: var(--vp-c-brand-1); }
.version-watermark { display: inline-block; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; font-weight: 600; padding: 4px 10px; border-radius: 6px; margin-bottom: 12px; letter-spacing: 1px; }
.log-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; gap: 16px; }
.log-header h2 { font-family: 'Caveat', cursive; font-size: 2.4rem; font-weight: 700; color: var(--vp-c-text-1); margin: 0; line-height: 1.1; }
.share-btn { background: transparent; border: 1px solid var(--vp-c-divider); border-radius: 8px; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 1rem; color: var(--vp-c-text-2); transition: all 0.2s ease; flex-shrink: 0; }
.share-btn:hover { background: var(--vp-c-brand-soft); border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); }
.log-badges { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; flex-wrap: wrap; }
.status-badge { padding: 4px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; border: 1px solid; }
.status-feat { color: #3fb950; border-color: #3fb950; background: rgba(63, 185, 80, 0.1); }
.status-fix { color: #ff5f56; border-color: #ff5f56; background: rgba(255, 95, 86, 0.1); }
.status-refactor { color: #f0883e; border-color: #f0883e; background: rgba(240, 136, 62, 0.1); }
.status-release { color: #a371f7; border-color: #a371f7; background: rgba(163, 113, 247, 0.1); }
.status-docs { color: #8b949e; border-color: #8b949e; background: rgba(139, 148, 158, 0.1); }
.log-entry blockquote { background: var(--vp-c-bg); border-left: 4px solid var(--vp-c-brand-1); padding: 16px 20px; margin: 24px 0; border-radius: 0 8px 8px 0; box-shadow: 0 2px 8px rgba(0,0,0,0.02); }
.log-entry blockquote p { margin: 0; font-family: 'Merriweather', serif; font-style: italic; font-size: 1.05rem; color: var(--vp-c-text-1); line-height: 1.6; }
.log-entry h3 { font-family: 'Inter', sans-serif; font-size: 1.1rem; font-weight: 600; color: var(--vp-c-text-1); margin-top: 32px; margin-bottom: 16px; padding-bottom: 8px; border-bottom: 1px solid var(--vp-c-divider); }
.log-entry ul { padding-left: 20px; margin-bottom: 16px; }
.log-entry li { font-family: 'Merriweather', serif; line-height: 1.7; color: var(--vp-c-text-2); margin-bottom: 8px; }
.log-entry li::marker { color: var(--vp-c-brand-1); }
.plain-words-block { background: #0d1117; border: 1px solid #30363d; border-radius: 12px; padding: 16px 20px; margin-top: 12px; color: #c9d1d9; font-family: 'JetBrains Mono', monospace; font-size: 0.95rem; }
.plain-words-block strong { color: var(--vp-c-brand-1); }
.where-block { background: var(--vp-c-brand-soft); border: 1px dashed var(--vp-c-brand-1); border-radius: 8px; padding: 16px; margin-top: 12px; color: var(--vp-c-text-1); font-size: 0.95rem; }
.log-entry-note { opacity: 0.7; font-size: 0.9em; font-style: italic; color: var(--vp-c-text-2); margin-top: 32px; text-align: right; }
</style>