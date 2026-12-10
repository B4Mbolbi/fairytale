import DefaultTheme from 'vitepress/theme'
import type { App } from 'vue'
import { h } from 'vue' // <-- Важно для рендера Layout

// Импорты компонентов
import EasterEgg from '../components/EasterEgg.vue'
import NewsCard from '../components/NewsCard.vue'
import TimelineBadge from '../components/TimelineBadge.vue'
import DevTag from '../components/DevTag.vue'
import StoryPlayer from '../components/music/StoryPlayer.vue'
import MusicBlock from '../components/music/MusicBlock.vue'
import MusicPlayer from '../components/music/MusicPlayer.vue'
import TrackINfo from '../components/music/TrackInfo.vue'
import Code from '../components/popups/Code.vue'
import Easter from '../components/popups/Easter.vue'
import Term from '../components/popups/Term.vue'





export default {
  extends: DefaultTheme,
  // Вот здесь мы подключаем глобальную кнопку музыки
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'layout-bottom': () => h(MusicPlayer)
    })
  },
  enhanceApp({ app }: { app: App }) {

    // Регистрируем компоненты для использования в Markdown
    app.component('EasterEgg', EasterEgg)
    app.component('TimelineBadge', TimelineBadge)
    app.component('NewsCard', NewsCard)
    app.component('DevTag', DevTag)
    app.component('StoryPlayer', StoryPlayer)
    app.component('MusicBlock', MusicBlock)
    // MusicPlayer регистрировать через app.component не обязательно, 
    // так как он уже вызывается в Layout, но можно оставить для порядка
    app.component('MusicPlayer', MusicPlayer)
    app.component('TrackInfo', TrackINfo)
    app.component('Code', Code)
    app.component('Easter', Easter)
    app.component('Term', Term)
  }
}