const userNameEl = document.getElementById('user-name');
const logoutLink = document.querySelector('.sidebar-bottom a[title="Выйти"]');

const galleryMain = document.getElementById('gallery-main');
const thumbBtns = document.querySelectorAll('.thumb-btn');

const galleryModal = document.getElementById('gallery-modal');
const galleryTitle = document.getElementById('gallery-modal-title');
const galleryImg = document.getElementById('gallery-modal-img');
const galleryPhotoWrap = document.getElementById('gallery-photo-wrap');
const galleryPrev = document.getElementById('gallery-prev');
const galleryNext = document.getElementById('gallery-next');
const galleryClose = document.getElementById('gallery-close');
const galleryCloseX = document.getElementById('gallery-close-x');

const favModal = document.getElementById('fav-modal');
const openFavBtn = document.getElementById('open-fav-modal');
const favClose = document.getElementById('fav-close');
const favCloseX = document.getElementById('fav-close-x');
const favModalList = document.getElementById('fav-modal-list');

const btnFit = document.getElementById('btn-fit');
const btnNotFit = document.getElementById('btn-not-fit');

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

const galleryPhotos = [
  { title: 'Гостиная · 1 / 4', src: 'assets/flat.jpg', isPlan: false },
  { title: 'Кухня · 2 / 4', src: 'assets/flat-kitchen.jpg', isPlan: false },
  { title: 'Спальня · 3 / 4', src: 'assets/flat-bedroom.jpg', isPlan: false },
  { title: 'Планировка · пример · 4 / 4', src: 'assets/flat-plan.jpg', isPlan: true }
];

const catalog = [
  { id: 1, title: '2-комнатная · 68 м²', district: 'Асанбай', price: '68 000 $', link: 'flat.html' },
  { id: 2, title: '3-комнатная · 84 м²', district: 'Южный мкр.', price: '72 500 $', link: 'dashboard.html' },
  { id: 3, title: '1-комнатная · 42 м²', district: 'Джал', price: '54 000 $', link: 'dashboard.html' },
  { id: 4, title: 'Студия · 45 м²', district: 'Центр', price: '76 500 $', link: 'dashboard.html' },
  { id: 5, title: '2-комнатная · 62 м²', district: 'Восток-5', price: '61 000 $', link: 'dashboard.html' },
  { id: 102, title: '2-комнатная · 74 м²', district: 'Асанбай', price: '71 500 $', link: 'district.html' },
  { id: 103, title: '3-комнатная · 92 м²', district: 'Асанбай', price: '84 000 $', link: 'district.html' }
];

let photoIndex = 0;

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

function syncFitButton() {
  const saved = getFavorites().includes(1);
  btnFit.textContent = saved ? 'В избранном ✓' : 'Подходит';
}

function openGallery(idx) {
  photoIndex = (idx + galleryPhotos.length) % galleryPhotos.length;
  const item = galleryPhotos[photoIndex];
  galleryTitle.textContent = item.title;
  galleryImg.src = item.src;
  galleryPhotoWrap.classList.toggle('plan-mode', item.isPlan);
  galleryModal.classList.remove('hidden');
}

function closeGallery() {
  galleryModal.classList.add('hidden');
}

function renderFavModal() {
  const favIds = getFavorites();
  const items = catalog.filter(item => favIds.includes(item.id));
  favModalList.innerHTML = '';

  if (items.length === 0) {
    favModalList.innerHTML = '<p class="fav-empty-msg">Пока ничего нет. Нажмите «Подходит» или звёздочку у квартиры, чтобы добавить её сюда.</p>';
    return;
  }

  items.forEach(item => {
    const row = document.createElement('div');
    row.className = 'fav-item-row';
    row.innerHTML = `
      <a href="${item.link}" class="fav-item-info">
        <span class="fav-item-title">${item.title}</span>
        <span class="fav-item-sub">${item.district}</span>
      </a>
      <div class="fav-item-right">
        <span class="fav-item-price">${item.price}</span>
        <button type="button" class="btn-dark btn-sm fav-del" data-id="${item.id}">Убрать</button>
      </div>
    `;
    favModalList.appendChild(row);
  });

  favModalList.querySelectorAll('.fav-del').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      saveFavorites(getFavorites().filter(x => x !== id));
      syncFitButton();
      renderFavModal();
    });
  });
}

galleryMain.addEventListener('click', () => openGallery(0));

thumbBtns.forEach(btn => {
  btn.addEventListener('click', () => openGallery(Number(btn.dataset.index)));
});

galleryPrev.addEventListener('click', () => openGallery(photoIndex - 1));
galleryNext.addEventListener('click', () => openGallery(photoIndex + 1));
galleryClose.addEventListener('click', closeGallery);
galleryCloseX.addEventListener('click', closeGallery);

galleryModal.addEventListener('click', (e) => {
  if (e.target === galleryModal) closeGallery();
});

openFavBtn.addEventListener('click', (e) => {
  e.preventDefault();
  renderFavModal();
  favModal.classList.remove('hidden');
});

favClose.addEventListener('click', () => favModal.classList.add('hidden'));
favCloseX.addEventListener('click', () => favModal.classList.add('hidden'));

favModal.addEventListener('click', (e) => {
  if (e.target === favModal) favModal.classList.add('hidden');
});

btnFit.addEventListener('click', () => {
  let favs = getFavorites();
  if (favs.includes(1)) {
    favs = favs.filter(x => x !== 1);
  } else {
    favs.push(1);
  }
  saveFavorites(favs);
  syncFitButton();
});

btnNotFit.addEventListener('click', () => {
  saveFavorites(getFavorites().filter(x => x !== 1));
  syncFitButton();
  window.location.href = 'dashboard.html';
});

document.addEventListener('keydown', (e) => {
  if (!galleryModal.classList.contains('hidden')) {
    if (e.key === 'ArrowRight') openGallery(photoIndex + 1);
    if (e.key === 'ArrowLeft') openGallery(photoIndex - 1);
    if (e.key === 'Escape') closeGallery();
  } else if (!favModal.classList.contains('hidden') && e.key === 'Escape') {
    favModal.classList.add('hidden');
  }
});

syncFitButton();