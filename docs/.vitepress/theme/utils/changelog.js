// utils/changelog.js

const MONTHS = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
]

const CATEGORY_ICON = {
  feat: '✨',
  fix: '🐛',
  refactor: '🧩',
  release: '🔥',
  docs: '📝',
}

const CATEGORY_STATUS = {
  feat: 'В разработке',
  fix: 'Хотфикс',
  refactor: 'Рефакторинг',
  release: 'Релиз',
  docs: 'Документация',
}

/** '2026-12-13' -> '13 декабря 2026' */
export function formatDay(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

/** 'Зимняя Атлантида: Глобальный редизайн' -> 'зимняя-атлантида-глобальный-редизайн' */
export function slugify(title) {
  return title
    .toLowerCase()
    .replace(/\(.*?\)/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
}

/** 'feat' + 'winter-atlantis-redesign' -> 'feat-winter-atlantis-redesign' */
export function buildCode(e) {
  return `${e.category}-${e.scope}`
}

/** '/fairytale/pages/dev-log/changelog#slug' */
export function buildLink(e, base = '/fairytale/pages/dev-log/changelog') {
  return `${base}#${slugify(e.title)}`
}

export function formatVersion(v) {
  return v.startsWith('v') ? v : `v${v}`
}

/** Нормализация одной записи */
export function normalizeEntry(e) {
  const code = buildCode(e)
  const day = formatDay(e.date)
  const link = buildLink(e)
  const version = formatVersion(e.version)
  const icon = e.icon ?? CATEGORY_ICON[e.category] ?? '📝'
  const status = e.status ?? CATEGORY_STATUS[e.category] ?? 'Обновление'

  return {
    ...e,
    code,
    day,
    link,
    version,
    icon,
    status,
    slug: slugify(e.title),
    // карточка для главной — генерируется автоматически
    card: {
      version,
      date: day,
      title: e.title,
      description: e.summary,
      link,
      icon,
    },
  }
}

/** Нормализация всего журнала + сортировка (новые сверху) */
export function normalizeChangelog(entries) {
  return entries
    .map(normalizeEntry)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
}