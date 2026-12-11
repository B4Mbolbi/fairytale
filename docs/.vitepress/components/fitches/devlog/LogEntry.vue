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
</script>

<template>
  <section v-for="entry in entries" :key="entry.slug" class="log-entry">
    <h2 :id="entry.slug">{{ entry.title }}</h2>

    <DevTag :date="entry.date" :code="entry.code" :link="entry.link" />
    <TimelineBadge
      :status="entry.status"
      :time="entry.time"
      :day="entry.day"
      :location="entry.location"
    />

    <blockquote v-if="entry.quote">
      <p><em>«{{ entry.quote }}»</em></p>
    </blockquote>

    <p v-if="entry.intro">{{ entry.intro }}</p>

    <div v-if="entry.whatsNewList.length">
      <h3>✨ Что нового:</h3>
      <ul><li v-for="item in entry.whatsNewList" :key="item">{{ item }}</li></ul>
    </div>

    <div v-if="entry.bugfixesList.length">
      <h3>🐛 Исправления:</h3>
      <ul><li v-for="item in entry.bugfixesList" :key="item">{{ item }}</li></ul>
    </div>

    <div v-if="entry.insightsList.length">
      <h3>👀 Инсайды:</h3>
      <ul><li v-for="item in entry.insightsList" :key="item">{{ item }}</li></ul>
    </div>

    <div v-if="entry.plainWords">
        <h3>🧩 Простыми словами</h3>
        <div v-html="entry.plainWords" />
    </div>

    <div v-if="entry.where">
      <h3>🏔️ Где это будет использовано?</h3>
      <p>{{ entry.where }}</p>
    </div>

    <div v-if="entry.html" v-html="entry.html" />

    <p v-if="entry.note" class="log-entry-note"><em>{{ entry.note }}</em></p>

    <hr />
  </section>
</template>

<style>
.log-entry blockquote { margin: 16px 0; }
.log-entry-note { opacity: 0.75; font-size: 0.9em; }
</style>