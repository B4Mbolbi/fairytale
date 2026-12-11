<!-- <template>

<NewsCard v-for="entry in entries"
  :version= "entry.version"
  :date="entry.date"
  :title="entry.title"
  :description="entry.description"
  :link="entry.link"
  :icon="entry.icon"
/>

</template>

<script setup>
import { computed } from 'vue'
import NewsCard from './DevCard.vue';
import { changelog } from '../../../data/changelog.js'

const entries = computed(() =>
  changelog
    .filter((entry) => entry.thisNewsCard)
    .map((entry) => ({
      ...entry,
      ...entry.thisNewsCard,        // version, date, description, link, icon
      title: entry.title            // заголовок берём из записи, а не из карточки
    }))
)

</script> -->

<script setup>
import { computed } from 'vue'
import { withBase } from 'vitepress'
import NewsCard from './DevCard.vue';
import { changelog } from '../../../data/changelog.js'

// Сколько последних новостей показывать (по умолчанию — 3)
const props = defineProps({
  count: { type: Number, default: 3 }
})

const entries = computed(() =>
  changelog
    .filter((entry) => entry.thisNewsCard)
    .slice(0, props.count)
    .map((entry) => ({
      ...entry,
      ...entry.thisNewsCard,        // version, date, description, link, icon
      title: entry.title            // заголовок берём из записи, а не из карточки
    }))
)

// withBase — чтобы ссылка работала и локально, и на GitHub Pages
const journalLink = withBase('/pages/dev-log/changelog')
</script>

<template>
  <div class="news-feed">
    <NewsCard
      v-for="entry in entries"
      :key="entry.code"
      :version="entry.version"
      :date="entry.date"
      :title="entry.title"
      :description="entry.description"
      :link="entry.link"
      :icon="entry.icon"
    />

    <p class="news-feed__more">
      <a :href="journalLink">Все обновления — в журнале событий →</a>
    </p>
  </div>
</template>

<style>
.news-feed__more {
  margin: 12px 0 0;
  text-align: center;
  font-size: 0.9em;
}
.news-feed__more a {
  opacity: 0.75;
  text-decoration: none;
}
.news-feed__more a:hover {
  opacity: 1;
}
</style>