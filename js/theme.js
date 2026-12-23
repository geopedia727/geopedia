let theme = null;
try {
  theme = localStorage.getItem('theme');
} catch (e) {}
if (!theme) {
  theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
document.documentElement.classList.add('theme--' + theme);
