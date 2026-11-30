const heroMain = document.getElementById('hero-main');
const heroCard = document.getElementById('hero-card');
const heroPrice = document.getElementById('hero-card-price');
const heroDetails = document.getElementById('hero-card-details');
const heroStatus = document.getElementById('hero-card-status');
const heroLike = document.getElementById('hero-like');
const heroDislike = document.getElementById('hero-dislike');

const ratios = [0.55, 0.32, 0.74, 0.45];
let variantIndex = 0;

function formatNum(num) {
  return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function renderHeroCard(cfg) {
  const step = cfg.deal === 'Аренда' ? 50 : 1000;
  const suffix = cfg.deal === 'Аренда' ? '$ / мес' : '$';
  const ratio = ratios[variantIndex % ratios.length];
  const price = Math.round((cfg.min + (cfg.max - cfg.min) * ratio) / step) * step;

  const roomShort = cfg.room === '4+' ? '4+ комн.' : `${cfg.room}-комн.`;
  const district = cfg.districts && cfg.districts.length > 0
    ? cfg.districts[variantIndex % cfg.districts.length]
    : 'Бишкек';

  heroPrice.textContent = `${roomShort}, ${district}, ${formatNum(price)} ${suffix}`;

  const f = cfg.features || {};
  const details = [];
  details.push(f.below ? 'На 20% ниже рынка' : 'Хорошая цена');
  details.push('дублей нет');
  details.push('собственник');
  if (f.park) details.push('парк 300 м');
  if (f.stop) details.push('остановка 2 мин');
  if (f.air) details.push('чистый воздух');

  heroDetails.textContent = details.join(' · ');
  heroCard.classList.remove('hidden');
  heroMain.classList.remove('no-card');
}

const savedRaw = localStorage.getItem('radarSearch');
let savedConfig = null;

if (savedRaw) {
  try {
    savedConfig = JSON.parse(savedRaw);
    if (savedConfig && savedConfig.configured) {
      renderHeroCard(savedConfig);
    }
  } catch (e) {}
}

if (heroLike) {
  heroLike.addEventListener('click', () => {
    heroStatus.textContent = 'сохранено в избранное';
    setTimeout(() => {
      heroStatus.textContent = 'сейчас';
    }, 1500);
  });
}

if (heroDislike) {
  heroDislike.addEventListener('click', () => {
    if (!savedConfig) return;
    variantIndex += 1;
    heroStatus.textContent = 'новый вариант';
    renderHeroCard(savedConfig);
    setTimeout(() => {
      heroStatus.textContent = 'сейчас';
    }, 1200);
  });
}

const headerLogin = document.getElementById('header-login');
const headerStart = document.getElementById('header-start');
const userRaw = localStorage.getItem('radarUser');

if (userRaw && headerLogin && headerStart) {
  try {
    const user = JSON.parse(userRaw);
    if (user && user.firstName) {
      headerStart.textContent = user.firstName;
      headerStart.href = 'search.html';
      headerLogin.textContent = 'Выйти';
      headerLogin.href = '#';
      headerLogin.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('radarUser');
        window.location.reload();
      });
    }
  } catch (e) {}
}