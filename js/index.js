const heroPrice = document.getElementById('hero-card-price');
const heroDetails = document.getElementById('hero-card-details');
const heroCalc = document.getElementById('hero-card-calc');
const heroStatus = document.getElementById('hero-card-status');
const heroLike = document.getElementById('hero-like');
const heroDislike = document.getElementById('hero-dislike');

const demoFlats = [
  {
    id: 1,
    price: '2-комн., Асанбай, 68 000 $',
    details: 'На 20% ниже рынка · дублей нет · собственник · парк 300 м',
    calc: '1 000 $/м² вместо 1 250 $/м² · дисконт 20%'
  },
  {
    id: 2,
    price: '3-комн., Южный мкр., 72 500 $',
    details: 'На 16% ниже рынка · дублей нет · собственник · парк 400 м',
    calc: '863 $/м² вместо 1 030 $/м² · дисконт 16%'
  },
  {
    id: 3,
    price: '1-комн., Джал, 54 000 $',
    details: 'На 18% ниже рынка · дублей нет · проверено · остановка 200 м',
    calc: '1 285 $/м² вместо 1 570 $/м² · дисконт 18%'
  }
];

let flatIdx = 0;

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

function renderHeroFlat() {
  const item = demoFlats[flatIdx];
  const saved = getFavorites().includes(item.id);

  heroPrice.textContent = item.price;
  heroDetails.textContent = item.details;
  heroCalc.textContent = item.calc;
  heroLike.textContent = saved ? 'В избранном ✓' : 'Подходит';
}

if (heroLike) {
  heroLike.addEventListener('click', () => {
    const item = demoFlats[flatIdx];
    let favs = getFavorites();

    if (favs.includes(item.id)) {
      favs = favs.filter(id => id !== item.id);
      heroStatus.textContent = 'убрано из избранного';
    } else {
      favs.push(item.id);
      heroStatus.textContent = 'сохранено в избранное';
    }

    saveFavorites(favs);
    renderHeroFlat();

    setTimeout(() => {
      heroStatus.textContent = 'сейчас';
    }, 1500);
  });
}

if (heroDislike) {
  heroDislike.addEventListener('click', () => {
    flatIdx = (flatIdx + 1) % demoFlats.length;
    heroStatus.textContent = 'подобран другой вариант';
    renderHeroFlat();

    setTimeout(() => {
      heroStatus.textContent = 'сейчас';
    }, 1500);
  });
}

renderHeroFlat();