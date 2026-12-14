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
  gap: 20px;
  padding: 20px;
  background: linear-gradient(135deg, var(--vp-c-bg-soft), var(--vp-c-bg-alt));
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px; /* Скругленные углы */
  margin-bottom: 16px;
  text-decoration: none !important;
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;
}

/* Эффект свечения при наведении */
.news-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  border-radius: 16px;
  padding: 2px;
  background: linear-gradient(135deg, var(--vp-c-brand-1), transparent);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.4s;
  pointer-events: none;
}

.news-card:hover::before {
  opacity: 1;
}

.news-card:hover {
  transform: translateY(-4px) scale(1.01);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
  background: var(--vp-c-bg-alt);
}

.news-icon {
  font-size: 2rem;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  background: var(--vp-c-brand-soft);
  border-radius: 16px;
  border: 1px solid var(--vp-c-brand-1);
  box-shadow: 0 0 15px var(--vp-c-brand-soft);
}

.news-content {
  flex-grow: 1;
}

.news-meta {
  font-size: 0.75rem;
  color: var(--vp-c-brand-1);
  display: flex;
  gap: 12px;
  margin-bottom: 6px;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 700;
}

.news-title {
  margin: 0 0 8px 0;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.news-desc {
  margin: 0;
  font-size: 0.95rem;
  color: var(--vp-c-text-2);
  line-height: 1.5;
}

.news-arrow {
  font-size: 1.5rem;
  color: var(--vp-c-brand-1);
  flex-shrink: 0;
  transition: transform 0.3s;
}

.news-card:hover .news-arrow {
  transform: translateX(8px);
}

@media (max-width: 600px) {
  .news-card { flex-direction: column; text-align: center; }
  .news-arrow { display: none; }
}
</style>