(() => {
  'use strict';
  // Chinese entries are verbatim terms from the supplied strategy; translations are editorial.
  const terms = [
    ['综合交通体系', 'Integrated transport system', 'Комплексная транспортная система'],
    ['交通规划', 'Transport planning', 'Транспортное планирование'],
    ['公共交通', 'Public transport', 'Общественный транспорт'],
    ['公共交通优先', 'Public transport priority', 'Приоритет общественного транспорта'],
    ['轨道交通', 'Rail transit', 'Рельсовый транспорт'],
    ['地面公交', 'Surface public transport', 'Наземный общественный транспорт'],
    ['慢行交通', 'Walking and cycling', 'Пешеходное и велосипедное движение'],
    ['绿色交通', 'Green transport', 'Экологичный транспорт'],
    ['出行结构', 'Travel mode mix', 'Структура поездок по видам транспорта'],
    ['出行品质', 'Travel quality', 'Качество поездок'],
    ['通勤', 'Commuting', 'Регулярные поездки на работу и учёбу'],
    ['职住', 'Jobs and housing', 'Места работы и проживания'],
    ['交通供给', 'Transport supply', 'Предложение транспортных услуг и инфраструктуры'],
    ['交通拥堵', 'Traffic congestion', 'Транспортные заторы'],
    ['交通需求', 'Transport demand', 'Транспортный спрос'],
    ['交通一体化', 'Transport integration', 'Транспортная интеграция'],
    ['京津冀', 'Beijing–Tianjin–Hebei region', 'Регион Пекин — Тяньцзинь — Хэбэй'],
    ['首都都市圈', 'Capital metropolitan area', 'Столичная агломерация'],
    ['核心区', 'Capital core area', 'Столичная центральная зона (ядро)'],
    ['中心城区', 'Central urban area', 'Центральная городская зона'],
    ['城市副中心', 'City sub-centre', 'Городской субцентр'],
    ['新城', 'New town', 'Новый город — планировочная категория'],
    ['通勤圈', 'Commuting zone', 'Зона повседневных трудовых поездок'],
    ['交通廊道', 'Transport corridor', 'Транспортный коридор'],
    ['城市更新', 'Urban renewal', 'Городское обновление'],
    ['存量', 'Existing stock', 'Существующие объекты и ресурсы'],
    ['增量', 'New additions', 'Новые объекты и мощности'],
    ['交通承载能力', 'Transport carrying capacity', 'Способность транспортной системы обслуживать нагрузку'],
    ['交通枢纽', 'Transport hub', 'Транспортный узел'],
    ['铁路客运枢纽', 'Rail passenger hub', 'Железнодорожный пассажирский узел'],
    ['航空枢纽', 'Aviation hub', 'Авиационный узел'],
    ['机场', 'Airport', 'Аэропорт'],
    ['高速铁路', 'High-speed railway', 'Высокоскоростная железная дорога'],
    ['城际铁路', 'Intercity railway', 'Междугородная железная дорога'],
    ['市域（郊）铁路', 'Metropolitan (suburban) railway', 'Внутригородская и пригородная железная дорога'],
    ['城市轨道交通', 'Urban rail transit', 'Городской рельсовый транспорт'],
    ['线路', 'Line / route', 'Линия / маршрут'],
    ['站点', 'Station / stop', 'Станция / остановка'],
    ['换乘', 'Interchange / transfer', 'Пересадка'],
    ['接驳', 'Feeder connection', 'Подвозящая связь / подвоз'],
    ['衔接', 'Connection / coordination', 'Сопряжение / согласование'],
    ['服务水平', 'Level of service', 'Уровень обслуживания'],
    ['运营', 'Operation', 'Эксплуатация / организация перевозок'],
    ['公交专用道', 'Bus lane', 'Выделенная полоса для автобусов'],
    ['公交站台', 'Bus stop platform', 'Посадочная площадка автобусной остановки'],
    ['全龄友好', 'Age-inclusive', 'Удобный для людей всех возрастов'],
    ['无障碍', 'Barrier-free accessibility', 'Безбарьерная доступность'],
    ['步行', 'Walking', 'Пешее передвижение'],
    ['骑行', 'Cycling', 'Передвижение на велосипеде'],
    ['健步悦骑', 'Enjoyable walking and cycling', 'Комфортная ходьба и приятные велопоездки'],
    ['人行道', 'Sidewalk / footway', 'Тротуар'],
    ['人行横道', 'Pedestrian crossing', 'Пешеходный переход'],
    ['盲道', 'Tactile guidance path', 'Тактильная направляющая дорожка'],
    ['天桥', 'Pedestrian overpass', 'Надземный пешеходный переход'],
    ['地下通道', 'Underpass', 'Подземный переход'],
    ['安全岛', 'Pedestrian refuge island', 'Островок безопасности'],
    ['行人优先信号', 'Pedestrian-priority signal', 'Светофорное регулирование с приоритетом пешеходов'],
    ['绿道', 'Greenway', 'Зелёный пешеходно-велосипедный маршрут'],
    ['滨水', 'Waterfront', 'Прибрежная территория'],
    ['林荫街巷', 'Tree-shaded streets and lanes', 'Затенённые деревьями улицы и переулки'],
    ['十五分钟生活圈', '15-minute neighbourhood', 'Пятнадцатиминутная зона повседневной доступности'],
    ['慢行网络', 'Walking and cycling network', 'Пешеходно-велосипедная сеть'],
    ['连通性', 'Connectivity', 'Связность'],
    ['便捷性', 'Convenience', 'Удобство передвижения'],
    ['舒适性', 'Comfort', 'Комфортность'],
    ['高速公路', 'Expressway / motorway', 'Автомагистраль'],
    ['城市快速路', 'Urban expressway', 'Городская скоростная дорога'],
    ['主干路', 'Urban arterial road', 'Магистральная улица основного уровня'],
    ['次干路', 'Secondary arterial road', 'Магистральная улица второстепенного уровня'],
    ['支路', 'Local road', 'Местная улица'],
    ['交叉口', 'Intersection', 'Перекрёсток'],
    ['信号', 'Signal', 'Сигнал / светофорное регулирование'],
    ['限速', 'Speed restriction', 'Ограничение скорости'],
    ['限行', 'Traffic restriction', 'Ограничение движения'],
    ['停车管理', 'Parking management', 'Управление парковкой'],
    ['停车场', 'Car park', 'Автостоянка'],
    ['非机动车', 'Non-motor vehicles (Chinese legal category)', 'Немоторизованные ТС (китайская правовая категория)'],
    ['电动自行车', 'Electric bicycle', 'Электровелосипед'],
    ['小客车', 'Passenger car', 'Легковой автомобиль'],
    ['网约车', 'App-based ride-hailing vehicle', 'Автомобиль сервиса заказа поездок'],
    ['出租车', 'Taxi', 'Такси'],
    ['货运', 'Freight transport', 'Грузовые перевозки'],
    ['物流', 'Logistics', 'Логистика'],
    ['多式联运', 'Multimodal freight transport', 'Мультимодальные грузовые перевозки'],
    ['绿色低碳', 'Green and low-carbon', 'Экологичный и низкоуглеродный'],
    ['新能源', 'New energy (Chinese policy category)', 'Новые источники энергии (категория политики КНР)'],
    ['充电', 'Charging', 'Зарядка'],
    ['碳排放', 'Carbon emissions', 'Углеродные выбросы'],
    ['智慧交通', 'Intelligent transport', 'Интеллектуальный транспорт'],
    ['数据共享', 'Data sharing', 'Совместное использование данных'],
    ['自动驾驶', 'Automated driving', 'Автоматизированное вождение'],
    ['交通治理', 'Transport governance', 'Комплексное управление транспортом'],
    ['精细化', 'Fine-grained management', 'Детальная настройка управления'],
    ['韧性', 'Resilience', 'Устойчивость к сбоям и восстановимость'],
    ['应急', 'Emergency response', 'Реагирование на чрезвычайные ситуации'],
    ['基础设施', 'Infrastructure', 'Инфраструктура'],
    ['养护', 'Maintenance', 'Техническое содержание'],
    ['实施', 'Implementation', 'Реализация'],
    ['评估', 'Evaluation', 'Оценка'],
    ['公众参与', 'Public participation', 'Участие общественности']
  ];
  // Dictionary tones, with word boundaries; tone sandhi is not transcribed.
  const pinyin = [
    'zōnghé jiāotōng tǐxì',
    'jiāotōng guīhuà',
    'gōnggòng jiāotōng',
    'gōnggòng jiāotōng yōuxiān',
    'guǐdào jiāotōng',
    'dìmiàn gōngjiāo',
    'mànxíng jiāotōng',
    'lǜsè jiāotōng',
    'chūxíng jiégòu',
    'chūxíng pǐnzhì',
    'tōngqín',
    'zhízhù',
    'jiāotōng gōngjǐ',
    'jiāotōng yōngdǔ',
    'jiāotōng xūqiú',
    'jiāotōng yītǐhuà',
    'Jīng-Jīn-Jì',
    'shǒudū dūshìquān',
    'héxīnqū',
    'zhōngxīn chéngqū',
    'chéngshì fùzhōngxīn',
    'xīnchéng',
    'tōngqínquān',
    'jiāotōng lángdào',
    'chéngshì gēngxīn',
    'cúnliàng',
    'zēngliàng',
    'jiāotōng chéngzài nénglì',
    'jiāotōng shūniǔ',
    'tiělù kèyùn shūniǔ',
    'hángkōng shūniǔ',
    'jīchǎng',
    'gāosù tiělù',
    'chéngjì tiělù',
    'shìyù (jiāo) tiělù',
    'chéngshì guǐdào jiāotōng',
    'xiànlù',
    'zhàndiǎn',
    'huànchéng',
    'jiēbó',
    'xiánjiē',
    'fúwù shuǐpíng',
    'yùnyíng',
    'gōngjiāo zhuānyòngdào',
    'gōngjiāo zhàntái',
    'quánlíng yǒuhǎo',
    'wú zhàng\'ài',
    'bùxíng',
    'qíxíng',
    'jiànbù yuèqí',
    'rénxíngdào',
    'rénxíng héngdào',
    'mángdào',
    'tiānqiáo',
    'dìxià tōngdào',
    'ānquándǎo',
    'xíngrén yōuxiān xìnhào',
    'lǜdào',
    'bīnshuǐ',
    'línyīn jiēxiàng',
    'shíwǔ fēnzhōng shēnghuóquān',
    'mànxíng wǎngluò',
    'liántōngxìng',
    'biànjiéxìng',
    'shūshìxìng',
    'gāosù gōnglù',
    'chéngshì kuàisùlù',
    'zhǔgànlù',
    'cìgànlù',
    'zhīlù',
    'jiāochākǒu',
    'xìnhào',
    'xiànsù',
    'xiànxíng',
    'tíngchē guǎnlǐ',
    'tíngchēchǎng',
    'fēi jīdòngchē',
    'diàndòng zìxíngchē',
    'xiǎokèchē',
    'wǎngyuēchē',
    'chūzūchē',
    'huòyùn',
    'wùliú',
    'duōshì liányùn',
    'lǜsè dītàn',
    'xīn néngyuán',
    'chōngdiàn',
    'tàn páifàng',
    'zhìhuì jiāotōng',
    'shùjù gòngxiǎng',
    'zìdòng jiàshǐ',
    'jiāotōng zhìlǐ',
    'jīngxìhuà',
    'rènxìng',
    'yìngjí',
    'jīchǔ shèshī',
    'yǎnghù',
    'shíshī',
    'pínggū',
    'gōngzhòng cānyù'
  ];
  const body = document.querySelector('#glossary-table tbody');
  terms.forEach((term, termIndex) => {
    const row = document.createElement('tr');
    row.dataset.originalIndex = termIndex;
    [term[0], pinyin[termIndex], term[1], term[2]].forEach((text, index) => {
      const cell = document.createElement('td');
      cell.textContent = text;
      cell.lang = ['zh-Hans', 'zh-Latn-pinyin', 'en', 'ru'][index];
      row.append(cell);
    });
    body.append(row);
  });
  const toggle = document.getElementById('toggle-glossary');
  const sort = document.getElementById('glossary-sort');
  const direction = document.getElementById('glossary-direction');
  const rows = [...body.rows];
  let collapsed = false;
  function render() {
    const column = Number(sort.value);
    const collator = new Intl.Collator(column === 3 ? 'ru' : 'en', { sensitivity: 'base' });
    const ordered = [...rows].sort((a, b) => {
      if (sort.value === 'original') return Number(a.dataset.originalIndex) - Number(b.dataset.originalIndex);
      const key = column === 0 ? 1 : column;
      return collator.compare(a.cells[key].textContent, b.cells[key].textContent) * (direction.value === 'desc' ? -1 : 1);
    });
    ordered.forEach((row, index) => {
      row.hidden = collapsed && index >= 5;
      body.append(row);
    });
    toggle.setAttribute('aria-expanded', String(!collapsed));
    toggle.textContent = collapsed ? 'Показать все 100 строк' : 'Свернуть до 5 строк';
    direction.disabled = sort.value === 'original';
    document.getElementById('glossary-status').textContent = `Показано ${collapsed ? 5 : rows.length} из ${rows.length}`;
    document.querySelectorAll('#glossary-table th').forEach((th, index) => {
      if (sort.value !== 'original' && index === column) th.setAttribute('aria-sort', direction.value === 'desc' ? 'descending' : 'ascending');
      else th.removeAttribute('aria-sort');
    });
  }
  toggle.addEventListener('click', () => { collapsed = !collapsed; render(); });
  sort.addEventListener('change', render);
  direction.addEventListener('change', render);
  render();
  const clearPrintMode = () => document.body.classList.remove('print-glossary');
  window.addEventListener('afterprint', clearPrintMode);
  document.getElementById('print-glossary').addEventListener('click', () => {
    document.body.classList.add('print-glossary');
    try { window.print(); } finally { clearPrintMode(); }
  });
})();
