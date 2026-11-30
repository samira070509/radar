const logoutLink = document.querySelector('.sidebar-bottom a[title="Выйти"]');
const pageTitle = document.getElementById('cal-page-title');

const viewCalendar = document.getElementById('view-calendar');
const viewForm = document.getElementById('view-form');
const viewSuccess = document.getElementById('view-success');

const btnOpenForm = document.getElementById('btn-open-form');
const btnCancelForm = document.getElementById('btn-cancel-form');
const btnEditEvent = document.getElementById('btn-edit-event');
const btnToCalendar = document.getElementById('btn-to-calendar');

const calGridBody = document.getElementById('cal-grid-body');
const calHours = document.getElementById('cal-hours');
const calColumns = document.querySelectorAll('.cal-col');
const upcomingCount = document.getElementById('upcoming-count');
const upcomingList = document.getElementById('upcoming-list');
const upcomingFooter = document.getElementById('upcoming-footer');

const eventForm = document.getElementById('event-form');
const typeBtns = document.querySelectorAll('.type-btn');
const listingInput = document.getElementById('ev-listing');
const contactInput = document.getElementById('ev-contact');
const daySelect = document.getElementById('ev-day');
const durationSelect = document.getElementById('ev-duration');
const timeSlotsWrap = document.getElementById('time-slots');
const timePrevBtn = document.getElementById('time-prev');
const timeNextBtn = document.getElementById('time-next');
const timeCustomInput = document.getElementById('ev-time-custom');
const placeLabel = document.getElementById('ev-place-label');
const placeInput = document.getElementById('ev-place');
const remindBtns = document.querySelectorAll('.remind-btn');
const dealBtns = document.querySelectorAll('.deal-opt-btn');

const planType = document.getElementById('plan-type');
const planObject = document.getElementById('plan-object');
const planDatetime = document.getElementById('plan-datetime');
const planStatus = document.getElementById('plan-status');

const sucTitle = document.getElementById('suc-title');
const sucDate = document.getElementById('suc-date');
const sucTime = document.getElementById('suc-time');
const sucListing = document.getElementById('suc-listing');
const sucMeta = document.getElementById('suc-meta');
const sucPlaceLabel = document.getElementById('suc-place-label');
const sucPlace = document.getElementById('suc-place');
const sucRemind = document.getElementById('suc-remind');
const tipsTitle = document.getElementById('tips-title');
const tipsList = document.getElementById('tips-list');

if (logoutLink) {
  logoutLink.addEventListener('click', () => {
    localStorage.removeItem('radarUser');
  });
}

const daysInfo = [
  { short: '22 июня', full: '22 июня 2026 · понедельник', upper: '22 ИЮНЯ · ПОНЕДЕЛЬНИК' },
  { short: '23 июня', full: '23 июня 2026 · вторник', upper: '23 ИЮНЯ · ВТОРНИК' },
  { short: '24 июня', full: '24 июня 2026 · среда', upper: '24 ИЮНЯ · СРЕДА' },
  { short: '25 июня', full: '25 июня 2026 · четверг', upper: '25 ИЮНЯ · ЧЕТВЕРГ' },
  { short: '26 июня', full: '26 июня 2026 · пятница', upper: '26 ИЮНЯ · ПЯТНИЦА' },
  { short: '27 июня', full: '27 июня 2026 · суббота', upper: '27 ИЮНЯ · СУББОТА' },
  { short: '28 июня', full: '28 июня 2026 · воскресенье', upper: '28 ИЮНЯ · ВОСКРЕСЕНЬЕ' }
];

const dealPresets = {
  buy: {
    label: 'Покупка',
    listing: 'Покупка · 2-комнатная в Асанбае · 68 м²',
    shortListing: '2-комнатная · 68 м² · Асанбай',
    rooms: '2-комнатная · 68 м²',
    district: 'Асанбай',
    price: '68 000 $',
    area: '68 м²',
    placeViewing: 'У дома · Асанбай, адрес уточнить у собственника',
    placeCall: 'Телефон · номер в объявлении',
    contact: 'Собственник · контакт из объявления',
    who: 'Собственник'
  },
  rent: {
    label: 'Аренда',
    listing: 'Аренда · 1-комнатная в Джале · 42 м²',
    shortListing: '1-комнатная · 42 м² · Джал',
    rooms: '1-комнатная · 42 м²',
    district: 'Джал',
    price: '550 $ / мес',
    area: '42 м²',
    placeViewing: 'У дома · Джал, адрес уточнить у агента',
    placeCall: 'Телефон · номер в объявлении',
    contact: 'Агент · контакт из объявления',
    who: 'Агент'
  }
};

const defaultEvents = [
  {
    id: 1,
    type: 'viewing',
    deal: 'buy',
    day: 0,
    start: '10:00',
    duration: 45,
    title: 'Просмотр квартиры',
    shortTitle: 'Просмотр',
    district: 'Асанбай',
    listingText: 'Покупка · Асанбай · 68 м²',
    shortListing: '2-комнатная · 68 м² · Асанбай',
    price: '68 000 $',
    area: '68 м²',
    who: 'Собственник',
    contact: 'Собственник · контакт из объявления',
    place: 'У дома · Асанбай, адрес уточнить у собственника',
    remind: 'За 30 минут',
    metaLine: 'Покупка · Асанбай · 68 м²',
    subLine: 'Собственник · 45 минут'
  },
  {
    id: 2,
    type: 'call',
    deal: 'rent',
    day: 1,
    start: '12:00',
    duration: 30,
    title: 'Созвон с агентом',
    shortTitle: 'Созвон',
    district: 'Джал · аренда',
    listingText: 'Аренда · Джал · 42 м²',
    shortListing: '1-комнатная · 42 м² · Джал',
    price: '550 $ / мес',
    area: '42 м²',
    who: 'Агент',
    contact: 'Агент · контакт из объявления',
    place: 'Телефон · номер в объявлении',
    remind: 'За 30 минут',
    metaLine: 'Аренда · Джал · 42 м²',
    subLine: 'Телефон · 30 минут'
  }
];

const allTimeSlots = [];
for (let h = 8; h <= 22; h++) {
  const hh = String(h).padStart(2, '0');
  allTimeSlots.push(`${hh}:00`);
  if (h < 22) allTimeSlots.push(`${hh}:30`);
}

const VISIBLE_SLOTS = 4;
let slotOffset = allTimeSlots.indexOf('16:00');

let formState = {
  type: 'viewing',
  deal: 'buy',
  start: '17:00',
  remind: 'За 30 минут',
  editingId: null
};

let lastSavedEvent = null;

function getEvents() {
  try {
    const raw = localStorage.getItem('radarEvents');
    if (!raw) return defaultEvents.slice();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultEvents.slice();
  } catch (e) {
    return defaultEvents.slice();
  }
}

function saveEvents(list) {
  localStorage.setItem('radarEvents', JSON.stringify(list));
}

function toMinutes(timeStr) {
  const parts = timeStr.split(':').map(Number);
  return parts[0] * 60 + parts[1];
}

function calcEndTime(startStr, durationMin) {
  const total = toMinutes(startStr) + Number(durationMin);
  const h = Math.floor(total / 60) % 24;
  const m = total % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function clampOffset(val) {
  return Math.max(0, Math.min(val, allTimeSlots.length - VISIBLE_SLOTS));
}

function scrollSlotsToTime(timeStr) {
  const exactIdx = allTimeSlots.indexOf(timeStr);
  if (exactIdx !== -1) {
    if (exactIdx < slotOffset || exactIdx >= slotOffset + VISIBLE_SLOTS) {
      slotOffset = clampOffset(exactIdx - 1);
    }
    return;
  }

  const targetMin = toMinutes(timeStr);
  const nearestIdx = allTimeSlots.findIndex(slot => toMinutes(slot) >= targetMin);
  if (nearestIdx !== -1) {
    slotOffset = clampOffset(nearestIdx - 1);
  }
}

function renderTimeSlots() {
  const slice = allTimeSlots.slice(slotOffset, slotOffset + VISIBLE_SLOTS);
  timeSlotsWrap.innerHTML = '';

  slice.forEach(timeStr => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'time-slot' + (timeStr === formState.start ? ' active' : '');
    btn.textContent = timeStr;
    btn.addEventListener('click', () => {
      formState.start = timeStr;
      timeCustomInput.value = timeStr;
      renderTimeSlots();
      updatePlanPreview();
    });
    timeSlotsWrap.appendChild(btn);
  });

  timePrevBtn.disabled = slotOffset <= 0;
  timeNextBtn.disabled = slotOffset >= allTimeSlots.length - VISIBLE_SLOTS;
}

function showView(name) {
  viewCalendar.classList.toggle('hidden', name !== 'calendar');
  viewForm.classList.toggle('hidden', name !== 'form');
  viewSuccess.classList.toggle('hidden', name !== 'success');

  if (name === 'calendar') {
    pageTitle.textContent = 'Календарь';
    renderCalendar();
  } else if (name === 'form') {
    pageTitle.textContent = 'Запланировать общение';
    renderTimeSlots();
    updatePlanPreview();
  } else {
    pageTitle.textContent = 'Событие запланировано';
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderCalendar() {
  const events = getEvents();
  const rowHeight = 64;

  let minHour = 10;
  let maxHour = 17;

  events.forEach(ev => {
    const startMin = toMinutes(ev.start);
    const endMin = startMin + Number(ev.duration);
    minHour = Math.min(minHour, Math.floor(startMin / 60));
    maxHour = Math.max(maxHour, Math.floor((endMin - 1) / 60));
  });

  minHour = Math.max(0, minHour);
  maxHour = Math.min(23, maxHour);

  calHours.innerHTML = '';
  for (let h = minHour; h <= maxHour; h++) {
    const row = document.createElement('div');
    row.className = 'cal-hour-row';
    row.innerHTML = `<span>${String(h).padStart(2, '0')}:00</span>`;
    calHours.appendChild(row);
  }
  calGridBody.style.height = `${(maxHour - minHour + 1) * rowHeight}px`;

  calColumns.forEach(col => {
    col.innerHTML = '';
  });

  events.forEach(ev => {
    const col = document.querySelector(`.cal-col[data-day="${ev.day}"]`);
    if (!col) return;

    const startMin = toMinutes(ev.start);
    const endTime = calcEndTime(ev.start, ev.duration);
    const topPx = ((startMin - minHour * 60) / 60) * rowHeight;
    const heightPx = Math.max((ev.duration / 60) * rowHeight, 54);

    const card = document.createElement('div');
    card.className = `cal-event ${ev.type === 'call' ? 'ev-call' : 'ev-viewing'}`;
    card.style.top = `${topPx}px`;
    card.style.height = `${heightPx}px`;
    card.innerHTML = `
      <div>
        <div class="cal-event-time">${ev.start}–${endTime}</div>
        <div class="cal-event-title">${ev.shortTitle}</div>
      </div>
      ${ev.district ? `<div class="cal-event-place">${ev.district}</div>` : ''}
    `;
    card.addEventListener('click', () => {
      lastSavedEvent = ev;
      renderSuccess(ev);
      showView('success');
    });
    col.appendChild(card);
  });

  const sorted = events.slice().sort((a, b) => a.day - b.day || toMinutes(a.start) - toMinutes(b.start));
  upcomingCount.textContent = `${sorted.length} запланировано`;
  upcomingList.innerHTML = '';

  sorted.forEach(ev => {
    const endTime = calcEndTime(ev.start, ev.duration);
    const dayObj = daysInfo[ev.day] || daysInfo[0];
    const isNew = ev.id > 2;

    const item = document.createElement('div');
    item.className = 'upcoming-item';

    if (isNew) {
      item.innerHTML = `
        <div class="upcoming-day">${dayObj.upper}</div>
        <div class="upcoming-name">${ev.start}–${endTime}</div>
        <div class="upcoming-name">${ev.title}</div>
        <div class="upcoming-meta">${ev.metaLine}<br>Напоминание ${ev.remind.toLowerCase()}</div>
      `;
    } else {
      item.innerHTML = `
        <div class="upcoming-day">${dayObj.upper}</div>
        <div class="upcoming-name">${ev.start} &nbsp;${ev.title}</div>
        <div class="upcoming-meta">${ev.metaLine}<br>${ev.subLine}</div>
      `;
    }

    item.addEventListener('click', () => {
      lastSavedEvent = ev;
      renderSuccess(ev);
      showView('success');
    });
    upcomingList.appendChild(item);
  });

  upcomingFooter.classList.toggle('hidden', sorted.length > 2);
}

function updatePlanPreview() {
  const preset = dealPresets[formState.deal];
  const dayIdx = Number(daySelect.value);
  const duration = Number(durationSelect.value);
  const endTime = calcEndTime(formState.start, duration);

  planType.textContent = formState.type === 'call' ? 'Созвон с собственником' : 'Просмотр квартиры';
  planObject.innerHTML = `
    <p>${preset.rooms}</p>
    <p>${preset.district} · ${preset.label.toLowerCase()}</p>
    <p>${preset.price}</p>
  `;
  planDatetime.textContent = `${daysInfo[dayIdx].short} · ${formState.start}–${endTime}`;

  const startMin = toMinutes(formState.start);
  const endMin = startMin + duration;
  const hasConflict = getEvents().some(ev => {
    if (ev.id === formState.editingId || ev.day !== dayIdx) return false;
    const evStart = toMinutes(ev.start);
    const evEnd = evStart + ev.duration;
    return startMin < evEnd && endMin > evStart;
  });

  planStatus.textContent = hasConflict
    ? 'На это время уже есть другое событие.'
    : 'В это время других событий нет.';
  planStatus.classList.toggle('conflict', hasConflict);
}

function syncFormUI() {
  const preset = dealPresets[formState.deal];

  typeBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.type === formState.type);
  });

  dealBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.deal === formState.deal);
  });

  remindBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.remind === formState.remind);
  });

  timeCustomInput.value = formState.start;
  renderTimeSlots();

  placeLabel.textContent = formState.type === 'call' ? 'Способ связи' : 'Место встречи';
  placeInput.value = formState.type === 'call' ? preset.placeCall : preset.placeViewing;
  updatePlanPreview();
}

function renderSuccess(ev) {
  const dayObj = daysInfo[ev.day] || daysInfo[2];
  const endTime = calcEndTime(ev.start, ev.duration);
  const dealWord = ev.deal === 'rent' ? 'Аренда' : 'Покупка';

  sucTitle.textContent = ev.title;
  sucDate.textContent = dayObj.full;
  sucTime.textContent = `${ev.start}–${endTime} · Бишкек, UTC+6`;
  sucListing.textContent = ev.shortListing;
  sucMeta.textContent = `${dealWord} · ${ev.price} · ${ev.who}`;
  sucPlaceLabel.textContent = ev.type === 'call' ? 'СПОСОБ СВЯЗИ' : 'МЕСТО ВСТРЕЧИ';
  sucPlace.textContent = ev.place;
  sucRemind.textContent = `Напоминание ${ev.remind.toLowerCase()}`;

  if (ev.type === 'call') {
    tipsTitle.textContent = 'Перед созвоном';
    tipsList.innerHTML = `
      <li>Уточните условия и цену</li>
      <li>Подготовьте вопросы о документах</li>
      <li>Договоритесь о просмотре</li>
    `;
  } else {
    tipsTitle.textContent = 'Перед просмотром';
    tipsList.innerHTML = `
      <li>Подтвердите адрес и время</li>
      <li>Уточните документы на квартиру</li>
      <li>Запишите вопросы собственнику</li>
    `;
  }
}

function openNewEventForm() {
  formState = {
    type: 'viewing',
    deal: 'buy',
    start: '17:00',
    remind: 'За 30 минут',
    editingId: null
  };
  slotOffset = allTimeSlots.indexOf('16:00');
  const preset = dealPresets.buy;
  listingInput.value = preset.listing;
  contactInput.value = preset.contact;
  daySelect.value = '2';
  durationSelect.value = '30';
  syncFormUI();
  showView('form');
}

function openEditEventForm(ev) {
  formState = {
    type: ev.type,
    deal: ev.deal || 'buy',
    start: ev.start,
    remind: ev.remind || 'За 30 минут',
    editingId: ev.id
  };
  scrollSlotsToTime(ev.start);
  listingInput.value = ev.listingText;
  contactInput.value = ev.contact;
  daySelect.value = String(ev.day);
  durationSelect.value = String(ev.duration);
  syncFormUI();
  placeInput.value = ev.place;
  showView('form');
}

timePrevBtn.addEventListener('click', () => {
  slotOffset = clampOffset(slotOffset - 2);
  renderTimeSlots();
});

timeNextBtn.addEventListener('click', () => {
  slotOffset = clampOffset(slotOffset + 2);
  renderTimeSlots();
});

timeSlotsWrap.addEventListener('wheel', (e) => {
  e.preventDefault();
  slotOffset = clampOffset(slotOffset + (e.deltaY > 0 ? 1 : -1));
  renderTimeSlots();
}, { passive: false });

timeCustomInput.addEventListener('input', () => {
  const val = timeCustomInput.value;
  if (!/^\d{2}:\d{2}$/.test(val)) return;
  formState.start = val;
  scrollSlotsToTime(val);
  renderTimeSlots();
  updatePlanPreview();
});

typeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    formState.type = btn.dataset.type;
    syncFormUI();
  });
});

dealBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    formState.deal = btn.dataset.deal;
    const preset = dealPresets[formState.deal];
    listingInput.value = preset.listing;
    contactInput.value = preset.contact;
    syncFormUI();
  });
});

remindBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    formState.remind = btn.dataset.remind;
    remindBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

daySelect.addEventListener('change', updatePlanPreview);
durationSelect.addEventListener('change', updatePlanPreview);

btnOpenForm.addEventListener('click', openNewEventForm);
btnCancelForm.addEventListener('click', () => showView('calendar'));
btnToCalendar.addEventListener('click', () => showView('calendar'));

btnEditEvent.addEventListener('click', () => {
  if (lastSavedEvent) {
    openEditEventForm(lastSavedEvent);
  } else {
    openNewEventForm();
  }
});

eventForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const preset = dealPresets[formState.deal];
  const duration = Number(durationSelect.value);
  const events = getEvents();

  const eventData = {
    id: formState.editingId || Date.now(),
    type: formState.type,
    deal: formState.deal,
    day: Number(daySelect.value),
    start: formState.start,
    duration,
    title: formState.type === 'call' ? 'Созвон с собственником' : 'Просмотр квартиры',
    shortTitle: formState.type === 'call' ? 'Созвон' : 'Просмотр',
    district: '',
    listingText: listingInput.value.trim() || preset.listing,
    shortListing: preset.shortListing,
    price: preset.price,
    area: preset.area,
    who: preset.who,
    contact: contactInput.value.trim() || preset.contact,
    place: placeInput.value.trim() || (formState.type === 'call' ? preset.placeCall : preset.placeViewing),
    remind: formState.remind,
    metaLine: `${preset.label} · ${preset.area} · ${duration} минут`,
    subLine: `Напоминание ${formState.remind.toLowerCase()}`
  };

  const idx = events.findIndex(item => item.id === eventData.id);
  if (idx >= 0) {
    events[idx] = eventData;
  } else {
    events.push(eventData);
  }

  saveEvents(events);
  lastSavedEvent = eventData;
  renderSuccess(eventData);
  showView('success');
});

const params = new URLSearchParams(window.location.search);
if (params.get('new') === '1') {
  openNewEventForm();
} else {
  renderCalendar();
}