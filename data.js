const PRODUCTS = [
  {
    id: 'vig-subscription',
    name: 'VIG+',
    type: 'subscription',
    price: 9990,
    oldPrice: 14990,
    discount: 33,
    cover: 'img/plus.png',
    shortDesc: 'Закрытый чат для музыкантов',
    fullDesc: 'Комплексный курс, который проведёт вас от первых шагов до профессионального уровня в создании музыки.',
    includes: [
      '5+ часов видео',
      'Пакеты проектов',
      'Бонусные материалы',
      'Поддержка автора'
    ],
    modules: [
      { name: 'Основы продакшена', desc: 'Работа с DAW, звуком и идеями' },
      { name: 'Синтезаторы и звуковой дизайн', desc: 'Создание уникальных звуков' },
      { name: 'Сведение и мастеринг', desc: 'Финальный штрих вашего трека' }
    ],
    linkKey: 'vigSubscription'
  },
  {
    id: 'city-pop-drum-kit',
    name: 'City Pop Drum Kit',
    type: 'drumkit',
    price: 990,
    cover: 'img/ECF421F2-B16A-4B8D-9CF9-7111EEF88FF2.jpeg',
    shortDesc: 'Библиотека ударных в стиле City Pop',
    fullDesc: 'Мы собрали универсальный набор ударных, который не ограничивается одним жанром. Звуки отлично ложатся в Pop, Synth-Pop, Synthwave, Funk, Indie и даже Rap.',
    details: [
      'Внутри — обработанные и чистые версии каждого звука',
      'Обработанные уже с винтажным характером, ревербом и другими эффектами',
      'Чистые — сухие, для тех, кто хочет настроить всё сам'
    ],
    includes: [
      'Kicks: 11 чистых и 11 с эффектами',
      'Snares: 14 чистых и 15 с эффектами',
      'Hi-Hats: 22 чистых и 22 с эффектами',
      'Каждый звук уже готов к использованию в вашем проекте'
    ],
    linkKey: 'cityPopDrumKit'
  },
  {
    id: 'ableton-live',
    name: 'Ableton Live',
    type: 'course',
    price: 4990,
    cover: 'img/AL2.png',
    shortDesc: 'Полный курс по Ableton Live',
    linkKey: 'abletonCourse'
  },
  {
    id: 'mastering',
    name: 'Мастеринг',
    type: 'course',
    price: 990,
    cover: 'img/m1.png',
    shortDesc: 'Профессиональная обработка звука',
    linkKey: 'masteringCourse'
  },
  {
    id: 'vig-labs',
    name: 'VIG Labs',
    type: 'labs',
    soon: true,
    cover: 'img/Lab.png',
    shortDesc: 'Экспериментальные звуки и пресеты',
    linkKey: null
  }
];
