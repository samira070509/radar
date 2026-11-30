const authForm = document.getElementById('auth-form');
const authTitle = document.getElementById('auth-title');
const authSubtitle = document.getElementById('auth-subtitle');
const nameRow = document.getElementById('name-row');
const firstNameInput = document.getElementById('first-name');
const lastNameInput = document.getElementById('last-name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const passwordHint = document.getElementById('password-hint');
const togglePassBtn = document.getElementById('toggle-pass');
const authError = document.getElementById('auth-error');
const authSubmit = document.getElementById('auth-submit');
const switchText = document.getElementById('auth-switch-text');
const switchLink = document.getElementById('auth-switch-link');
const googleBtn = document.getElementById('btn-google');
const telegramBtn = document.getElementById('btn-telegram');

let mode = 'register';

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem('radarUsers')) || [];
  } catch (e) {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem('radarUsers', JSON.stringify(users));
}

function setCurrentUser(user) {
  localStorage.setItem('radarUser', JSON.stringify({
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email
  }));
}

function showError(text) {
  authError.textContent = text;
  authError.classList.remove('hidden');
}

function clearError() {
  authError.textContent = '';
  authError.classList.add('hidden');
}

function setMode(newMode) {
  mode = newMode;
  clearError();

  if (mode === 'login') {
    document.title = 'Вход — Радар';
    authTitle.textContent = 'Войти в аккаунт';
    authSubtitle.textContent = 'Введите почту и пароль, чтобы продолжить.';
    nameRow.classList.add('hidden');
    passwordHint.classList.add('hidden');
    authSubmit.textContent = 'Войти';
    switchText.textContent = 'Нет аккаунта?';
    switchLink.textContent = 'Зарегистрироваться';
  } else {
    document.title = 'Регистрация — Радар';
    authTitle.textContent = 'Создать аккаунт';
    authSubtitle.textContent = 'Заполните поля, чтобы создать аккаунт.';
    nameRow.classList.remove('hidden');
    passwordHint.classList.remove('hidden');
    authSubmit.textContent = 'Зарегистрироваться';
    switchText.textContent = 'Уже есть аккаунт?';
    switchLink.textContent = 'Войти';
  }
}

togglePassBtn.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
  const icon = togglePassBtn.querySelector('i');
  icon.className = isPassword ? 'ri-eye-line' : 'ri-eye-off-line';
});

switchLink.addEventListener('click', (e) => {
  e.preventDefault();
  setMode(mode === 'register' ? 'login' : 'register');
});

authForm.addEventListener('submit', (e) => {
  e.preventDefault();
  clearError();

  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  const users = getUsers();

  if (mode === 'register') {
    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();

    if (!firstName || !lastName) {
      showError('Введите имя и фамилию.');
      return;
    }

    if (!email || !email.includes('@') || !email.includes('.')) {
      showError('Введите корректную эл. почту.');
      return;
    }

    if (password.length < 8) {
      showError('Пароль должен быть не короче 8 символов.');
      return;
    }

    const exists = users.some(u => u.email === email);
    if (exists) {
      showError('Аккаунт с этой почтой уже есть. Нажмите «Войти».');
      return;
    }

    const newUser = { firstName, lastName, email, password };
    users.push(newUser);
    saveUsers(users);
    setCurrentUser(newUser);
    window.location.href = 'search.html';
    return;
  }

  if (!email || !password) {
    showError('Введите почту и пароль.');
    return;
  }

  const found = users.find(u => u.email === email && u.password === password);
  if (!found) {
    showError('Неверная почта или пароль.');
    return;
  }

  setCurrentUser(found);
  window.location.href = 'search.html';
});

function loginWithProvider(provider) {
  setCurrentUser({
    firstName: 'Айда',
    lastName: 'Осмонова',
    email: provider === 'google' ? 'aida@gmail.com' : 'aida@t.me'
  });
  window.location.href = 'search.html';
}

googleBtn.addEventListener('click', () => loginWithProvider('google'));
telegramBtn.addEventListener('click', () => loginWithProvider('telegram'));

const params = new URLSearchParams(window.location.search);
if (params.get('mode') === 'login') {
  setMode('login');
}