// ============================================
// ЕДИНЫЙ РЕЕСТР КОМПОНЕНТОВ (Path Factory)
// ============================================

// 1. UI Console (Интерфейс, Блоки разработчика)

// Errors
export { default as Error }  from './ui/Console/errors/Error.vue'
export { default as Fatal }  from './ui/Console/errors/Fatal.vue'
export { default as Warning } from './ui/Console/errors/Warning.vue'

// Messages
export { default as Info }   from './ui/Console/messages/Info.vue'
export { default as Debug }  from './ui/Console/messages/Debug.vue'
export { default as Alert }  from './ui/Console/messages/Alert.vue'
export { default as Success } from './ui/Console/messages/Success.vue'
export { default as System }     from './ui/Console/messages/System.vue'

// Console
export { default as Console } from './ui/Console/Console.vue'


// 2. Audio (Звуковая система)
export { default as ClickSfx } from './audio/ClickSfx.vue'
export { default as ScrollSfx } from './audio/ScrollSfx.vue'
export { default as ChannelVolume } from './audio/ChannelVolume.vue'
export { default as AudioZone } from './audio/AudioZone.vue'

// 3 dev log

export { default as DevCard } from './ui/ChangeLog/DevCard.vue'
export { default as DevTag } from './ui/ChangeLog/DevTag.vue'
export { default as LogEntry } from './ui/ChangeLog/LogEntry.vue'
export { default as UpdaterHeader } from './ui/ChangeLog/UpdateHeader.vue'

// // 2. VISUAL (Визуальные эффекты)
export { default as ChristmasLights } from './content/visual/ChristmasLights.vue'
// export { default as TypewriterLogs } from './content/visual/TypewriterLogs.vue'

// 3. CONTENT (Попапы, пасхалки, термины)
export { default as Easter } from './content/popup/Easter.vue'
export { default as Code } from './content/popup/Code.vue'
export { default as Term } from './content/popup/Term.vue'
export { default as Timeline } from "./ui/TimeLine/TimeLine.vue"
// // 4. AUDIO (Звуковая система)
// export { default as AmbientBlock } from './audio/fone_audio/AmbientBlock.vue'
// export { default as SfxBlock } from './audio/fone_audio_first_plan/SfxBlock.vue'
// export { default as MusicCue } from './audio/fone_settings/MusicCue.vue'
// export { default as VolumeCue } from './audio/fone_settings/VolumeCue.vue'
// export { default as TextCue } from './audio/fone_marker/TextCue.vue'