let theme = '';
let style = '';

try {
  theme = localStorage.getItem('theme');
  style = localStorage.getItem('style');
} catch (error) {
  console.log(error);
}

if (!theme) {
  theme = 'light';
}

if (theme === 'dark') {
  document.documentElement.classList.add('dark-mode');
}

if (style !== 'simple') {
  document.documentElement.classList.add('pointercrate');
}
