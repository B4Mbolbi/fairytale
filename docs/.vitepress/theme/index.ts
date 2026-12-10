import DefaultTheme from 'vitepress/theme'
import EasterEgg from '../components/EasterEgg.vue'
import type { App } from 'vue' // <-- Добавили импорт типа
import NewsCard from '../components/NewsCard.vue' // <-- Импорт
import TimelineBadge from '../components/TimelineBadge.vue'
import DevTag from '../components/DevTag.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }: { app: App }) { // <-- Указали, что app имеет тип App
    app.component('EasterEgg', EasterEgg)
    app.component('TimelineBadge', TimelineBadge)
    app.component('NewsCard', NewsCard) // <-- Регистрация
    app.component('DevTag', DevTag)
  }
}