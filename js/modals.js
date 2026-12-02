(function () {
  const backdrop = document.createElement('div');
  backdrop.className = 'radar-modal-backdrop hidden';
  backdrop.id = 'radar-modal-backdrop';
  backdrop.innerHTML = '<div class="radar-modal" id="radar-modal-box"></div>';
  document.body.appendChild(backdrop);

  const box = document.getElementById('radar-modal-box');

  function closeModal() {
    backdrop.classList.add('hidden');
  }

  function openModal(html) {
    box.innerHTML = html;
    backdrop.classList.remove('hidden');

    box.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', closeModal);
    });
  }

  function openTelegramModal() {
    const isConnected = localStorage.getItem('radarTgConnected') === '1';

    openModal(`
      <div class="radar-modal-head">
        <h3 class="radar-modal-title">Квартиры — прямо в Telegram</h3>
        <button type="button" class="radar-modal-x" data-close-modal>
          <i class="ri-close-line"></i>
        </button>
      </div>
      <p class="radar-modal-text">
        Подключите уведомления о новых подходящих квартирах. В этом прототипе подключение демонстрационное: сообщения в настоящий чат не отправляются.
      </p>
      <div class="radar-modal-actions">
        <button type="button" class="btn-white" id="tg-connect-btn">
          ${isConnected ? 'Отключить в демо' : 'Подключить в демо'}
        </button>
        <a href="dashboard.html" class="btn-dark">Продолжить к обзору</a>
        <button type="button" class="btn-dark" data-close-modal>Закрыть</button>
      </div>
      <div class="radar-modal-status ${isConnected ? 'connected' : ''}" id="tg-status">
        ${isConnected ? 'Telegram подключён ✓' : 'Telegram ещё не подключён'}
      </div>
    `);

    const connectBtn = document.getElementById('tg-connect-btn');
    const statusEl = document.getElementById('tg-status');

    connectBtn.addEventListener('click', () => {
      const next = localStorage.getItem('radarTgConnected') !== '1';
      localStorage.setItem('radarTgConnected', next ? '1' : '0');
      connectBtn.textContent = next ? 'Отключить в демо' : 'Подключить в демо';
      statusEl.textContent = next ? 'Telegram подключён ✓' : 'Telegram ещё не подключён';
      statusEl.classList.toggle('connected', next);
    });
  }

  function openProfileModal() {
    let fullName = 'Айда Осмонова';
    let email = 'aida@example.com';
    let accountNote = 'Демонстрационный аккаунт';
    let dealText = 'Покупка квартиры';

    try {
      const user = JSON.parse(localStorage.getItem('radarUser'));
      if (user && user.firstName) {
        fullName = [user.firstName, user.lastName].filter(Boolean).join(' ');
        email = user.email || email;
        accountNote = 'Активный аккаунт';
      }
    } catch (e) {}

    try {
      const search = JSON.parse(localStorage.getItem('radarSearch'));
      if (search && search.deal === 'Аренда') {
        dealText = 'Аренда квартиры';
      }
    } catch (e) {}

    openModal(`
      <div class="radar-modal-head">
        <h3 class="radar-modal-title">Ваш профиль</h3>
        <button type="button" class="radar-modal-x" data-close-modal>
          <i class="ri-close-line"></i>
        </button>
      </div>
      <div class="radar-modal-text">
        <div>${fullName}</div>
        <div>${email}</div>
        <div>Бишкек · ${dealText}</div>
        <div>${accountNote}</div>
      </div>
      <div class="radar-modal-actions">
        <a href="search.html" class="btn-white">Настроить поиск</a>
        <button type="button" class="btn-dark" id="profile-logout-btn">Выйти</button>
        <button type="button" class="btn-dark" data-close-modal>Закрыть</button>
      </div>
    `);

    document.getElementById('profile-logout-btn').addEventListener('click', () => {
      localStorage.removeItem('radarUser');
      window.location.href = 'auth.html?mode=login';
    });
  }

  function openNotificationsModal() {
    openModal(`
      <div class="radar-modal-head">
        <h3 class="radar-modal-title">Новые квартиры</h3>
        <button type="button" class="radar-modal-x" data-close-modal>
          <i class="ri-close-line"></i>
        </button>
      </div>
      <p class="radar-modal-text">
        Радар нашёл 3 подходящих варианта. Посмотрите фото, цену и результаты проверок в обзоре.
      </p>
      <div class="radar-modal-actions">
        <a href="dashboard.html#flats-tbody" class="btn-white" id="notif-go-btn">Открыть обзор</a>
        <button type="button" class="btn-dark" data-close-modal>Закрыть</button>
      </div>
    `);

    const goBtn = document.getElementById('notif-go-btn');
    const flatsTable = document.getElementById('flats-tbody');

    if (flatsTable) {
      goBtn.addEventListener('click', (e) => {
        e.preventDefault();
        closeModal();
        flatsTable.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  }

  function openProModal() {
    const isPro = localStorage.getItem('radarProActive') === '1';

    openModal(`
      <div class="radar-modal-head">
        <h3 class="radar-modal-title">Investor Pro</h3>
        <button type="button" class="radar-modal-x" data-close-modal>
          <i class="ri-close-line"></i>
        </button>
      </div>
      <div class="radar-modal-text">
        <div>60 $ / месяц</div>
        <div>Telegram-алерты, расчёт прибыли и Eco-Score.</div>
      </div>
      <p class="radar-modal-text">
        Agency B2B — 500 $ / месяц, до 15 сотрудников.
      </p>
      <p class="radar-modal-text">
        Демонстрация тарифа. Деньги не списываются.
      </p>
      <div class="radar-modal-actions">
        <button type="button" class="btn-white" id="pro-try-btn">
          ${isPro ? 'Отключить Pro в демо' : 'Попробовать Pro в демо'}
        </button>
        <button type="button" class="btn-dark" data-close-modal>Закрыть</button>
      </div>
      <div class="radar-modal-status ${isPro ? 'connected' : ''}" id="pro-status">
        ${isPro ? 'Тариф Investor Pro активен в демо ✓' : ''}
      </div>
    `);

    const tryBtn = document.getElementById('pro-try-btn');
    const statusEl = document.getElementById('pro-status');

    tryBtn.addEventListener('click', () => {
      const next = localStorage.getItem('radarProActive') !== '1';
      localStorage.setItem('radarProActive', next ? '1' : '0');
      tryBtn.textContent = next ? 'Отключить Pro в демо' : 'Попробовать Pro в демо';
      statusEl.textContent = next ? 'Тариф Investor Pro активен в демо ✓' : '';
      statusEl.classList.toggle('connected', next);
    });
  }

  function openLegalModal() {
    openModal(`
      <div class="radar-modal-head">
        <h3 class="radar-modal-title">О демонстрации RADAR</h3>
        <button type="button" class="radar-modal-x" data-close-modal>
          <i class="ri-close-line"></i>
        </button>
      </div>
      <p class="radar-modal-text">
        Макеты показывают пример сервиса поиска квартир. Объявления, фотографии интерьеров, оценки и результаты проверок демонстрационные. Авторизация, оплата и внешние интеграции не выполняются.
      </p>
      <div class="radar-modal-actions">
        <button type="button" class="btn-white" data-close-modal>Понятно</button>
      </div>
    `);
  }

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !backdrop.classList.contains('hidden')) {
      closeModal();
    }
  });

  document.querySelectorAll('a[title="Telegram"], #save-search').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openTelegramModal();
    });
  });

  document.querySelectorAll('a[title="Профиль"], .user-pill').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openProfileModal();
    });
  });

  document.querySelectorAll('.bell-btn').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openNotificationsModal();
    });
  });

  document.querySelectorAll('.pro-btn, .pricing-pro .btn-white').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openProModal();
    });
  });

  document.querySelectorAll('.footer-links a').forEach(link => {
    const label = link.textContent.trim();
    if (label === 'Telegram') {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openTelegramModal();
      });
    } else if (label === 'Конфиденциальность' || label === 'Условия') {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openLegalModal();
      });
    }
  });

  window.radarModals = {
    openModal,
    closeModal,
    openTelegram: openTelegramModal,
    openProfile: openProfileModal,
    openNotifications: openNotificationsModal,
    openPro: openProModal,
    openLegal: openLegalModal
  };
})();