import DefaultTheme from 'vitepress/theme'
import '../theme/css/custom.css' // <-- Добавь эту строку

import type { App } from 'vue'
import { h } from 'vue'



// Импорты компонентов
// Визуальная составляющая для отображения персонажей
import ChristmasLights from '../components/visual/ChristmasLights.vue'


// Компоненты отображения информаци от разработчика
import DevBlock from '../components/fitches/devlog/DevBlock.vue'
import DevTag from '../components/fitches/devlog/DevTag.vue'
import TimeLine from '../components/fitches/devlog/TimeLine.vue'
import LogEntry from '../components/fitches/devlog/LogEntry.vue'

//Фичи для текста
import EasterEgg from '../components/fitches/EasterEgg.vue'
import Code from '../components/popups/Code.vue'
import Easter from '../components/popups/Easter.vue'
import Term from '../components/popups/Term.vue'
import GlossaryList from '../components/glossary/GlossaryList.vue'



// Аудио
import AmbientBlock from '../components/music/AmbientNew/AmbientBlock.vue'
import SfxBlock from '../components/music/AmbientNew/SfxBlock.vue'
import MusicCue from '../components/music/AmbientNew/MusicCue.vue'
import VolumeCue from '../components/music/AmbientNew/VolumeCue.vue'
import SoundMarker from '../components/music/AmbientNew/TextCue.vue'
import TypewriterLogs from '../components/visual/TypewriterLogs.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }: { app: App }) {

    // Регистрируем компоненты для использования в Markdown
    app.component('ChristmasLights', ChristmasLights)
    app.component('DevBlock', DevBlock)
    app.component('DevTag', DevTag)
    app.component('TimeLine',  TimeLine)
    app.component("LogEntry",LogEntry)

    app.component('EasterEgg', EasterEgg)
    app.component('Code', Code)
    app.component('Easter', Easter)
    app.component('Term', Term)
    app.component('GlossaryList', GlossaryList)
    app.component('TypewriterLogs', TypewriterLogs)
    app.component('AmbientBlock', AmbientBlock)
    app.component('SfxBlock', SfxBlock)
    app.component('MusicCue', MusicCue)
    app.component('VolumeCue', VolumeCue)
    app.component('SoundMarker', SoundMarker)
  },
}