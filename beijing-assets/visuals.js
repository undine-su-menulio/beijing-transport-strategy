/* Уникальные иллюстрации к каждому разделу. Локальные изображения работают без сети. */
(() => {
  'use strict';
  const commons = 'https://commons.wikimedia.org/wiki/File:';
  const pdf = 'Транспортная стратегия Пекина.pdf';
  const photoData = [
    ['intro', 'Пекин: историческая ткань и современный деловой центр', 'Панорама CBD (Central Business District — центральный деловой район Пекина, в районе Чаоян) с юго-востока, 7 сентября 2021 года. В одном кадре — высотная застройка, транспортный коридор и малоэтажные кварталы: контекст разных масштабов поездки, а не иллюстрация будущего проекта.', 'N509FZ', '2021-09-07', 'Skyline of Beijing CBD from the southeast (20210907094201).jpg'],
    ['priorities', 'Приоритет автобусу на скоростной дороге Цзинтун', '4 октября 2020 года. Снимок из автобуса показывает выделенную полосу рядом с автомобильным потоком. Это существующий инструмент приоритета общественного транспорта; один кадр не доказывает скорость и надёжность работы коридора за весь день.', '維基小霸王', '2020-10-04', 'Bus lane in Jingtong Expressway.jpg'],
    ['rail', 'Пригородный поезд у Цзюйюнгуаня', '2 апреля 2022 года. Поезд NDJ3 рейса S254 из Яньцина в Хуантудянь на линии S2. Пример действующей пригородной железной дороги — одного из уровней рельсовой системы, а не новой линии, построенной по плану 2025–2035.', 'N509FZ', '2022-04-02', 'NDJ3 0001 at Juyongguan (20220402142608).jpg'],
    ['transfer', 'Пересадка на одной платформе: Пекин-Западный', '7 февраля 2022 года. На станции метро Beijing West Railway Station линии 7 и 9 встречаются на одной платформе. Видны два пути и общее пространство между ними: конкретный пример сокращения пересадочного пути. Это пересадка поезд–поезд, не иллюстрация норматива «автобус в пределах 50 м».', 'Tyg728', '2022-02-07', 'Beijing West Railway Station (Beijing Subway) Platform 20220207.jpg'],
    ['bus', 'Автобусная остановка в центральной части улицы', 'Восточные ворота парка Юаньминъюань, южное направление, 21 августа 2024 года. Видны красное покрытие автобусных полос, автобус и остановочный павильон. Фото раскрывает устройство отдельного автобусного коридора, но не качество всех подходов и пересадок.', 'N509FZ', '2024-08-21', 'Southbound bus stop of Yuanmingyuan Park East Gate (20240821125327).jpg'],
    ['centres', 'Цинхэ: пассажирское пространство большого узла', 'Западный входной вестибюль железнодорожной станции Цинхэ, 30 декабря 2019 года. Общий зал, вертикальные связи и навигация показывают внутренний масштаб узла. Снимок не изображает весь окружающий район и не подтверждает реализацию модели компактного городского микроцентра.', 'N509FZ', '2019-12-30', 'West entrance lobby of Qinghe Railway Station (20191230163911).jpg'],
    ['streets', 'Цяньмэнь зимой: пешеходная улица не только в хорошую погоду', '12 февраля 2019 года. Люди идут по заснеженной улице Цяньмэнь рядом с туристическим трамваем. Это реальная зимняя городская среда: повод обсуждать уборку, сцепление покрытия и комфорт, а не доказательство полной безбарьерности улицы.', 'Zheng sun', '2019-02-12', '201902 Qianmen Street in snow.jpg'],
    ['roads', 'Дасин: международные связи начинаются с пассажирского терминала', 'Интерьер международного аэропорта Пекин-Дасин, 8 декабря 2019 года. На снимке — терминальный зал и информационные табло. Это один из двух аэропортов, о которых говорит план; наземные подъезды и пересадки на железную дорогу в кадр не входят.', 'Arne Müseler / www.arne-mueseler.com', '2019-12-08', 'Beijing Daxing International Airport 16.jpg'],
    ['governance', 'Шахэ: сколько места требуют поездки к метро', 'Парковка у станции Шахэ в районе Чанпин на северо-западе Пекина, 7 апреля 2022 года. Велосипеды и моторизованные двухколёсные средства показывают потребность в хранении транспорта у станции. По внешнему виду нельзя определить правовую категорию каждого средства или законность всей стоянки.', 'N509FZ', '2022-04-07', 'Bicycle and motorcycle parking lot outside Shahe Station (20220407141150).jpg'],
    ['green', 'Наньцайюань: зарядка как часть автобусной инфраструктуры', 'Автобусная конечная и зарядная станция Наньцайюань, 24 февраля 2018 года. Электробусы маршрута 10 и зарядное оборудование показывают, что энергопереход требует места, техники и организации работы. Это более ранняя практика, не подтверждение достижения целей 2035 года.', 'Wwbread', '2018-02-24', '北京南菜园充电站.jpg'],
    ['reflection', 'Неожиданная деталь: устройство помощи на велопандусе', 'Вход с улицы Юйчжи на велотрассу Хуйлунгуань–Шанди, 3 мая 2022 года. Вдоль наклонного пути видно устройство VeloComfort для помощи при перемещении велосипеда. Пример внимания к небольшому участку маршрута; не утверждается, что эта деталь предписана рассматриваемым планом или обеспечивает доступность для всех.', 'N509FZ', '2022-05-03', 'VeloComfort at Huilongguan-Shangdi Bicycle Lane, Yuzhi Rd entrance (20220503113157).jpg']
  ];

  function externalLink(href, text) {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = text;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  function figure({ section, src, title, description, credit, source, sourceLabel, license, licenseUrl, type = 'photo' }) {
    const strategyMap = /\/(current-region-network|current-beijing-network|current-central-network|planned-highways|planned-expressways|rail-network|central-roads)\.png$/.test(src);
    if (strategyMap) {
      src = src.replace(/\.png$/, '-ru.png');
      description += ' Под оригинальной схемой добавлена двуязычная легенда: исходные условные обозначения, китайские названия и русский перевод рядом. Перевод виден при увеличении; топонимы не переводились.';
    }
    const parent = document.getElementById(section);
    const element = document.createElement('figure');
    element.className = `visual-figure visual-${type}`;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'map-open visual-open';
    button.dataset.map = src;
    button.dataset.caption = title;
    button.setAttribute('aria-label', `Увеличить: ${title}`);
    const image = document.createElement('img');
    image.src = src;
    image.alt = title;
    image.loading = 'lazy';
    image.decoding = 'async';
    const hint = document.createElement('span');
    hint.className = 'photo-hint';
    hint.textContent = 'Увеличить ↗';
    button.append(image, hint);
    const caption = document.createElement('figcaption');
    const heading = document.createElement('strong');
    heading.textContent = title;
    const text = document.createElement('span');
    text.textContent = description;
    const attribution = document.createElement('span');
    attribution.className = 'visual-credit';
    attribution.textContent = credit + ' · ';
    attribution.append(externalLink(source, sourceLabel));
    if (license) {
      attribution.append(' · ', externalLink(licenseUrl, license), '. Уменьшено и сжато, без кадрирования.');
    }
    caption.append(heading, text, attribution);
    element.append(button, caption);
    parent.insertBefore(element, parent.querySelector('.slide-foot'));
    return element;
  }

  figure({
    section: 'safety-photos', src: 'beijing-assets/photo-safety-island.jpg',
    title: 'Цыцикоу: островок для поэтапного перехода',
    description: 'Перекрёсток Цыцикоу (磁器口), центральный Пекин. На фото — приподнятый островок с защитными элементами и переходами по обе стороны. По материалу «Бэйцзин жибао», опубликованному 28 декабря 2019 года, место для островка получили за счёт сужения автомобильных полос. Островок позволяет переходить широкую улицу в два этапа. Снимок сам по себе не подтверждает снижение числа ДТП; исходное изображение небольшое — 400 × 266 пикселей.',
    credit: 'Фото: 甘南 (Гань Нань), 北京日报 / «Бэйцзин жибао» · публикация 28 декабря 2019 года. Права принадлежат правообладателю; открытая лицензия не заявлена. Локальная копия сжата, без кадрирования',
    source: 'https://news.cctv.com/2019/12/28/ARTIZdsQcMSzZeH11DFf5Y1h191228.shtml',
    sourceLabel: 'CCTV · перепечатка материала и источник фото ↗'
  });
  figure({
    section: 'safety-photos', src: 'beijing-assets/photo-safety-smart-crossing.jpg',
    title: 'Чаоян: «умная зебра» со светящимися границами',
    description: 'Переход у школы Житань (北京日坛中学), на пересечении Цзяньвай-идаоцзе и Сяоцянь-лу в районе Чаоян, Пекин. По публикации «Бэйцзин жибао» от 13 февраля 2025 года, встроенные по краям перехода огни питаются от солнечных батарей и автоматически включаются при потемнении, делая переход заметнее. На этом перекрёстке нет светофора: жёлтая подсветка предупреждает о переходе, но не является разрешающим сигналом. Это не камера фиксации нарушений; по одному фото нельзя установить назначение видимых над улицей камер. Материал не содержит оценки снижения аварийности.',
    credit: 'Источник фото: 北京日报客户端 / «Бэйцзин жибао» · материал 张雪 (Чжан Сюэ), 13 февраля 2025 года. Права принадлежат правообладателю; открытая лицензия не заявлена. Уменьшено и сжато, без кадрирования',
    source: 'https://xinwen.bjd.com.cn/content/s67ad5555e4b08edd28f4fb6f.html',
    sourceLabel: '«Бэйцзин жибао» · описание устройства и фотография ↗'
  });

  figure({
    section: 'safety-photos', src: 'beijing-assets/photo-safety-enforcement.jpg',
    title: '«Электронная полиция»: камеры и осветители над дорогой',
    description: 'Фотография из официального сообщения района Шуньи (Пекин) от 10 апреля 2026 года о вводе 783 устройств контроля на 152 дорогах. На снимке — камеры и осветительные модули на общей консоли. Для новой сети в публикации перечислены проезд на красный, использование телефона за рулём, непристёгнутый ремень и другие нарушения. Точное место съёмки не указано: это иллюстрация к сообщению о Шуньи, а не подтверждённый снимок конкретного нового поста. Модели приборов и применение ИИ в источнике не названы; снижение аварийности численно не оценено.',
    credit: 'Источник фото: 北京顺义官方发布 / официальная публикация района Шуньи на платформе «Бэйцзин жибао» · 10 апреля 2026 года. Права принадлежат правообладателю; открытая лицензия не заявлена. Локальная копия сжата, без кадрирования',
    source: 'https://xinwen.bjd.com.cn/content/s69d90a7bd5de6b42d6f10989.html',
    sourceLabel: 'Шуньи · сообщение об устройствах фиксации и фотография ↗'
  });

  const locationNotes = {
    priorities: 'Цзинтун — дорога в восточной части Пекина, связывающая основную застройку с Тунчжоу.',
    rail: 'Цзюйюнгуань — проход в районе Чанпин; Яньцин — район и станция; Хуантудянь — станция в Чанпине. Все — в административном Пекине.',
    transfer: 'Вокзал Пекин-Западный — в западной части основной городской застройки Пекина.',
    bus: 'Парк Юаньминъюань — в районе Хайдянь на северо-западе основной застройки Пекина.',
    centres: 'Цинхэ — железнодорожная станция в районе Хайдянь, на северо-западе Пекина; это городской узел, а не отдельный город.',
    streets: 'Улица Цяньмэнь — в историческом центре Пекина, южнее площади Тяньаньмэнь.',
    roads: 'Терминал — в районе Дасин на юге Пекина, у границы с провинцией Хэбэй.',
    green: 'Наньцайюань — автобусная конечная в районе Сичэн, в юго-западной части центрального Пекина.',
    reflection: 'Велотрасса соединяет Хуйлунгуань в районе Чанпин и Шанди в районе Хайдянь; оба — внутри Пекина.'
  };
  photoData.forEach(([section, title, description, artist, date, filename]) => {
    if (locationNotes[section]) description += ' ' + locationNotes[section];
    const german = section === 'roads';
    const dateText = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${date}T12:00:00`));
    figure({ section, src: `beijing-assets/photo-${section}.jpg`, title, description,
      credit: `Фото: ${artist} · ${dateText}`, source: commons + encodeURIComponent(filename),
      sourceLabel: 'Оригинал и описание ↗', license: german ? 'CC BY-SA 3.0 DE' : 'CC BY-SA 4.0',
      licenseUrl: german ? 'https://creativecommons.org/licenses/by-sa/3.0/de/' : 'https://creativecommons.org/licenses/by-sa/4.0/' });
  });

  const diagrams = [
    ['responsibility', 'Кто одобряет, кто координирует, кто детализирует', 'Поясняющая схема ролей по официальной карточке документа, сообщению о его одобрении и главе XI. Это не официальная организационная структура и не список всех исполнителей.', 71],
    ['measures', 'От цели — к инструменту — к повседневному эффекту', 'Редакционная схема связывает направления плана с конкретными мерами. Она не устанавливает, какой вклад в каждый целевой процент даст отдельное действие, и не заменяет проектные паспорта.', 36],
    ['smart', 'Два контура надёжности: данные и запасные пути', 'Слева — цикл цифрового управления, справа — условная сеть с альтернативным маршрутом при сбое. Это пояснение идей глав IX–X, не реальная карта и не изображение действующего центра управления.', 62],
    ['implementation', 'Три горизонта и повторяющийся цикл оценки', '2030 — ближайший этап, 2035 — основной горизонт, 2050 — перспектива. Ежегодная диагностика и пятилетняя оценка поддерживают корректировку работы. Линия условна, расстояния между датами не пропорциональны времени.', 71],
    ['lessons', 'Как проверить идею на одном транспортном узле', 'Авторское предложение для собственного проекта: обследовать путь, устранить несколько разрывов и повторить замеры в разные сезоны. Условная сеть не изображает Пекин и не задаёт нормативный радиус зоны станции.', 39]
  ];
  diagrams.forEach(([section, title, description, page]) => figure({ section, title, description,
    src: `beijing-assets/diagram-${section}.svg`, type: 'diagram', credit: 'Авторская поясняющая схема · ГОРОД БЛИЖЕ',
    source: `${pdf}#page=${page}`, sourceLabel: section === 'lessons' ? 'Идея доступа к станции в исходном плане ↗' : 'Основа: исходный документ ↗' }));

  [
    ['approach', 'current-central-network.png', 'Исходная транспортная система центральной городской зоны', 'Рисунок 03 показывает существующую транспортную систему центральной городской зоны в представлении авторов документа. Это отправная точка для улучшения связей, не будущая сеть и не оперативная карта на сегодняшнюю дату.', 76],
    ['geography', 'current-beijing-network.png', 'Пекин целиком: транспорт и неоднородная территория', 'Рисунок 02 показывает исходную комплексную транспортную систему в административных границах Пекина. Видна разница между плотным городским ядром и периферией; легенда и топонимы сохранены на китайском языке.', 75],
    ['sources', 'document-cover.png', 'Обложка документа, на котором основана презентация', 'Первая страница предоставленного файла: название «План комплексной транспортной системы Пекина (2025–2035)». Дата выпуска и ведомство на этой обложке не указаны; они уточняются по отдельной официальной карточке.', 1]
  ].forEach(([section, filename, title, description, page]) => figure({ section, src: `beijing-assets/${filename}`, title, description,
    type: 'document', credit: `Из предоставленного PDF · с. ${page} · целая страница, без обрезки. Права на оригинал сохраняются за правообладателями`,
    source: `${pdf}#page=${page}`, sourceLabel: 'Соответствующая страница PDF ↗' }));

  // Все семь карт приложения собраны рядом с их перечнем в оглавлении.
  const originalMaps = document.createElement('div');
  originalMaps.className = 'original-maps';
  originalMaps.setAttribute('aria-labelledby','original-maps-title');
  const originalMapsTitle = document.createElement('h3');
  originalMapsTitle.id = 'original-maps-title';
  originalMapsTitle.textContent = 'Иллюстрации из самой стратегии: семь карт';
  const originalMapsNote = document.createElement('p');
  originalMapsNote.className = 'small';
    originalMapsNote.textContent = 'Карты из приложения, PDF, с. 74–80. Первые три показывают существующую систему в представлении авторов документа, следующие четыре — планируемые сети. Фотографий и проектных рендеров благоустройства в исходном документе нет. Оригинальные страницы сохранены целиком; под каждой добавлена расширенная легенда с исходными значками и китайскими названиями, рядом с которыми приведён русский перевод. Это редакционное дополнение, не часть официальной карты. Топонимы на картах не переводились. Нажмите на карту для увеличения.';
  const originalMapsGallery = document.createElement('div');
  originalMapsGallery.className = 'original-maps-gallery';
  originalMaps.append(originalMapsTitle,originalMapsNote,originalMapsGallery);
  document.querySelector('#contents .toc-maps').after(originalMaps);
  [
    ['current-region-network.png','01 · Существующая система Пекин–Тяньцзинь–Хэбэй','Региональный масштаб: Пекин, Тяньцзинь и провинция Хэбэй. Исходное состояние по документу, не план будущей сети.',74],
    ['current-beijing-network.png','02 · Существующая транспортная система Пекина','Территория в административных границах Пекина. Исходное состояние по документу, не оперативная карта на сегодняшнюю дату.',75],
    ['current-central-network.png','03 · Существующая система центральной городской зоны','Более подробный взгляд на центральную городскую зону — не на весь административный Пекин. Исходное состояние по документу.',76],
    ['planned-highways.png','04 · План магистральных автомобильных дорог','Сеть автомобильных дорог в административных границах Пекина. Планируемая конфигурация; не все показанные связи следует считать уже построенными.',77],
    ['planned-expressways.png','05 · План скоростных автомобильных дорог','Скоростная дорожная сеть в административных границах Пекина. Это отдельная карта планируемой сети, не дубликат карты 04.',78],
    ['rail-network.png','06 · Схема планируемой рельсовой сети','Рельсовый транспорт в административных границах Пекина. Схематическое представление планируемой сети, не карта действующего метро.',79],
    ['central-roads.png','07 · План опорной дорожной сети центральной зоны','Опорный дорожный каркас центральной городской зоны. Масштаб территории отличается от карт всего Пекина.',80]
  ].forEach(([file,title,description,page]) => originalMapsGallery.append(figure({section:'contents',src:'beijing-assets/'+file,title,description,type:'document',credit:`Оригинал стратегии · PDF, с. ${page} · страница целиком; права на оригинал сохраняются за правообладателями`,source:`https://ghzrzyw.beijing.gov.cn/zhengwuxinxi/zcwj/qtwj/202611/P020261118549981168580.pdf#page=${page}`,sourceLabel:'Открыть эту страницу официального PDF ↗'})));

  // Существующие авторские иллюстрации также открываются в общем просмотрщике.
  const addedPhotos = [
    ['questions', 'questions', 'Пекин с высоты: дороги, зелёные пространства и кварталы', 'Аэрофотография показывает масштаб транспортных коридоров и городской ткани. Конкретная развязка в описании автора не названа; снимок не используется как карта маршрутов или доказательство выполнения плана.', 'Andrzej Otrębski · 18.09.2023', 'Beijing aerial 3.jpg', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'],
    ['targets', 'targets', 'Городской двухэтажный автобус № 653 у метро Хайдянь-Улуцзюй', '3 февраля 2024 года, район Хайдянь на западе Пекина. На фото — двухэтажный Guangtong GTQ6131BEVST3 маршрута № 653: Хайдянь-Улуцзюй — Бэйюань-Цзяюань, оба конца внутри Пекина. Это обычный внутригородской маршрут, не междугородний и не экскурсионный автобус. Двухэтажные автобусы используются в Пекине и на регулярных городских линиях, хотя не весь городской парк двухэтажный. Маршрут и модель подтверждены метаданными и категориями фотографии. Фото не позволяет измерить расстояние до входа в метро и не подтверждает норматив 50 м. «Зелёная поездка» — выбор общественного транспорта, а не цвет кузова.', 'N509FZ · 03.02.2024', '1726929 at Haidian Wuluju Subway Station (20240203140009).jpg', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'],
    ['rail', 'interior', 'Внутри NDJ3: сидячий пригородный поезд, а не вагон метро', 'Салон поезда того же типа NDJ3 («Гармония — Великая стена»): ряды кресел и центральный проход. Снимок 2009 года показывает тип интерьера, но не обязательно тот же состав и состояние салона, что на внешней фотографии 2022 года. Точное место съёмки в описании не установлено.', '墨色鲜艳 · 07.02.2009', 'China Railways NDJ3 DMU interior.jpg', 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0/'],
    ['geography', 'tongzhou', 'Тунчжоу с высоты: кварталы и водные коридоры', 'Район Тунчжоу внутри Пекина, местность Юншунь / Синьхуа. Исторический вид 2013 года — до переезда городских органов управления; не современный облик всего субцентра. Даты в имени файла и метаданных расходятся, поэтому указан только год.', 'Popolon · 2013', 'Xinhua Subdistrict, Beijing, Aerial photograph, 2013-08-13.jpg', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/']
  ];
  addedPhotos.forEach(([section, file, title, description, credit, name, license, licenseUrl]) => figure({section, src:`beijing-assets/photo-${file}.jpg`, title, description, credit:`Фото: ${credit}`, source:commons+encodeURIComponent(name), sourceLabel:'Оригинал и описание ↗', license, licenseUrl}));
  figure({section:'geography', src:'beijing-assets/photo-tongzhou-2026.jpg', title:'Современный Тунчжоу: вид субцентра 29 мая 2026 года', description:'Современная застройка Пекинского городского субцентра в районе Тунчжоу, внутри административных границ Пекина. Дата съёмки — 29 мая 2026 года — прямо указана в подписи Xinhua; фоторепортаж опубликован 1 июня 2026 года. Это вид части субцентра, а не всего района. Снимок дополняет историческую аэрофотографию 2013 года, но снят с другого ракурса и не является точной парой «до / после».', credit:'Фото: Xinhua / публикация Global Times · 29.05.2026 · открытая лицензия не заявлена; при дальнейшей публикации учитывать права правообладателя', source:'https://www.globaltimes.cn/page/202606/1362456.shtml', sourceLabel:'Фоторепортаж и дата съёмки ↗'});
  const busRouteSource=document.createElement('p');busRouteSource.className='source-line';
  const busRouteLink=document.createElement('a');busRouteLink.href='https://buspedia.top/line/ta1nwg';busRouteLink.target='_blank';busRouteLink.rel='noopener noreferrer';busRouteLink.textContent='Маршрут № 653: конечные внутри Пекина · справочник Buspedia ↗';busRouteSource.append(busRouteLink);
  document.getElementById('targets').insertBefore(busRouteSource,document.querySelector('#targets .slide-foot'));
  figure({section:'geography', src:'beijing-assets/districts-tongzhou.svg', type:'diagram', title:'Где находится Тунчжоу: районы Пекина', description:'Бирюзовым выделен весь административный район Тунчжоу, не только 155 км² субцентра. Границы воспроизведены по геоданным DataV; подписи и оформление — авторские. Это ориентир расположения, не юридическая карта границ. Соседние территории за пределами Пекина не показаны.', credit:'ГОРОД БЛИЖЕ · геометрия районов: DataV / Aliyun', source:'https://geo.datav.aliyun.com/areas_v3/bound/110000_full.json', sourceLabel:'Исходные геоданные ↗'});
  figure({section:'smart', src:'beijing-assets/photo-control.jpg', title:'Реальный диспетчерский зал пекинского рельсового транспорта', description:'Журналисты в Beijing Rail Transit Command Center, Пекин, 17 октября 2022 года. На снимке — диспетчерские рабочие места и экраны мониторинга. Это действовавший центр рельсового транспорта, не обязательно тот общетранспортный центр данных, который описывает новый план, и не серверный зал.', credit:'Фото: Wang Zhuangfei / China Daily · 17.10.2022 · открытая лицензия не заявлена; для дальнейшей публикации учитывать права правообладателя', source:'https://www.chinadaily.com.cn/a/202210/17/WS634d1d79a310fd2b29e7cfa8_4.html', sourceLabel:'Фоторепортаж и оригинальная подпись ↗'});
  const gardenPhoto = (data) => document.getElementById('garden-photos').append(figure({section:'garden-mobility',...data}));
  const daxingPhoto = (data) => document.getElementById('daxing-photos').append(figure({section:'daxing',...data}));
  const daxingSource = 'https://www.zaha-hadid.com/architecture/beijing-new-airport-terminal-building/';
  const daxingCredit = 'Фото: Hufton + Crow · серия августа 2019 года по имени исходного файла · Zaha Hadid Architects · открытая лицензия не заявлена; для публикации проверить разрешение правообладателя';
  daxingPhoto({src:'beijing-assets/photo-daxing-aerial-abb.jpg',title:'ФОТО · Дасин с высоты: радиальная форма терминала',description:'Общий вид аэропорта на фотографии из материалов ABB: центральная часть терминала, расходящиеся пассажирские галереи, перрон и наземные подъезды. Именно этот ракурс позволяет увидеть характерный силуэт здания. Дата съёмки и имя фотографа отдельно не установлены; изображение не используется как доказательство размеров или мирового первенства аэропорта.',credit:'Источник изображения: ABB · фотограф не установлен · открытая лицензия не заявлена; для публикации проверить разрешение правообладателя',source:'https://new.abb.com/news/detail/37258/abb-provides-reliable-power-supply-for-beijing-daxing-international-airport',sourceLabel:'ABB: публикация об аэропорте и источник фотографии ↗'});
  daxingPhoto({src:'beijing-assets/photo-daxing-exterior.jpg',title:'ФОТО · Дасин снаружи: фасад терминала и подъезд',description:'Внешний вид реализованного терминала: плавная линия кровли, остекление и подъездная дорога. Ракурс с земли показывает архитектуру фасада, но не всю территорию аэропорта и не силуэт здания с высоты.',credit:daxingCredit,source:daxingSource,sourceLabel:'Проект и авторская фотосерия ↗'});
  daxingPhoto({src:'beijing-assets/photo-daxing-interior.jpg',title:'ФОТО · Дасин внутри: центральное пространство и дневной свет',description:'Другой ракурс интерьера: световой проём, плавно опускающийся свод и несколько уровней общего зала. Снимок дополняет фотографию пассажирского терминала ниже и помогает понять объяснение архитекторов об общем центре; это крытое пространство, а не буквальная копия открытого двора.',credit:daxingCredit,source:daxingSource,sourceLabel:'Описание центрального пространства и фотосерия ↗'});
  document.getElementById('daxing-photos').append(document.querySelector('#roads img[src="beijing-assets/photo-roads.jpg"]').closest('figure'));
  const siheyuanPhoto = (data) => document.getElementById('siheyuan-photos').append(figure({section:'daxing',...data}));
  siheyuanPhoto({src:'beijing-assets/photo-siheyuan-overhead.jpg',title:'ФОТО-РЕФЕРЕНС · Сыхэюань: вид сверху под углом',description:'Фотография с возвышенной точки: видны кровли, ограждённые дворы и обращённые к ним постройки. Это не вертикальная аэросъёмка и не макет. В публикации INSIDE INSIDE снимок приведён как пример развития дворового модуля (иллюстрация 6); точный объект, автор и дата съёмки не установлены. Он поясняет пространственную организацию сыхэюаня, но не документирует конкретный прототип Дасина.',credit:'Источник: INSIDE INSIDE / Archina · фотограф не указан · открытая лицензия не заявлена; для публикации проверить разрешение правообладателя',source:'https://insideinside.org/project/siheyuan-beijing-china/',sourceLabel:'Вид сверху, илл. 6, и ссылка на первоисточник ↗'});
  siheyuanPhoto({src:'beijing-assets/photo-siheyuan-reference.jpg',title:'ФОТО-РЕФЕРЕНС · Сыхэюань: пространство вокруг двора',description:'Традиционный китайский двор с галереей и обращёнными внутрь постройками. В публикации INSIDE INSIDE приведён как пример сыхэюаня (иллюстрация 8); точный адрес, автор и дата съёмки не указаны. Это типологический референс исторической архитектуры, не архивный снимок с установленной датой и не названный ZHA конкретный источник вдохновения Дасина.',credit:'Источник: INSIDE INSIDE / Archina · фотограф не указан · открытая лицензия не заявлена; для публикации проверить разрешение правообладателя',source:'https://insideinside.org/project/siheyuan-beijing-china/',sourceLabel:'Фотография двора, илл. 8, и ссылка на первоисточник ↗'});
  siheyuanPhoto({src:'beijing-assets/siheyuan-plan.png',type:'diagram',title:'ЧЕРТЁЖ · Типовой пекинский дом с тремя дворами',description:'План расположения зданий, дворов и проходов, рисунок Donia Zhang. Вход (Gate) показан справа внизу; за ним передний двор (Front Courtyard), центральный двор (Central Courtyard) с западным и восточным флигелями (West / East Wing), затем центральный зал (Central Hall), задний двор (Back Courtyard) и северный зал (North Hall). Это типовой трёхдворовый вариант, а не обмерный план дома на соседних фотографиях и не чертёж аэропорта.',credit:'Чертёж: Donia Zhang · опубликован INSIDE INSIDE со ссылкой на ResearchGate · открытая лицензия не установлена; для публикации проверить разрешение правообладателя',source:'https://insideinside.org/project/siheyuan-beijing-china/',sourceLabel:'План и атрибуция чертежа в публикации INSIDE INSIDE ↗'});
  siheyuanPhoto({src:'beijing-assets/photo-forbidden-city-overview.jpg',title:'ФОТО-РЕФЕРЕНС · Гугун: дворовый принцип в масштабе дворца',description:'Запретный город — императорский дворцовый комплекс в Пекине (故宫 / 紫禁城). Вид с высоты холма Цзиншань, не вертикальная аэросъёмка: видны осевая последовательность залов и дворов, симметрия и боковые группы построек. Сравнение с «очень большим сыхэюанем» помогает понять общий дворовый принцип, но типологически это не один жилой сыхэюань, а сложный ансамбль дворцов и дворов. Это архитектурная аналогия, не установленный конкретный прототип терминала Дасина.',credit:'Источник фотографии: China Discovery · фотограф и дата съёмки не установлены · открытая лицензия не заявлена; для публикации проверить разрешение правообладателя',source:'https://www.chinadiscovery.com/beijing/forbidden-city.html',sourceLabel:'China Discovery: панорама Запретного города с холма Цзиншань ↗'});
  gardenPhoto({src:'beijing-assets/photo-central-green-forest.jpg',title:'ФОТО · Central Green Forest Park: путь среди деревьев',description:'Пекин, проект Hassell и партнёров, завершён в 2020 году. Озеленение, наземные дорожки и приподнятый прогулочный путь образуют единое пространство отдыха. Пример ландшафтной интеграции, не подтверждение безбарьерности всей сети. Дата съёмки не указана; публикация — 31 мая 2023 года.',credit:'Фотографы серии по публикации: Xi Rao и Xuefeng Li · проект: Hassell · Landezine · открытая лицензия не заявлена; для публикации проверить разрешение правообладателя',source:'https://landezine.com/central-green-forest-park-by-hassell/',sourceLabel:'Описание, фотографии и авторы ↗'});
  gardenPhoto({src:'beijing-assets/photo-songzhuang-park.jpg',title:'ФОТО · Сунчжуан: небольшой парк для разных возрастов',description:'Сяопу, посёлок Сунчжуан, район Тунчжоу, внутри Пекина. Проект Crossboundaries реализован в 2021 году: линейное пространство у улицы и парковки превратилось в связанные места для игр, прогулок и общения. На снимке — детская зона; места для пожилых посетителей описаны в статье, но не показаны этим кадром. Дата съёмки не указана.',credit:'Фото: BAI Yu · проект: Crossboundaries · Landezine · открытая лицензия не заявлена; для публикации проверить разрешение правообладателя',source:'https://landezine.com/songzhuang-micro-community-park-by-crossboundaries/',sourceLabel:'Место, год реализации и фотосерия ↗'});
  gardenPhoto({src:'beijing-assets/photo-wangjing-garden.jpg',title:'ФОТО · Ванцзин: пешеходный проход как сад',description:'Vanke Wangjing Garden, улица Ванцзин, 68, район Чаоян, Пекин. Обновление Instinct Fabrication завершено в 2018 году: пространство между парковкой и офисным зданием озеленено и переустроено для пешеходов. В кадре — дорожка, посадки, освещение и тактильная полоса; это не подтверждение доступности всего маршрута. Дата съёмки не указана; публикация — 3 июня 2019 года.',credit:'Источник фото: публикация проекта Instinct Fabrication в Landezine; фотограф отдельно не указан · открытая лицензия не заявлена; для публикации проверить разрешение правообладателя',source:'https://landezine.com/vanke-wangjing-garden-by-instinct-fabrication/',sourceLabel:'Описание реализованного проекта и фотографии ↗'});
  [
    ['garden-project-4.jpg','РЕНДЕР · Мост и прогулочный берег','Конкурсная концепция Tongzhou Grand Canal: пешеходные мосты пересекают водное пространство, а береговой маршрут проходит через озеленённый ландшафт. Визуализация идеи связности, не фотография построенного объекта.'],
    ['garden-project-5.jpg','РЕНДЕР · Зелёный коридор в масштабе района','Конкурсный вид с высоты: водные пространства, озеленённые берега и городская застройка рассматриваются совместно. Изображение иллюстрирует ландшафтную интеграцию, а не утверждённую схему транспортного плана.'],
    ['garden-project-7.jpg','РЕНДЕР · Дорожка среди воды и растений','Конкурсная визуализация прогулочного пути в прибрежном ландшафте. Она помогает обсудить близость к природе; ширину пути, разделение потоков и фактическую доступность необходимо проверять по проектной документации, а не по рендеру.']
  ].forEach(([file,title,description])=>document.getElementById('garden-renders').append(figure({section:'garden-mobility',src:'beijing-assets/'+file,title,description,credit:'© NO ARCHITECTURE / команда проекта: Andrew Heid, agence TER, AATU · конкурсная концепция · открытая лицензия не заявлена; учитывать права при публикации',source:'https://noarchitecture.com/tongzhou-grand-canal',sourceLabel:'Страница проекта и статус Competition ↗',type:'render'})));
  const hero = document.querySelector('.hero-picture');
  const art = hero.querySelector('svg');
  const heroButton = document.createElement('button');
  heroButton.type = 'button';
  heroButton.className = 'map-open inline-art-open';
  heroButton.dataset.map = 'beijing-assets/hero-city.svg';
  heroButton.dataset.caption = hero.querySelector('figcaption').textContent;
  heroButton.dataset.alt = 'Авторская иллюстрация: историческая застройка, поезд и городские маршруты';
  heroButton.setAttribute('aria-label', 'Увеличить авторскую иллюстрацию города');
  art.replaceWith(heroButton);
  heroButton.append(art);
  const heroHint = document.createElement('span');
  heroHint.className = 'inline-zoom-hint';
  heroHint.textContent = 'Увеличить ↗';
  heroButton.append(heroHint);
  const transfer = document.querySelector('.transfer-art');
  const transferButton = document.createElement('button');
  transferButton.type = 'button';
  transferButton.className = 'map-open inline-art-open';
  transferButton.dataset.map = 'beijing-assets/diagram-transfer.svg';
  transferButton.dataset.caption = 'Авторская схема по ст. 50 плана: приоритет доступа к станции. Не карта радиусов и не гарантия десятиминутного доступа каждого жителя.';
  transferButton.setAttribute('aria-label', 'Увеличить схему доступа к станции');
  const transferImage = document.createElement('img');
  transferImage.src = transferButton.dataset.map;
  transferImage.alt = 'Зона связи со станцией: приоритет пешеходу, затем велосипеду, автобусу и автомобилю';
  const transferHint = heroHint.cloneNode(true);
  transferButton.append(transferImage, transferHint);
  transfer.replaceWith(transferButton);
})();
