// ============================================
// ЕДИНЫЙ РЕЕСТР КОМПОНЕНТОВ (Path Factory)
// ============================================

// 1. UI (Интерфейс, Блоки разработчика)
export { default as DevBlock } from './ui/DevBlock.vue'
export { default as DevTag } from './ui/DevTag.vue'
export { default as TimeLine } from './ui/TimeLine.vue'
export { default as LogEntry } from './ui/LogEntry.vue'
export { default as GlossaryList } from './ui/GlossaryList.vue'

// 2. VISUAL (Визуальные эффекты)
export { default as ChristmasLights } from './content/visual/ChristmasLights.vue'
export { default as TypewriterLogs } from './content/visual/TypewriterLogs.vue'

// 3. CONTENT (Попапы, пасхалки, термины)
export { default as Easter } from './content/popup/Easter.vue'
export { default as Code } from './content/popup/Code.vue'
export { default as Term } from './content/popup/Term.vue'

// 4. AUDIO (Звуковая система)
export { default as AmbientBlock } from './audio/AmbientNew/AmbientBlock.vue'
export { default as SfxBlock } from './audio/AmbientNew/SfxBlock.vue'
export { default as MusicCue } from './audio/AmbientNew/MusicCue.vue'
export { default as VolumeCue } from './audio/AmbientNew/VolumeCue.vue'
export { default as TextCue } from './audio/AmbientNew/TextCue.vue'