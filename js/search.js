const dealBtns = document.querySelectorAll('.deal-btn');
const districtChips = document.querySelectorAll('.chip');
const roomBtns = document.querySelectorAll('.room-btn');
const checkboxes = document.querySelectorAll('.check-item input[type="checkbox"]');

const priceMinInput = document.getElementById('price-min');
const priceMaxInput = document.getElementById('price-max');
const rangeMin = document.getElementById('range-min');
const rangeMax = document.getElementById('range-max');
const rangeFill = document.getElementById('range-fill');

const previewWrap = document.getElementById('preview-wrap');
const previewPrice = document.getElementById('preview-price');
const previewDetails = document.getElementById('preview-details');
const previewStatus = document.getElementById('preview-status');
const summaryDeal = document.getElementById('summary-deal');
const summaryDistricts = document.getElementById('summary-districts');
const summaryBudget = document.getElementById('summary-budget');
const btnLike = document.getElementById('btn-like');
const btnDislike = document.getElementById('btn-dislike');
const saveBtn = document.getElementById('save-search');

const dealConfig = {
  'Покупка': { min: 20000, max: 200000, step: 1000, defaultMin: 50000, defaultMax: 80000, suffix: '$' },
  'Аренда': { min: 200, max: 2500, step: 50, defaultMin: 450, defaultMax: 800, suffix: '$ / мес' }
};

const roomWords = {
  '1': '1 комната',
  '2': '2 комнаты',
  '3': '3 комнаты',
  '4+': '4+ комнат'
};

let currentDeal = 'Покупка';
const sampleRatios = [0.6, 0.35, 0.78, 0.48];
let sampleIndex = 0;

function formatNum(num) {
  return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function parseNum(str) {
  return Number(String(str).replace(/\D/g, '')) || 0;
}

function updateSliderFill() {
  const cfg = dealConfig[currentDeal];
  const minVal = Number(rangeMin.value);
  const maxVal = Number(rangeMax.value);
  const left = ((minVal - cfg.min) / (cfg.max - cfg.min)) * 100;
  const right = ((maxVal - cfg.min) / (cfg.max - cfg.min)) * 100;

  rangeFill.style.left = left + '%';
  rangeFill.style.width = (right - left) + '%';
}

function getActiveDistricts() {
  return Array.from(districtChips)
    .filter(chip => chip.classList.contains('active'))
    .map(chip => chip.textContent.trim());
}

function getActiveRoom() {
  const active = document.querySelector('.room-btn.active');
  return active ? active.dataset.room : '2';
}

function getCheckedFeatures() {
  const features = {};
  checkboxes.forEach(box => {
    features[box.dataset.feature] = box.checked;
  });
  return features;
}

function updatePreview(shouldSave) {
  const cfg = dealConfig[currentDeal];
  const minVal = Number(rangeMin.value);
  const maxVal = Number(rangeMax.value);
  const districts = getActiveDistricts();
  const room = getActiveRoom();
  const features = getCheckedFeatures();

  const ratio = sampleRatios[sampleIndex % sampleRatios.length];
  const samplePrice = Math.round((minVal + (maxVal - minVal) * ratio) / cfg.step) * cfg.step;
  const roomShort = room === '4+' ? '4+ комн.' : `${room}-комн.`;
  const mainDistrict = districts.length > 0
    ? districts[sampleIndex % districts.length]
    : 'Бишкек';

  previewPrice.textContent = `${roomShort}, ${mainDistrict}, ${formatNum(samplePrice)} ${cfg.suffix}`;

  const details = [];
  details.push(features.below ? 'На 20% ниже рынка' : 'Хорошая цена');
  details.push('дублей нет');
  details.push('собственник');
  if (features.park) details.push('парк 300 м');
  if (features.stop) details.push('остановка 2 мин');
  if (features.air) details.push('чистый воздух');
  previewDetails.textContent = details.join(' · ');

  summaryDeal.textContent = `${currentDeal} · ${roomWords[room]}`;

  if (districts.length === 0) {
    summaryDistricts.textContent = 'Любой район';
  } else if (districts.length === 1) {
    summaryDistricts.textContent = districts[0];
  } else if (districts.length === 2) {
    summaryDistricts.textContent = `${districts[0]} и ${districts[1]}`;
  } else {
    summaryDistricts.textContent = districts.join(', ');
  }

  summaryBudget.textContent = `${formatNum(minVal)}–${formatNum(maxVal)} ${cfg.suffix}`;

  if (shouldSave) {
    previewWrap.classList.remove('hidden');
    localStorage.setItem('radarSearch', JSON.stringify({
      configured: true,
      deal: currentDeal,
      districts,
      min: minVal,
      max: maxVal,
      room,
      features
    }));
  }
}

function syncFromSlider(changed) {
  const cfg = dealConfig[currentDeal];
  const gap = cfg.step * 2;
  let minVal = Number(rangeMin.value);
  let maxVal = Number(rangeMax.value);

  if (maxVal - minVal < gap) {
    if (changed === 'min') {
      minVal = maxVal - gap;
      rangeMin.value = minVal;
    } else {
      maxVal = minVal + gap;
      rangeMax.value = maxVal;
    }
  }

  priceMinInput.value = formatNum(minVal);
  priceMaxInput.value = formatNum(maxVal);
  updateSliderFill();
  updatePreview(true);
}

function syncFromInputs() {
  const cfg = dealConfig[currentDeal];
  const gap = cfg.step * 2;
  let minVal = parseNum(priceMinInput.value);
  let maxVal = parseNum(priceMaxInput.value);

  minVal = Math.max(cfg.min, Math.min(minVal, cfg.max - gap));
  maxVal = Math.min(cfg.max, Math.max(maxVal, minVal + gap));

  rangeMin.value = minVal;
  rangeMax.value = maxVal;
  priceMinInput.value = formatNum(minVal);
  priceMaxInput.value = formatNum(maxVal);
  updateSliderFill();
  updatePreview(true);
}

function applyDealConfig(deal, minVal, maxVal, shouldSave) {
  currentDeal = deal;
  const cfg = dealConfig[deal];
  const startMin = minVal !== undefined ? minVal : cfg.defaultMin;
  const startMax = maxVal !== undefined ? maxVal : cfg.defaultMax;

  rangeMin.min = cfg.min;
  rangeMin.max = cfg.max;
  rangeMin.step = cfg.step;
  rangeMin.value = startMin;

  rangeMax.min = cfg.min;
  rangeMax.max = cfg.max;
  rangeMax.step = cfg.step;
  rangeMax.value = startMax;

  priceMinInput.value = formatNum(startMin);
  priceMaxInput.value = formatNum(startMax);
  updateSliderFill();
  updatePreview(shouldSave);
}

function loadSavedState() {
  const savedRaw = localStorage.getItem('radarSearch');
  if (!savedRaw) {
    updateSliderFill();
    updatePreview(false);
    return;
  }

  try {
    const saved = JSON.parse(savedRaw);
    if (!saved || !saved.configured) {
      updateSliderFill();
      updatePreview(false);
      return;
    }

    dealBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.deal === saved.deal);
    });

    districtChips.forEach(chip => {
      chip.classList.toggle('active', saved.districts.includes(chip.textContent.trim()));
    });

    roomBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.room === saved.room);
    });

    checkboxes.forEach(box => {
      if (saved.features && box.dataset.feature in saved.features) {
        box.checked = saved.features[box.dataset.feature];
      }
    });

    applyDealConfig(saved.deal || 'Покупка', saved.min, saved.max, true);
  } catch (e) {
    updateSliderFill();
    updatePreview(false);
  }
}

dealBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    dealBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    applyDealConfig(btn.dataset.deal, undefined, undefined, true);
  });
});

districtChips.forEach(chip => {
  chip.addEventListener('click', () => {
    chip.classList.toggle('active');
    updatePreview(true);
  });
});

roomBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    roomBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    updatePreview(true);
  });
});

checkboxes.forEach(box => {
  box.addEventListener('change', () => updatePreview(true));
});

rangeMin.addEventListener('input', () => syncFromSlider('min'));
rangeMax.addEventListener('input', () => syncFromSlider('max'));
priceMinInput.addEventListener('change', syncFromInputs);
priceMaxInput.addEventListener('change', syncFromInputs);

btnLike.addEventListener('click', () => {
  previewStatus.textContent = 'сохранено в избранное';
  setTimeout(() => {
    previewStatus.textContent = 'сейчас';
  }, 1500);
});

btnDislike.addEventListener('click', () => {
  sampleIndex += 1;
  previewStatus.textContent = 'подбираем другой вариант';
  updatePreview(true);
  setTimeout(() => {
    previewStatus.textContent = 'сейчас';
  }, 1200);
});

saveBtn.addEventListener('click', (e) => {
  e.preventDefault();
  updatePreview(true);
  saveBtn.textContent = 'Сохранено ✓';
  setTimeout(() => {
    saveBtn.textContent = 'Далее → Подключить Telegram';
  }, 1500);
});

loadSavedState();