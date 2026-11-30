const themeBtn = document.getElementById('theme-toggle');
const logos = document.querySelectorAll('.logo-box img');

function applyTheme(theme) {
  const isLight = theme === 'light';
  document.body.classList.toggle('light', isLight);

  if (themeBtn) {
    const icon = themeBtn.querySelector('i');
    if (icon) {
      icon.className = isLight ? 'ri-moon-line' : 'ri-sun-line';
    }
  }

  logos.forEach(img => {
    img.src = isLight ? 'assets/logo-light.png' : 'assets/logo.png';
  });
}

const savedTheme = localStorage.getItem('radarTheme') || 'dark';
applyTheme(savedTheme);

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const next = document.body.classList.contains('light') ? 'dark' : 'light';
    localStorage.setItem('radarTheme', next);
    applyTheme(next);
  });
}