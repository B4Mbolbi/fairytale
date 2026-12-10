<script setup>
import DefaultTheme from 'vitepress/theme'
import MusicPlayer from './MusicPlayer.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #layout-bottom>
      <MusicPlayer />
    </template>
  </Layout>
</template>