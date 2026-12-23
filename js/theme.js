let theme = '';

try {
  theme = localStorage.getItem('theme');
} catch (error) {
  console.log(error);
}

if (!theme) {
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    theme = 'dark';
  } else {
    theme = 'light';
  }
}

if (theme === 'dark') {
  document.documentElement.classList.add('dark-mode');
}
