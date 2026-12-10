<template>
  <a :href="link" class="news-card">
    <div class="news-icon">{{ icon }}</div>
    <div class="news-content">
      <div class="news-meta">
        <span class="news-version">{{ version }}</span>
        <span class="news-date">{{ date }}</span>
      </div>
      <h3 class="news-title">{{ title }}</h3>
      <p class="news-desc">{{ description }}</p>
    </div>
    <div class="news-arrow">→</div>
  </a>
</template>

<script setup>
defineProps({
  version: { type: String, required: true },
  date: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  link: { type: String, required: true },
  icon: { type: String, default: '🚀' }
})
</script>

<style scoped>
.news-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  margin-bottom: 16px;
  text-decoration: none !important;
  transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
  box-shadow: 0 2px 8px rgba(0,0,0,0.02);
}

.news-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0,0,0,0.08);
  border-color: var(--vp-c-brand-1);
}

.news-icon {
  font-size: 2rem;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  background: var(--vp-c-bg);
  border-radius: 50%;
  border: 1px solid var(--vp-c-divider);
}

.news-content {
  flex-grow: 1;
}

.news-meta {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  display: flex;
  gap: 12px;
  margin-bottom: 4px;
}

.news-version {
  font-weight: 700;
  color: var(--vp-c-brand-1);
  letter-spacing: 0.5px;
}

.news-title {
  margin: 0 0 4px 0;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.news-desc {
  margin: 0;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
  line-height: 1.4;
}

.news-arrow {
  font-size: 1.5rem;
  color: var(--vp-c-brand-1);
  flex-shrink: 0;
  transition: transform 0.2s;
}

.news-card:hover .news-arrow {
  transform: translateX(4px);
}

@media (max-width: 600px) {
  .news-card {
    flex-direction: column;
    text-align: center;
    padding: 16px;
  }
  .news-arrow {
    display: none;
  }
  .news-meta {
    justify-content: center;
  }
}
</style>