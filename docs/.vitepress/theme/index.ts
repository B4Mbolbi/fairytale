import DefaultTheme from 'vitepress/theme'
import './css/custom.css' // <-- Добавь эту строку

import type { App } from 'vue'
import { h } from 'vue'

// ИМПОРТИРУЕМ ВСЁ ИЗ НАШЕЙ ФАБРИКИ
import * as Components from '../components/index'




export default {
  extends: DefaultTheme,
  enhanceApp({ app }: { app: App }) {

    // Регистрируем компоненты для использования в Markdown
    app.component('Warning', Components.Warning)
    app.component('Error', Components.Error)
    app.component('Fatal', Components.Fatal)
    app.component('Info', Components.Info)
    app.component('Debug', Components.Debug)
    app.component('Alert', Components.Alert)
    app.component('System', Components.System)
    app.component('Success', Components.Success)
    app.component('Console', Components.Console)
    // app.component('DevBlock', Components.DevBlock)
    // app.component('DevTag', Components.DevTag)
    // app.component('TimeLine',  Components.TimeLine)
    // app.component("LogEntry",Components.LogEntry)

    // app.component('EasterEgg', Components.Easter)
    // app.component('Code', Components.Code)
    // app.component('Easter', Components.Easter)
    // app.component('Term', Components.Term)
    // app.component('GlossaryList', Components.GlossaryList)
    // app.component('TypewriterLogs', Components.TypewriterLogs)

    // app.component('AmbientBlock', Components.AmbientBlock)
    // app.component('SfxBlock', Components.SfxBlock)
    // app.component('MusicCue', Components.MusicCue)
    // app.component('VolumeCue', Components.VolumeCue)
    // app.component('SoundMarker', Components.TextCue) // Переименуем компонент для удобства использования в Markdown
  },
}