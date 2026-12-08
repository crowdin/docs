// Runs in <head> before first paint. Hides the crawler fallback and applies the theme picked on the docs site:
// Starlight saves it under `starlight-theme` ('' means auto), and Redoc follows `data-theme` on <html>.
document.documentElement.classList.add('js');

(() => {
  const systemLight = matchMedia('(prefers-color-scheme: light)');
  const applyTheme = () => {
    document.documentElement.dataset.theme =
      localStorage.getItem('starlight-theme') || (systemLight.matches ? 'light' : 'dark');
  };
  applyTheme();
  systemLight.addEventListener('change', applyTheme);
})();
