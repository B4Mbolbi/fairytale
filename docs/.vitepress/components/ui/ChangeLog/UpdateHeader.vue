<!-- theme/components/UpdateHeader.vue -->
<script setup>
import { computed } from 'vue'
import { withBase } from 'vitepress'
import DevCard from './DevCard.vue'
import { changelog } from '../../../theme/data/changelog2.0.js'
import { normalizeChangelog } from '../../../theme/utils/changelog.js'

const props = defineProps({
  count: { type: Number, default: 3 }
})

const entries = computed(() =>
  normalizeChangelog(changelog).slice(0, props.count)
)

const journalLink = withBase('/pages/dev-log/changelog')
</script>

<template>
  <div class="news-feed">
    <DevCard
      v-for="entry in entries"
      :key="entry.code"
      :version="entry.card.version"
      :date="entry.card.date"
      :title="entry.card.title"
      :description="entry.card.description"
      :link="entry.card.link"
      :icon="entry.card.icon"
    />
    <p class="news-feed__more">
      <a :href="journalLink">Все обновления — в журнале событий →</a>
    </p>
  </div>
</template>

<style>
.news-feed__more { margin: 12px 0 0; text-align: center; font-size: 0.9em; }
.news-feed__more a { opacity: 0.75; text-decoration: none; }
.news-feed__more a:hover { opacity: 1; }
</style>