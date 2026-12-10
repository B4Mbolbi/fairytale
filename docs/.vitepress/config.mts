import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Сказка о разработчике и русалке",
  description: "История для Татьяны",
  base: '/fairytale/', 
  themeConfig: {
    nav: [
      { text: 'Главная', link: '/' },
      { text: 'Начать читать', link: '/story/ark1/1' },
      { text: 'За кулисами', link: '/pages/meta/behind-the-scenes' },
      { 
        text: 'Персонажи',
        items:[
          { text: 'Все герои', link: '/pages/persons/' }, // Ведет на наш хаб
          { text: 'Татьяна', link: '/pages/persons/Tatyana' },
          { text: 'Сергей', link: '/pages/persons/Sergei' }
        ]
      },
      { text: 'Словарь IT', link: '/pages/guide/glossaryit' },
      { text: 'Словарь Татьяны', link: '/pages/guide/glossaryta' },
      { text: 'Обновления', link: '/pages/dev-log/changelog' },
       
    ],
    sidebar: [
      {
        text: 'Арка 1. Знакомство и Баг в картах',
        collapsed: false,
        items: [
          { text: 'Глава 1.1. Баг в картах', link: '/story/ark1/1' },
          { text: 'Глава 1.2. Начало общения', link: '/story/ark1/2' },
          { text: 'Глава 1.3. Архитектура для русалки', link: '/story/ark1/3' },
          { text: 'Глава 1.4. Аномалия в системе', link: '/story/ark1/4' }
        ]
      },
      {
        text: 'Арка 2. Дорога на Север',
        collapsed: true, // Будет свернута, пока читатель не кликнет
        items: [
          { text: 'Глава 2.1. Сборы системщика', link: '/story/ark2/1' },
          { text: 'Глава 2.2. Табло, пурга и «Рейс отменён»', link: '/story/ark2/2' },
          { text: 'Глава 2.3. Сон, в котором пурга стихла', link: '/story/ark2/3' },
          { text: 'Глава 2.4. Пробуждение в реальности', link: '/story/ark2/4' },
          { text: 'Глава 2.5. Курс на Атлантиду', link: '/story/ark2/5' },
        ]
      },
      {
        text: 'Арка 3. Тепло и первый подарок',
        collapsed: true,
        items: [
          { text: 'Глава 3.1. Ошибка компиляции', link: '/story/ark3/1' },
          { text: 'Глава 3.2. Тепло, корицы и немного кода', link: '/story/ark3/2' },
          { text: 'Глава 3.3. Мир, который нельзя задеплоить', link: '/story/ark3/3' },
          { text: 'Глава 3.4. Снежинка, клей и первые слова', link: '/story/ark3/4' },
          { text: 'Глава 3.5. Подарок, который нельзя задеплоить', link: '/story/ark3/5' },
          { text: 'Глава 3.6. Дресс-код для архитектора', link: '/story/ark3/6' },
          { text: 'Глава 3.7. Запах дома', link: '/story/ark3/7' }
        ]
      },
      {
        text: 'Арка 4. Исследование краев Татьяны',
        collapsed: true,
        items: [
          { text: 'Глава 4.1. "Что то про кеш"', link: '/story/ark4/path_none' },
          { text: 'Глава 4.2. "Тут будет тепло"', link: '/story/ark4/path_none' },
          { text: 'Глава 4.3. "Горяченького захотелось"', link: '/story/ark4/path_none' },
          { text: 'Глава 4.4. "Тут будут песни"', link: '/story/ark4/path_none' },
          { text: 'Глава 4.5. "Будет что то про сбои"', link: '/story/ark4/path_none' },
          { text: 'Глава 4.6. "Тут персонажи перезагрузятся"', link: '/story/ark4/path_none' },
          { text: 'Глава 4.7. "тут релакс"', link: '/story/ark4/path_none' },
          { text: 'Глава 4.8. "Тут будет что то"', link: '/story/ark4/path_none' },
          { text: 'Глава 4.9. "Тут будет что то"', link: '/story/ark4/path_none' },
          { text: 'Глава 4.10. "Тут он старается"', link: '/story/ark4/path_none' },
          { text: 'Глава 4.11. "Тут вообще бум"', link: '/story/ark4/path_none' },
          { text: 'Глава 4.12. "И тут будет что то"', link: '/story/ark4/path_none' },
          { text: 'Глава 4.13. "Конец чего то и начало"', link: '/story/ark4/path_none' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/b4mbolbi' },
      { icon: 'telegram', link: 'https://telegram.me/b4mbolbi' }
    ],
    outline: {
      level: [2, 3], // Показывать подзаголовки справа (On this page)
      label: 'Содержание главы'
    },
    docFooter: {
      prev: 'Предыдущая глава',
      next: 'Следующая глава'
    },
    darkModeSwitchLabel: 'Тема',
    sidebarMenuLabel: 'Меню',
    returnToTopLabel: 'Наверх'
  }
})