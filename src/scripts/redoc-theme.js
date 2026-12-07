// Color theme for the API reference pages. Loaded as a blocking script in <head> so the theme is set before first paint.
//
// Redoc 3 reads the system setting only once, at load. It gives precedence to `data-theme` on <html> and watches
// that attribute, and its light/dark toggle writes the attribute and saves the choice in `localStorage`. So this
// script sets the attribute from the saved choice or the system setting, and follows system changes live until
// the reader picks a mode with the toggle.

// Marks that JavaScript runs so the crawler fallback next to #redoc-container is hidden before first paint.
document.documentElement.classList.add('js');

(() => {
  // The key Redoc's toggle saves the choice under.
  const storageKey = 'redoc.colorMode';
  const systemDark = matchMedia('(prefers-color-scheme: dark)');

  const savedMode = () => {
    try {
      const mode = localStorage.getItem(storageKey);
      return mode === 'light' || mode === 'dark' ? mode : null;
    } catch {
      return null;
    }
  };

  const applySystemMode = () => {
    document.documentElement.dataset.theme = systemDark.matches ? 'dark' : 'light';
  };

  const mode = savedMode();
  if (mode) {
    document.documentElement.dataset.theme = mode;
  } else {
    applySystemMode();
  }

  systemDark.addEventListener('change', () => {
    if (!savedMode()) applySystemMode();
  });
})();
