<template>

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

</script>