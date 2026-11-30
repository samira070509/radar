const userNameEl = document.getElementById('user-name');
const logoutLink = document.querySelector('.sidebar-bottom a[title="Выйти"]');
const checkForm = document.getElementById('check-form');
const linkInput = document.getElementById('link-input');
const checkBtn = document.getElementById('check-btn');
const openListingBtn = document.getElementById('open-listing');
const favBtn = document.getElementById('check-fav-btn');

const resTime = document.getElementById('res-time');
const resVerdict = document.getElementById('res-verdict');
const resSummary = document.getElementById('res-summary');
const resTags = document.getElementById('res-tags');
const resPrice = document.getElementById('res-price');
const resBar = document.getElementById('res-bar');
const resListingPrice = document.getElementById('res-listing-price');
const resMarketPrice = document.getElementById('res-market-price');
const resBenefit = document.getElementById('res-benefit');
const resSources = document.getElementById('res-sources');
const resSourcesNote = document.getElementById('res-sources-note');
const resChecks = document.getElementById('res-checks');
const resRisk = document.getElementById('res-risk');
const resOwnerTitle = document.getElementById('res-owner-title');
const resOwnerText = document.getElementById('res-owner-text');
const resDistrictTitle = document.getElementById('res-district-title');
const resDistrictText = document.getElementById('res-district-text');

const userRaw = localStorage.getItem('radarUser');
if (userRaw && userNameEl) {
  try {
    const user = JSON.parse(userRaw);
    if (user && user.firstName) {
      userNameEl.textContent = user.firstName;
    }
  } catch (e) {}
}

if (logoutLink) {
  logoutLink.addEventListener('click', () => {
    localStorage.removeItem('radarUser');
  });
}

const presets = [
  {
    key: 'asanbay',
    id: 'check-asanbay-68',
    verdict: 'Выгодно: −20%, риск низкий',
    rooms: '2-комн.',
    district: 'Асанбай',
    area: 68,
    price: 68000,
    market: 85000,
    diff: -20,
    bar: 72,
    tags: ['−20% от рынка', 'Собственник', 'Нет дублей'],
    sources: [
      'house.kg · исходное объявление',
      'lalafo.kg · тот же автор и цена',
      'Instagram · совпадений нет'
    ],
    sourcesNote: 'Два источника → одна квартира. Дубль не придёт повторно.',
    checks: [
      'Чужие повторяющиеся фото — не найдены',
      'Слишком низкая цена — нет',
      'Контакты совпадают на площадках'
    ],
    risk: 'Низкий риск',
    riskShort: 'Низкий',
    ownerTitle: 'Похоже, собственник',
    ownerText: 'Один объект в профиле. Нет потока однотипных объявлений.',
    districtTitle: 'Асанбай · район подходит',
    districtText: 'Воздух зимой: умеренный · Парк 300 м · Остановка 450 м · Крупная дорога 900 м'
  },
  {
    key: 'dzhal',
    id: 'check-dzhal-42',
    verdict: 'Выгодно: −18%, риск средний',
    rooms: '1-комн.',
    district: 'Джал',
    area: 42,
    price: 54000,
    market: 66000,
    diff: -18,
    bar: 68,
    tags: ['−18% от рынка', 'Частный агент', 'Нет дублей'],
    sources: [
      'lalafo.kg · исходное объявление',
      'house.kg · совпадений нет',
      'Instagram · сторис 2 дня назад'
    ],
    sourcesNote: 'Два источника → объединили в одну карточку.',
    checks: [
      'Чужие повторяющиеся фото — не найдены',
      'Слишком низкая цена — нет',
      'Найдено ещё 2 объявления у автора'
    ],
    risk: 'Средний риск',
    riskShort: 'Средний',
    ownerTitle: 'Вероятно, частный посредник',
    ownerText: 'В профиле несколько квартир в этом районе за последний месяц.',
    districtTitle: 'Джал · район подходит',
    districtText: 'Воздух зимой: хороший · Парк 600 м · Остановка 200 м · Школа 350 м'
  },
  {
    key: 'center',
    id: 'check-center-45',
    verdict: 'Дороже рынка: +4%, риск средний',
    rooms: 'Студия',
    district: 'Центр',
    area: 45,
    price: 76500,
    market: 73500,
    diff: 4,
    bar: 92,
    tags: ['+4% к рынку', 'Собственник', 'Есть 1 дубль'],
    sources: [
      'Instagram · исходное объявление',
      'house.kg · опубликовано на 1 500 $ дешевле',
      'lalafo.kg · совпадений нет'
    ],
    sourcesNote: 'Нашли дубль на house.kg с ценой ниже — лучше писать туда.',
    checks: [
      'Чужие повторяющиеся фото — не найдены',
      'Слишком низкая цена — нет',
      'Разная цена на двух площадках'
    ],
    risk: 'Средний риск',
    riskShort: 'Средний',
    ownerTitle: 'Похоже, собственник',
    ownerText: 'Объявление размещено с личного аккаунта без массовых публикаций.',
    districtTitle: 'Центр · шумная улица',
    districtText: 'Воздух зимой: ниже среднего · Парк 400 м · Остановка 150 м · Крупная дорога 120 м'
  },
  {
    key: 'vostok',
    id: 'check-vostok-62',
    verdict: 'Выгодно: −12%, риск низкий',
    rooms: '2-комн.',
    district: 'Восток-5',
    area: 62,
    price: 61000,
    market: 69500,
    diff: -12,
    bar: 78,
    tags: ['−12% от рынка', 'Собственник', 'Нет дублей'],
    sources: [
      'house.kg · исходное объявление',
      'lalafo.kg · совпадений нет',
      'Instagram · совпадений нет'
    ],
    sourcesNote: 'Уникальное объявление, повторов на других сайтах нет.',
    checks: [
      'Чужие повторяющиеся фото — не найдены',
      'Слишком низкая цена — нет',
      'Контакты подтверждены'
    ],
    risk: 'Низкий риск',
    riskShort: 'Низкий',
    ownerTitle: 'Похоже, собственник',
    ownerText: 'Один объект в профиле. История публикаций чистая.',
    districtTitle: 'Восток-5 · спокойный квартал',
    districtText: 'Воздух зимой: средний · Парк 550 м · Остановка 250 м · Крупная дорога 500 м'
  }
];

let currentResult = presets[0];

function formatNum(num) {
  return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function getCurrentTimeStr() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

function pickPresetByUrl(url) {
  const text = url.toLowerCase();
  if (text.includes('dzhal') || text.includes('джал') || text.includes('lalafo')) return presets[1];
  if (text.includes('center') || text.includes('центр') || text.includes('instagram')) return presets[2];
  if (text.includes('vostok') || text.includes('восток')) return presets[3];
  return presets[0];
}

function syncFavButton() {
  const saved = isFavorite(currentResult.id);
  favBtn.classList.toggle('saved', saved);
  favBtn.innerHTML = saved
    ? '<i class="ri-star-fill"></i><span>В избранном</span>'
    : '<i class="ri-star-line"></i><span>В избранное</span>';
}

function renderResult(data, url, updateTime) {
  currentResult = data;

  if (updateTime) {
    resTime.textContent = `ПРОВЕРКА ЗАВЕРШЕНА · СЕГОДНЯ, ${getCurrentTimeStr()}`;
  }

  resVerdict.textContent = data.verdict;
  resSummary.textContent = `${data.rooms} · ${data.district} · ${data.area} м² · ${formatNum(data.price)} $`;

  resTags.innerHTML = data.tags
    .map((tag, i) => `<span class="${i === 0 ? 'tag-accent' : 'tag-plain'}">${tag}</span>`)
    .join('');

  resPrice.textContent = `${formatNum(data.price)} $`;
  resBar.style.width = `${data.bar}%`;
  resListingPrice.textContent = `Объявление: ${formatNum(data.price)} $`;
  resMarketPrice.textContent = `Рынок: ${formatNum(data.market)} $`;

  const delta = data.market - data.price;
  resBenefit.textContent = delta >= 0
    ? `Выгода ${formatNum(delta)} $ · по похожим квартирам в районе ${data.district}`
    : `Переплата ${formatNum(Math.abs(delta))} $ · по похожим квартирам в районе ${data.district}`;

  resSources.innerHTML = data.sources.map(line => `<p>${line}</p>`).join('');
  resSourcesNote.textContent = data.sourcesNote;
  resChecks.innerHTML = data.checks.map(line => `<li>${line}</li>`).join('');
  resRisk.textContent = data.risk;
  resOwnerTitle.textContent = data.ownerTitle;
  resOwnerText.textContent = data.ownerText;
  resDistrictTitle.textContent = data.districtTitle;
  resDistrictText.textContent = data.districtText;

  const cleanUrl = url && url.startsWith('http') ? url : 'https://house.kg';
  openListingBtn.href = cleanUrl;

  syncFavButton();
}

checkForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const url = linkInput.value.trim();
  if (!url) {
    linkInput.focus();
    return;
  }

  checkBtn.textContent = 'Проверяем...';
  checkBtn.disabled = true;

  setTimeout(() => {
    const matched = pickPresetByUrl(url);
    renderResult(matched, url, true);
    checkBtn.textContent = 'Проверить';
    checkBtn.disabled = false;
  }, 350);
});

favBtn.addEventListener('click', () => {
  toggleFavorite({
    id: currentResult.id,
    title: `${currentResult.rooms} · ${currentResult.area} м²`,
    district: currentResult.district,
    price: `${formatNum(currentResult.price)} $`,
    diff: currentResult.diff,
    area: `${currentResult.area} м²`,
    risk: currentResult.riskShort,
    details: currentResult.districtText,
    url: linkInput.value.trim() || '#',
    img: 'assets/flat.jpg'
  });
  syncFavButton();
});

renderResult(presets[0], linkInput.value, false);