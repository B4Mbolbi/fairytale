# Music / AmbientNew — README (новая версия)

Двухплановая аудиосистема: фоновая атмосфера и звуки переднего плана играют независимо, поверх друг друга. Точечные триггеры, ручные клик-плееры и управление громкостью — отдельными компонентами.

## Архитектура

```
┌────────────────────────────────────────────────────────────┐
│                     Аудиоконтекст                           │
│                                                             │
│  Шина ambient  ← AudioZone bus="ambient" (фон главы)       │
│  Шина sfx      ← AudioZone bus="sfx"     (передний план)   │
│                  ScrollSfx                 (точечные SFX)  │
│                  ClickSfx                  (ручной клик)   │
│                                                             │
│  ChannelVolume → управляет громкостью любой шины            │
└────────────────────────────────────────────────────────────┘
```

## Компоненты

| Компонент | Роль | Шина |
|-----------|------|------|
| [AudioZone](./README-AudioZone.md) | Авто-зона: фон или передний план, кроссфейд слоёв | `ambient` / `sfx` |
| [ScrollSfx](./README-ScrollSfx.md) | Одноразовый SFX по скроллу + ducking + опц. подсветка текста | `sfx` |
| [ClickSfx](./README-ClickSfx.md) | Ручной клик-плеер (микс или луп) | `sfx` |
| [ChannelVolume](./README-ChannelVolume.md) | Плавная смена громкости шины по скроллу | любая |

## Базовый шаблон главы

```vue
<!-- Фон главы: звучит с самого верха -->
<AudioZone bus="ambient" title="Пурга" :sounds="[
  { src: '/music/wind.mp3', title: 'Ветер' },
  { src: '/music/snow.mp3', title: 'Снег' }
]" />

<!-- Текст главы... -->

<!-- Звук сцены: зазвучит, когда читатель долистает -->
<AudioZone bus="sfx" title="Сковородка" :sounds="[
  { src: '/music/sizzle.mp3', title: 'Шкворчание' }
]" />

<!-- Точечный сигнал (невидимый триггер) -->
<ScrollSfx src="/music/stomp.mp3" />

<!-- Тот же триггер, но с подсветкой текста -->
<ScrollSfx src="/music/magic.mp3" effect="glow">
  Магия возникла из ниоткуда
</ScrollSfx>

<!-- Ручной клик-плеер: играет только по клику -->
<ClickSfx title="Дождь" loop :sounds="[
  { src: '/music/rain.mp3', title: 'Дождь' }
]" />

<!-- Приглушить фон для тихой сцены -->
<ChannelVolume channel="ambient" :gain="0.1" />
```

## Правила

- **AudioZone bus="ambient"** — один на главу (фоновая атмосфера)
- **AudioZone bus="sfx"** — сколько угодно (звуки конкретных сцен; без фолбэка на первую зону)
- **ScrollSfx** — точечные события (стук, сигнал, хлопок); со слотом — ещё и подсветка текста
- **ClickSfx** — ручной режим: играет только по клику, все звуки сразу (авторский микс); `loop` — вечный луп
- **ChannelVolume** — плавная смена громкости в нужный момент
- Все авто-зоны кроссфейдятся при прокрутке
- `ScrollSfx` срабатывает один раз на странице и умеет приглушать `ambient`/`music` через `duck`

## Что изменилось относительно старой версии

| Было | Стало | Почему |
|---|---|---|
| `AmbientBlock` + `SfxBlock` | `AudioZone` с пропом `bus` | Один код, разница только в шине и фолбэке |
| `MusicCue` | `ScrollSfx` (без слота) | Честное имя: это не музыка, а точечный SFX |
| `TextCue` | `ScrollSfx` (со слотом + `effect`) | Тот же код, без копипасты |
| `manual`-режим блоков | `ClickSfx` | Отдельная ответственность, нет флагов в авто-зоне |
| `VolumeCue` | `ChannelVolume` | Уточнено имя; добавлен проп `threshold` |

## Миграция

```diff
- <AmbientBlock title="Пурга" :sounds="..." />
+ <AudioZone bus="ambient" title="Пурга" :sounds="..." />

- <SfxBlock title="Сковородка" :sounds="..." />
+ <AudioZone bus="sfx" title="Сковородка" :sounds="..." />

- <MusicCue src="/music/stomp.mp3" />
+ <ScrollSfx src="/music/stomp.mp3" />

- <TextCue src="/music/magic.mp3">Магия...</TextCue>
+ <ScrollSfx src="/music/magic.mp3">Магия...</ScrollSfx>

- <AmbientBlock title="Дождь" manual loop :sounds="..." />
+ <ClickSfx title="Дождь" loop :sounds="..." />

- <VolumeCue :gain="0.1" />
+ <ChannelVolume channel="ambient" :gain="0.1" />
```

## Ссылки на README компонентов

- [README-AudioZone.md](./README-AudioZone.md)
- [README-ScrollSfx.md](./README-ScrollSfx.md)
- [README-ClickSfx.md](./README-ClickSfx.md)
- [README-ChannelVolume.md](./README-ChannelVolume.md)

> Старые README (`README-AmbientBlock.md`, `README-SfxBlock.md`, `README-MusicCue.md`, `README-TextCue.md`, `README-VolumeCue.md`) можно удалить после миграции или оставить с пометкой `deprecated`.