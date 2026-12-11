const PRODUCTS = [
  {
    id: 'vig-subscription',
    name: 'VIG+',
    type: 'subscription',
    price: 9990,
    oldPrice: 14990,
    discount: 33,
    cover: 'img/plus.png',
    shortDesc: 'Закрытый канал для музыкантов',
    fullDesc: 'Авторский канал, где я делюсь всем, что знаю о создании музыки. Разборы техник сведения, примеры аранжировок, практические советы по работе в DAW и многое другое. Контент выходит регулярно — каждый пост это конкретная польза для твоего роста как продюсера.',
    includes: [
      'Обучающие посты по сведению и мастерингу',
      'Разборы треков и техник',
      'Практические советы по продакшену',
      'Эксклюзивные материалы и пресеты',
      'Регулярные обновления контента'
    ],
    linkKey: 'vigSubscription',
    isSubscription: true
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
    name: 'Ableton Live с нуля',
    type: 'course',
    price: 4990,
    cover: 'img/AL2.png',
    shortDesc: 'Полный курс по Ableton Live',
    duration: '3,5 часа',
    level: 'НОВИЧОК',
    linkKey: 'abletonCourse'
  },
  {
    id: 'mastering',
    name: 'Мастеринг: громкий и плотный микс',
    type: 'course',
    price: 990,
    cover: 'img/m1.png',
    shortDesc: 'Мини-курс по мастерингу',
    duration: '25 минут',
    level: 'ПРОДВИНУТЫЙ',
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
