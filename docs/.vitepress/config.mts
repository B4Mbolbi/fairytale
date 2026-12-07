import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Сказка о разработчике и русалке",
  description: "История для Татьяны",
  base: '/fairytale/', // Указал твою папку
  themeConfig: {
    nav: [
      { text: 'Главная', link: '/' },
      { text: 'Начать читать', link: '/chapters/chapter-1' }
    ],
    sidebar: [
      {
        text: 'Главы',
        items: [
          { text: 'Глава 1. Баг в картах', link: '/chapters/chapter-1' },
          { text: 'Глава 2. Дорога к русалке', link: '/chapters/chapter-2' },
          { text: 'Глава 3. Вертолёт, пурга и синяя дверь', link: '/chapters/chapter-3' },
          { text: 'Глава 4. Море в коробочке', link: '/chapters/chapter-4' },
          { text: 'Глава 5. Прогулка по краю русалки', link: '/chapters/chapter-5' },
          { text: 'Глава 6. Зимнее зеркало Севера', link: '/chapters/chapter-6' },
          { text: 'Глава 7. Пряник-Мутант и возвращение в тепло', link: '/chapters/chapter-7' },
          { text: 'Глава 8. Посылка в IT-отдел и разговоры под снег', link: '/chapters/chapter-8' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/b4mbolbi' } // потом поменяешь на свой
    ]
  }
})