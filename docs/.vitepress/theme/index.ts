import DefaultTheme from 'vitepress/theme'
import EasterEgg from './EasterEgg.vue'
import type { App } from 'vue' // <-- Добавили импорт типа
import TimelineBadge from './TimelineBadge.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }: { app: App }) { // <-- Указали, что app имеет тип App
    app.component('EasterEgg', EasterEgg)
    app.component('TimelineBadge', TimelineBadge)
  }
}