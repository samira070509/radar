const userNameEl = document.getElementById('user-name');
const logoutLink = document.querySelector('.sidebar-bottom a[title="Выйти"]');
const searchToggle = document.getElementById('search-toggle');
const searchBox = document.getElementById('dash-search-box');
const searchInput = document.getElementById('dash-search-input');
const periodSelect = document.getElementById('filter-period');
const sortSelect = document.getElementById('filter-sort');
const sidebarDash = document.querySelector('.sidebar-nav a[title="Обзор"]');
const sidebarFav = document.getElementById('sidebar-fav');
const favHeadBtn = document.getElementById('fav-head-btn');
const tbody = document.getElementById('flats-tbody');

const chartTabs = document.querySelectorAll('.chart-tab');
const chartPriceEl = document.getElementById('chart-price');
const chartBadgeEl = document.getElementById('chart-badge');
const chartFootEl = document.getElementById('chart-foot');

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

const chartPresets = {
  '1Ч': {
    price: '1 250 $',
    foot: '−0,1% за час · Бишкек, покупка',
    labels: ['10:00', '10:10', '10:20', '10:30', '10:40', '10:50', '11:00'],
    data: [1254, 1253, 1252, 1255, 1251, 1252, 1250]
  },
  '24Ч': {
    price: '1 250 $',
    foot: '−0,8% за сутки · Бишкек, покупка',
    labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', 'Сейчас'],
    data: [1262, 1260, 1255, 1258, 1253, 1254, 1250]
  },
  '1Н': {
    price: '1 250 $',
    foot: '−1,4% за неделю · Бишкек, покупка',
    labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
    data: [1268, 1265, 1259, 1261, 1256, 1254, 1250]
  },
  '1М': {
    price: '1 250 $',
    foot: '−0,8% за сутки · Бишкек, покупка',
    labels: ['1', '4', '8', '12', '16', '20', '24', '27', '29', '30'],
    data: [1292, 1288, 1262, 1272, 1255, 1246, 1260, 1242, 1256, 1250]
  },
  '1Г': {
    price: '1 250 $',
    foot: '+6,2% за год · Бишкек, покупка',
    labels: ['Янв', 'Мар', 'Май', 'Июл', 'Сен', 'Ноя'],
    data: [1175, 1195, 1220, 1245, 1268, 1250]
  },
  'ВСЕ': {
    price: '1 250 $',
    foot: '+18,4% за всё время · Бишкек, покупка',
    labels: ['2022', '2023', '2024', '2025', '2026'],
    data: [1055, 1120, 1180, 1235, 1250]
  }
};

let currentRange = '1М';
let marketChart = null;

function buildChart() {
  const canvas = document.getElementById('market-chart');
  if (!canvas || typeof Chart === 'undefined') return;

  const ctx = canvas.getContext('2d');
  const isLight = document.body.classList.contains('light');
  const lineColor = isLight ? '#724ca8' : '#ffffff';

  const gradient = ctx.createLinearGradient(0, 0, 0, 140);
  if (isLight) {
    gradient.addColorStop(0, 'rgba(114, 76, 168, 0.22)');
    gradient.addColorStop(1, 'rgba(114, 76, 168, 0.02)');
  } else {
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.20)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0.02)');
  }

  const preset = chartPresets[currentRange];
  chartPriceEl.textContent = preset.price;
  chartBadgeEl.textContent = `Сегодня · ${preset.price} / м²`;
  chartFootEl.textContent = preset.foot;

  const pointRadii = preset.data.map((_, idx) => (idx === preset.data.length - 1 ? 4 : 0));

  if (marketChart) {
    marketChart.destroy();
  }

  marketChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: preset.labels,
      datasets: [
        {
          data: preset.data,
          borderColor: lineColor,
          borderWidth: 1.8,
          fill: true,
          backgroundColor: gradient,
          tension: 0.08,
          pointRadius: pointRadii,
          pointBackgroundColor: lineColor,
          pointHoverRadius: 5
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          displayColors: false,
          callbacks: {
            label: (context) => `${context.parsed.y} $ / м²`
          }
        }
      },
      scales: {
        x: { display: false },
        y: { display: false, grace: '12%' }
      }
    }
  });
}

chartTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    chartTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentRange = tab.dataset.range;
    buildChart();
  });
});

const observer = new MutationObserver(() => {
  buildChart();
});
observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

const listings = [
  {
    id: 1,
    title: '2-комнатная · 68 м²',
    
    district: 'Асанбай',
    price: 68000,
    diff: -20,
    area: 68,
    risk: 'Низкий',
    period: ['24h', '7d', '30d'],
    img: 'assets/flat.jpg'
  },
  {
    id: 2,
    title: '3-комнатная · 84 м²',
    district: 'Южный мкр.',
    floor: '4/9 этаж', 
    note: '−16% от рынка · Низкий риск',
    price: 72500,
    diff: -16,
    area: 84,
    risk: 'Низкий',
    period: ['24h', '7d', '30d'],
    img: 'assets/flat.jpg'
  },
  {
    id: 3,
    title: '1-комнатная · 42 м²',
    district: 'Джал',
    floor: '6/12 этаж', 
    note: '−18% от рынка · Средний риск. Проверьте документы.',
    price: 54000,
    diff: -18,
    area: 42,
    risk: 'Средний',
    period: ['24h', '7d', '30d'],
    img: 'assets/flat.jpg'
  },
  {
    id: 4,
    title: 'Студия · 45 м²',
    district: 'Центр',
    price: 76500,
    diff: 4,
    area: 45,
    risk: 'Средний',
    period: ['24h', '7d', '30d'],
    img: 'assets/flat.jpg'
  },
  {
    id: 5,
    title: '2-комнатная · 62 м²',
    district: 'Восток-5',
    price: 61000,
    diff: -12,
    area: 62,
    risk: 'Низкий',
    period: ['7d', '30d'],
    img: 'assets/flat.jpg'
  }
];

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

function formatPrice(num) {
  return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' $';
}

function syncFavUI() {
  const onlyFav = sortSelect.value === 'fav';

  if (favHeadBtn) {
    favHeadBtn.classList.toggle('active', onlyFav);
    const icon = favHeadBtn.querySelector('i');
    if (icon) icon.className = onlyFav ? 'ri-star-fill' : 'ri-star-line';
  }

  if (sidebarFav && sidebarDash) {
    sidebarFav.classList.toggle('active', onlyFav);
    sidebarDash.classList.toggle('active', !onlyFav);
  }
}

function toggleFavFilter() {
  sortSelect.value = sortSelect.value === 'fav' ? 'discount' : 'fav';
  renderTable();
}

function renderTable() {
  syncFavUI();

  const period = periodSelect.value;
  const sort = sortSelect.value;
  const query = searchInput.value.trim().toLowerCase();
  const favs = getFavorites();

  let items = listings.filter(item => item.period.includes(period));

  if (query) {
    items = items.filter(item =>
      item.title.toLowerCase().includes(query) ||
      item.district.toLowerCase().includes(query)
    );
  }

  if (sort === 'fav') {
    items = items.filter(item => favs.includes(item.id));
  } else if (sort === 'discount') {
    items.sort((a, b) => a.diff - b.diff);
  } else if (sort === 'cheap') {
    items.sort((a, b) => a.price - b.price);
  } else if (sort === 'area') {
    items.sort((a, b) => b.area - a.area);
  }

  tbody.innerHTML = '';

  if (items.length === 0) {
    const emptyText = sort === 'fav'
      ? 'В избранном пока пусто. Нажмите на звёздочку справа от нужной квартиры.'
      : 'Ничего не найдено по выбранному фильтру.';
    tbody.innerHTML = `<tr><td colspan="6" style="color: var(--muted); padding: 24px 0;">${emptyText}</td></tr>`;
    return;
  }

  items.forEach(item => {
    const isFav = favs.includes(item.id);
    const diffText = item.diff > 0 ? `+${item.diff}%` : `−${Math.abs(item.diff)}%`;
    const diffClass = item.diff <= 0 ? 'diff-good' : 'diff-bad';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <div class="flat-cell">
          <div class="flat-thumb"><img src="${item.img}" alt="${item.title}"></div>
          <div>
            <div class="flat-name">${item.title}</div>
            <div class="flat-district">${item.district}</div>
          </div>
        </div>
      </td>
      <td class="flat-price">${formatPrice(item.price)}</td>
      <td class="${diffClass}">${diffText}</td>
      <td>${item.area} м²</td>
      <td class="flat-risk">${item.risk}</td>
      <td>
        <button type="button" class="fav-btn ${isFav ? 'active' : ''}" data-id="${item.id}">
          <i class="${isFav ? 'ri-star-fill' : 'ri-star-line'}"></i>
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll('.fav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      let favList = getFavorites();
      if (favList.includes(id)) {
        favList = favList.filter(x => x !== id);
      } else {
        favList.push(id);
      }
      saveFavorites(favList);
      renderTable();
    });
  });
}

searchToggle.addEventListener('click', () => {
  searchBox.classList.toggle('hidden');
  if (!searchBox.classList.contains('hidden')) {
    searchInput.focus();
  }
});

searchInput.addEventListener('input', renderTable);
periodSelect.addEventListener('change', renderTable);
sortSelect.addEventListener('change', renderTable);

if (favHeadBtn) {
  favHeadBtn.addEventListener('click', toggleFavFilter);
}

if (sidebarFav) {
  sidebarFav.addEventListener('click', (e) => {
    e.preventDefault();
    toggleFavFilter();
  });
}

if (sidebarDash) {
  sidebarDash.addEventListener('click', (e) => {
    if (sortSelect.value === 'fav') {
      e.preventDefault();
      sortSelect.value = 'discount';
      renderTable();
    }
  });
}

buildChart();
renderTable();
const listingModal = document.getElementById('listing-modal');
const lmDistrict = document.getElementById('lm-district');
const lmImg = document.getElementById('lm-img');
const lmTitle = document.getElementById('lm-title');
const lmPrice = document.getElementById('lm-price');
const lmNote = document.getElementById('lm-note');
const lmLike = document.getElementById('lm-like');
const lmSkip = document.getElementById('lm-skip');
const lmClose = document.getElementById('lm-close');
const lmCloseX = document.getElementById('lm-close-x');

let activeModalId = null;

function openListingModal(item) {
  activeModalId = item.id;
  lmDistrict.textContent = item.district === 'Южный мкр.' ? 'Южный микрорайон' : item.district;
  lmImg.src = item.img;
  lmTitle.textContent = item.floor ? `${item.title} · ${item.floor}` : item.title;
  lmPrice.textContent = formatPrice(item.price);
  lmNote.innerHTML = `${item.note || ''}<br>Демонстрационное объявление.`;
  lmLike.textContent = getFavorites().includes(item.id) ? 'В избранном ✓' : 'Подходит';
  listingModal.classList.remove('hidden');
}

function closeListingModal() {
  listingModal.classList.add('hidden');
}

tbody.addEventListener('click', (e) => {
  if (e.target.closest('.fav-btn')) return;
  const row = e.target.closest('tr');
  if (!row) return;
  const favBtn = row.querySelector('.fav-btn');
  if (!favBtn) return;

  const id = Number(favBtn.dataset.id);
  if (id === 1) {
    window.location.href = 'flat.html';
    return;
  }

  const flat = listings.find(x => x.id === id);
  if (flat) openListingModal(flat);
});

lmLike.addEventListener('click', () => {
  if (!activeModalId) return;
  let favs = getFavorites();
  if (favs.includes(activeModalId)) {
    favs = favs.filter(x => x !== activeModalId);
  } else {
    favs.push(activeModalId);
  }
  saveFavorites(favs);
  lmLike.textContent = favs.includes(activeModalId) ? 'В избранном ✓' : 'Подходит';
  renderTable();
});

lmSkip.addEventListener('click', () => {
  if (activeModalId) {
    saveFavorites(getFavorites().filter(x => x !== activeModalId));
    renderTable();
  }
  closeListingModal();
});

lmClose.addEventListener('click', closeListingModal);
lmCloseX.addEventListener('click', closeListingModal);
listingModal.addEventListener('click', (e) => {
  if (e.target === listingModal) closeListingModal();
});