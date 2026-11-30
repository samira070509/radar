const userNameEl = document.getElementById('user-name');
const logoutLink = document.querySelector('.sidebar-bottom a[title="Выйти"]');

const flatCaption = document.getElementById('flat-caption');
const flatPrice = document.getElementById('flat-price');
const flatSub = document.getElementById('flat-sub');
const flatBadge = document.getElementById('flat-badge');
const flatChecks = document.getElementById('flat-checks');
const flatMeta = document.getElementById('flat-meta');
const flatLikeBtn = document.getElementById('flat-like');
const flatSkipBtn = document.getElementById('flat-skip');
const setupAsanbayBtn = document.getElementById('setup-asanbay');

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

const districtFlats = [
  {
    id: 1,
    caption: '68 м² · 2 комнаты',
    price: '68 000 $',
    sub: 'Асанбай · 2-комн. · 5/10 этаж',
    badge: '−20% от рынка',
    checks: ['✓ Нет дублей', '✓ Собственник'],
    meta: 'Риск низкий · house.kg + lalafo.kg'
  },
  {
    id: 102,
    caption: '74 м² · 2 комнаты',
    price: '71 500 $',
    sub: 'Асанбай · 2-комн. · 7/12 этаж',
    badge: '−15% от рынка',
    checks: ['✓ Нет дублей', '✓ Собственник'],
    meta: 'Риск низкий · house.kg'
  },
  {
    id: 103,
    caption: '92 м² · 3 комнаты',
    price: '84 000 $',
    sub: 'Асанбай · 3-комн. · 4/9 этаж',
    badge: '−17% от рынка',
    checks: ['✓ Нет дублей', '✓ Проверено'],
    meta: 'Риск низкий · lalafo.kg + Instagram'
  }
];

let flatIndex = 0;

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem('radarFavorites')) || [];
  } catch (e) {
    return [];
  }
}

function saveFavorites(ids) {
  localStorage.setItem('radarFavorites', JSON.stringify(ids));
}

function renderFlat() {
  const item = districtFlats[flatIndex];
  const favs = getFavorites();
  const isSaved = favs.includes(item.id);

  flatCaption.textContent = item.caption;
  flatPrice.textContent = item.price;
  flatSub.textContent = item.sub;
  flatBadge.textContent = item.badge;
  flatChecks.innerHTML = item.checks.map(c => `<span>${c}</span>`).join('');
  flatMeta.textContent = item.meta;
  flatLikeBtn.textContent = isSaved ? 'В избранном ✓' : 'Подходит';
}

flatLikeBtn.addEventListener('click', () => {
  const item = districtFlats[flatIndex];
  let favs = getFavorites();

  if (favs.includes(item.id)) {
    favs = favs.filter(id => id !== item.id);
  } else {
    favs.push(item.id);
  }

  saveFavorites(favs);
  renderFlat();
});

flatSkipBtn.addEventListener('click', () => {
  flatIndex = (flatIndex + 1) % districtFlats.length;
  renderFlat();
});

setupAsanbayBtn.addEventListener('click', () => {
  localStorage.setItem('radarSearch', JSON.stringify({
    configured: true,
    deal: 'Покупка',
    districts: ['Асанбай'],
    min: 50000,
    max: 80000,
    room: '2',
    features: { air: true, park: true, stop: true, below: true }
  }));
  window.location.href = 'search.html';
});

renderFlat();