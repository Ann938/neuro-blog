// Контент блога. Тексты и картинки — из макета Figma «Блоги».
window.BLOG = (function () {
  const RUBRICS = [
    { slug: 'osnovy', name: 'Основы' },
    { slug: 'prompty', name: 'Промпты' },
    { slug: 'modeli', name: 'Модели' },
    { slug: 'izobrazheniya', name: 'Изображения' },
    { slug: 'dlya-raboty', name: 'Для работы' },
    { slug: 'novosti', name: 'Новости' },
  ];

  // rubric — основная рубрика (её показываем на карточке), extra — дополнительные
  const BASE = [
    { title: 'С чего начать, если вы никогда не пользовались ИИ', rubric: 'Основы', img: 'img/t-a10.jpg' },
    { title: 'Как выбрать нейросеть под свою задачу', rubric: 'Основы', img: 'img/t-a11.jpg' },
    { title: 'Что такое генеративный ИИ и как он создаёт тексты, картинки и музыку', rubric: 'Основы', img: 'img/t-a12.jpg' },
    { title: 'Как проверить факты в ответе нейросети', rubric: 'Основы', img: 'img/t-a20.jpg' },
    { title: 'Какие данные лучше не отправлять в ИИ-чат', rubric: 'Основы', img: 'img/t-a21.jpg' },
    { title: 'Как дать ИИ контекст и получить точный ответ', rubric: 'Промпты', img: 'img/t-a22.jpg' },
    { title: '7 промптов для писем и рабочих сообщений', rubric: 'Промпты', extra: ['Для работы'], img: 'img/t-b00.jpg' },
    { title: 'Как попросить ИИ пересказать длинный текст', rubric: 'Промпты', img: 'img/t-b01.jpg' },
    { title: 'Как использовать ИИ в повседневной жизни', rubric: 'Основы', extra: ['Для работы'], img: 'img/laptop.png', pos: '62% center' },
    { title: 'Как составить промпт для генерации картинок', rubric: 'Промпты', extra: ['Изображения'], img: 'img/t-b02.jpg' },
    { title: 'Как улучшить ответ ИИ с помощью уточнений', rubric: 'Промпты', img: 'img/t-b10.jpg' },
    { title: 'Как использовать ChatGPT для работы с текстом', rubric: 'Модели', extra: ['Для работы'], img: 'img/t-b11.jpg' },
    { title: 'Как работать с большими документами в Claude', rubric: 'Модели', extra: ['Для работы'], img: 'img/t-b12.jpg' },
    { title: 'Как Gemini помогает работать с текстом и картинками', rubric: 'Модели', extra: ['Изображения'], img: 'img/t-b20.jpg' },
    { title: 'Как решать логические задачи с DeepSeek', rubric: 'Модели', extra: ['Новости'], img: 'img/t-b21.jpg' },
    { title: 'Как написать промпт, чтобы ИИ понял задачу', rubric: 'Промпты', img: 'img/t-a00.jpg' },
    { title: 'Как превратить текстовое описание в иллюстрацию', rubric: 'Изображения', img: 'img/t-a01.jpg' },
    { title: 'ChatGPT, Claude и Gemini. Чем отличаются модели', rubric: 'Модели', extra: ['Новости'], img: 'img/t-a02.jpg' },
  ];

  // Демо-лента: в макете 13 страниц по 16 статей, повторяем базовый набор
  const ARTICLES = [];
  for (let i = 0; i < 200; i++) {
    const b = BASE[i % BASE.length];
    ARTICLES.push(Object.assign({ id: i, date: '2 декабря 2024', views: '999', rating: '4,9' }, b));
  }

  const byTitle = (t) => ARTICLES.find((a) => a.title === t);

  return {
    RUBRICS,
    ARTICLES,
    // Главная: разделы по рубрикам, по 5 карточек
    SECTIONS: [
      { rubric: 'Основы', items: [0, 1, 2, 3, 4] },
      { rubric: 'Промпты', items: [5, 6, 7, 9, 10] },
      { rubric: 'Модели', items: [11, 12, 13, 14, 17] },
    ],
    POPULAR: [15, 16, 17, 0, 6, 11],
    byTitle,
  };
})();
