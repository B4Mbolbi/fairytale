import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Сказка о разработчике и русалке",
  description: "История для Татьяны",
  base: '/fairytale/', 
  themeConfig: {
    nav: [
      { text: 'Главная', link: '/' },

      { text: 'Начать читать', link: '/chapters/ark-1/chapter1.1' },
      { text: 'За кулисами', link: '/dockdev/behind-the-scenes' },
      { text: 'Персонажи', link: '/dockdev/characters' }, // <-- Добавь эту строку
      // { text: 'Таймлайн', link: '/dockdev/timeline' },
      { text: 'Словарь IT', link: '/dockdev/glossaryit' },
      { text: 'Словарь Татьяны', link: '/dockdev/glossaryta' },
      { text: 'Журнал Обновлений', link: '/pages/dev-log/changelog' },
       
    ],
    sidebar: [
      {
        text: 'Арка 1. Знакомство и Баг в картах',
        collapsed: false, // Эта арка будет раскрыта по умолчанию
        items: [
          { text: 'Глава 1.1. Баг в картах', link: '/chapters/ark-1/chapter1.1' },
          { text: 'Глава 1.2. Начало общения', link: '/chapters/ark-1/chapter1.2' },
          { text: 'Глава 1.3. Архитектура для русалки', link: '/chapters/ark-1/chapter1.3' },
          { text: 'Глава 1.4. Аномалия в системе', link: '/chapters/ark-1/chapter1.4' }

        ]
      },
      {
        text: 'Арка 2. Дорога на Север',
        collapsed: true, // Будет свернута, пока читатель не кликнет
        items: [
          { text: 'Глава 2.1. Сборы системщика', link: '/chapters/ark-2/chapter-2-1' },
          { text: 'Глава 2.2. Табло, пурга и «Рейс отменён»', link: '/chapters/ark-2/chapter-2-2' },
          { text: 'Глава 2.3. Сон, в котором пурга стихла', link: '/chapters/ark-2/chapter-2-3' },
          { text: 'Глава 2.4. Пробуждение в реальности', link: '/chapters/ark-2/chapter-2-4' },
          { text: 'Глава 2.5. Курс на Атлантиду', link: '/chapters/ark-2/chapter-2-5' },
        ]
      },
      {
        text: 'Арка 3. Тепло и первый подарок',
        collapsed: true,
        items: [
          { text: 'Глава 3.1. Ошибка компиляции', link: '/chapters/ark-3/chapter-3-1' },
          { text: 'Глава 3.2. Тепло, корицы и немного кода', link: '/chapters/ark-3/chapter-3-2' },
          { text: 'Глава 3.3. Мир, который нельзя задеплоить', link: '/chapters/ark-3/chapter-3-3' },
          { text: 'Глава 3.4. Снежинка, клей и первые слова', link: '/chapters/ark-3/chapter-3-4' },
          { text: 'Глава 3.5. Подарок, который нельзя задеплоить', link: '/chapters/ark-3/chapter-3-5' },
          { text: 'Глава 3.6. Дресс-код для архитектора', link: '/chapters/ark-3/chapter-3-6' },
          { text: 'Глава 3.7. Запах дома', link: '/chapters/ark-3/chapter-3-7' }
        ]
      },
      {
        text: 'Арка 4. Исследование краев Татьяны',
        collapsed: true,
        items: [
          { text: 'Глава 4.1. Кэш очищен', link: '/chapters/ark-4/chapter-4-1' },
          { text: 'Глава 4.2. Фирменный омлет и рыба с Камчатки', link: '/chapters/ark-4/chapter-4-2' }
          // Сюда будешь добавлять 4.2, 4.3 и т.д., когда мы их напишем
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