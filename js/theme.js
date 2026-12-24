let theme = '';

try {
  theme = localStorage.getItem('theme');
} catch (error) {
  console.log(error);
}

if (!theme) {
  theme = 'dark';
}

if (theme === 'dark') {
  document.documentElement.classList.add('dark-mode');
}
