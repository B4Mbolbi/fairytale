// // docs/story/ark4/audio-4-3-1.js
// export const audioPalette = {
//   // Фоновые звуки
//   ambient: {
// ,
//     stress: { 
//       src: '/fairytale/music/ark4/глава3/стресс_фон.mp3', 
//       title: 'Где-то страхи', 
//       gain: 0.08 
//     }
//   },
  
//   // Звуки переднего плана (Кухня)
//   kitchen: {
//     kettle: { src: '/fairytale/music/ark4/глава3/чайник.mp3', title: 'чайник', gain: 0.03 },
//     plates: { src: '/fairytale/music/ark4/глава3/тарелки.mp3', title: 'посуда', gain: 0.04 },
//     floor:  { src: '/fairytale/music/ark4/глава3/скрип_пола.mp3', title: 'скрип пола', gain: 0.06 }
//   },

//   // Короткие звуки (One-shots / SoundMarkers)
//   cues: {

//   }
// }


// theme/chapters/ark4/audio/audio-4-3-1.js — дополненная версия
import { shared } from './shared.js'

export const audio = {
  ambient: {
    morning: { 
      src: '/fairytale/music/ark4/глава3/morning_calm.mp3', 
      title: 'Утренняя тишина', 
      gain: 0.07 
    },
    stress: { 
      src: '/fairytale/music/ark4/глава3/стресс_фон.mp3', 
      title: 'Где-то страхи', 
      gain: 0.1 
    },
    wind: { 
      src: '/fairytale/music/ark4/глава3/ветер.mp3',
      title: 'Порыв северного ветра в лицо', 
      gain: 0.1 
    }
  },
  sfx: {
    kitchen: {
      kettle: { src: '/fairytale/music/ark4/глава3/чайник.mp3', title: 'чайник', gain: 0.03 },
      plates: { src: '/fairytale/music/ark4/глава3/тарелки.mp3', title: 'посуда', gain: 0.04 },
      floor:  { src: '/fairytale/music/ark4/глава3/скрип_пола.mp3', title: 'скрип пола', gain: 0.06 }
    },
    console: shared.console
  },
  cues: { 
    tension: '/fairytale/music/ark4/глава3/напряженка.mp3',
    danger:  '/fairytale/music/ark4/глава3/опасность.mp3',
    crypt:   '/fairytale/music/ark4/глава3/крип1.mp3',
    door:    '/fairytale/music/ark4/глава3/дверь.mp3',
    bell:    '/fairytale/music/ark4/глава3/колокольчик.mp3',
    laugh:   '/fairytale/music/ark4/глава3/смех.mp3',
    wind:    '/fairytale/music/ark4/глава3/ветер.mp3'
  }
  
}

export const images = {
  // путь держите здесь, если в 4.3 появятся пасхалки с картинками
}
