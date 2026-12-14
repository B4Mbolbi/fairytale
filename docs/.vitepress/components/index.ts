// ============================================
// ЕДИНЫЙ РЕЕСТР КОМПОНЕНТОВ (Path Factory)
// ============================================

// 1. UI Console (Интерфейс, Блоки разработчика)
// Errors
export { default as Error }  from './ui/Console/errors/Error.vue'
export { default as Fatal }  from './ui/Console/errors/Fatal.vue'
export { default as Warning } from './ui/Console/errors/Warning.vue'

// messages
export { default as Info }   from './ui/Console/messages/Info.vue'
export { default as Debug }  from './ui/Console/messages/Debug.vue'
export { default as Alert }  from './ui/Console/messages/Alert.vue'
export { default as Success } from './ui/Console/messages/Success.vue'
export { default as System }     from './ui/Console/messages/System.vue'
// console
export { default as Console } from './ui/Console/Console.vue'


// // 2. VISUAL (Визуальные эффекты)
// export { default as ChristmasLights } from './content/visual/ChristmasLights.vue'
// export { default as TypewriterLogs } from './content/visual/TypewriterLogs.vue'

// // 3. CONTENT (Попапы, пасхалки, термины)
// export { default as Easter } from './content/popup/Easter.vue'
// export { default as Code } from './content/popup/Code.vue'
// export { default as Term } from './content/popup/Term.vue'

// // 4. AUDIO (Звуковая система)
// export { default as AmbientBlock } from './audio/fone_audio/AmbientBlock.vue'
// export { default as SfxBlock } from './audio/fone_audio_first_plan/SfxBlock.vue'
// export { default as MusicCue } from './audio/fone_settings/MusicCue.vue'
// export { default as VolumeCue } from './audio/fone_settings/VolumeCue.vue'
// export { default as TextCue } from './audio/fone_marker/TextCue.vue'