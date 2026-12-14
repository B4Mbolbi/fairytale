import { defineConfig } from 'vitepress'
import { base,get_path_story_ark, get_path_glossary_person, get_path_changelog ,
get_path_behind_the_scenes
} from '../.vitepress/utils/paths.js'


export default defineConfig({
  lang: 'ru-RU',
  title: "История Атлантиды",
  description: "История для Татьяны",
  base: base, 
  
  themeConfig: {
    nav: [
      { text: '🏙 Главная', link: '/' },
      { text: '🌟 Начать читать', link: get_path_story_ark(1,1) },
      { text: '👀 За кулисами', link: get_path_behind_the_scenes() },
      { 
        text: '👭 Персонажи',
        items: [
          { text: '👭 Все герои', link: get_path_glossary_person() },
          { text: '🙍‍♀️ Татьяна', link: get_path_glossary_person("Tatyana") },
          { text: '🧑‍💻 Сергей', link: get_path_glossary_person("Sergei") }
        ]
      },
      { 
        text: '📓 Словари',
        items: [
          { text: '📓 Все словари', link: get_path_glossary_person() },
          { text: '📓 Словарь IT', link: get_path_glossary_person("it") },
          { text: '📓 Словарь Татьяны', link: get_path_glossary_person("ta") }
        ]
      },
      { text: '🔥Обновления', link: get_path_changelog() },
    ],
    
    sidebar: [
      {
        text: 'Арка 1. Знакомство и Баг в картах',
        collapsed: false,
        items: [
          { text: 'Глава 1.1. Баг в картах', link: get_path_story_ark(1,1) },
          { text: 'Глава 1.2. Начало общения', link: get_path_story_ark(1,2) },
          { text: 'Глава 1.3. Архитектура для русалки', link: get_path_story_ark(1,3) },
          { text: 'Глава 1.4. Аномалия в системе', link: get_path_story_ark(1,4) }
        ]
      },
      {
        text: 'Арка 2. Дорога на Север',
        collapsed: true,
        items: [
          { text: 'Глава 2.1. Сборы системщика', link: get_path_story_ark(2,1) },
          { text: 'Глава 2.2. Табло, пурга и «Рейс отменён»', link: get_path_story_ark(2,2) },
          { text: 'Глава 2.3. Сон, в котором пурга стихла', link: get_path_story_ark(2,3) },
          { text: 'Глава 2.4. Пробуждение в реальности', link: get_path_story_ark(2,4) },
          { text: 'Глава 2.5. Курс на Атлантиду', link: get_path_story_ark(2,5) },
        ]
      },
      {
        text: 'Арка 3. Тепло и первый подарок',
        collapsed: true,
        items: [
          { text: 'Глава 3.1. Ошибка компиляции', link: get_path_story_ark(3,1) },
          { text: 'Глава 3.2. Тепло, корицы и немного кода', link: get_path_story_ark(3,2) },
          { text: 'Глава 3.3. Мир, который нельзя задеплоить', link: get_path_story_ark(3,3) },
          { text: 'Глава 3.4. Снежинка, клей и первые слова', link: get_path_story_ark(3,4) },
          { text: 'Глава 3.5. Подарок, который нельзя задеплоить', link: get_path_story_ark(3,5) },
          { text: 'Глава 3.6. Дресс-код для архитектора', link: get_path_story_ark(3,6) },
          { text: 'Глава 3.7. Запах дома', link: get_path_story_ark(3,7) }
        ]
      },
      {
        text: 'Арка 4. Исследование краев Татьяны',
        collapsed: true,
        items: [
          { text: 'Глава 4.1. Кэш очищен', link: get_path_story_ark(4,1) },
          { text: 'Глава 4.2. Фирменный омлет и рыба', link: get_path_story_ark(4,2) },
          { text: 'Глава 4.3. После завтрака', link: get_path_story_ark(4,3) },
          { text: 'Глава 4.4. ****', link: get_path_story_ark(4,4) },
          { text: 'Глава 4.5. **** ****', link: get_path_story_ark(4,"path_none") },
          { text: 'Глава 4.6. **** ****', link: get_path_story_ark(4,"path_none") },
          { text: 'Глава 4.7. **** **** ', link: get_path_story_ark(4,"path_none") },
          { text: 'Глава 4.8. **** **** ****', link: get_path_story_ark(4,"path_none") },
          { text: 'Глава 4.9. **** **** ****', link: get_path_story_ark(4,"path_none") },
          { text: 'Глава 4.10. ****', link: get_path_story_ark(4,"path_none") },
          { text: 'Глава 4.11. **** ****', link: get_path_story_ark(4,"path_none") },
          { text: 'Глава 4.12. **** ****', link: get_path_story_ark(4,"path_none") },
          { text: 'Глава 4.13. **** ***** ***', link: get_path_story_ark(4,"path_none") }
        ]
      }
    ],
    
    socialLinks: [
      { icon: 'github', link: 'https://github.com/b4mbolbi' },
      { icon: 'telegram', link: 'https://telegram.me/b4mbolbi' }
    ],
    
    outline: {
      level: [2, 3],
      label: 'Содержание главы'
    },
    docFooter: {
      prev: 'Предыдущая глава',
      next: 'Следующая глава'
    },
    darkModeSwitchLabel: 'Тема',
    sidebarMenuLabel: 'Меню',
    returnToTopLabel: 'Наверх',
    
    // Настройки поиска (если захочешь добавить)
    search: {
      provider: 'local'
    }
  }
})