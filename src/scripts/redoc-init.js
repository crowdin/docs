// Redoc 3 ships an ES module with no global `Redoc` object and no load callback.
// redoc-theme.js adds the `js` class in <head> so the crawler fallback is hidden before first paint.
import { init } from '/node_modules/redoc/bundles/redoc.standalone.js';

const container = document.getElementById('redoc-container');

watchForLoadError(container);
mountBackLink(container);

init(container.dataset.specUrl, {
  disableTelemetry: true,
}, container);

// When the spec cannot be fetched or parsed, Redoc 3 renders a `role="alert"` box with the raw error
// inside the container. Crawlers would index that text, so the page falls back to the static content
// with a short notice instead.
function watchForLoadError(container) {
  const observer = new MutationObserver(() => {
    const alert = container.querySelector(':scope > [role="alert"]');
    if (!alert) return;
    observer.disconnect();
    console.error('Failed to load the API reference:', alert.textContent);
    document.querySelector('.redoc-load-error').hidden = false;
    document.documentElement.classList.remove('js');
    document.documentElement.classList.add('redoc-failed');
  });
  observer.observe(container, { childList: true });
}

// Moves the "Back to Dev Portal" link into the sidebar footer, above Redoc's own buttons. React can re-render the
// footer, so the link is attached again whenever it ends up outside it.
function mountBackLink(container) {
  const link = document.getElementById('back-to-portal');
  const attach = () => {
    const footer = container
      .querySelector('[data-component-name="Sidebar/SidebarActions"]')
      ?.closest('.menu-content > *');
    if (footer && link.parentElement !== footer) footer.prepend(link);
  };
  new MutationObserver(attach).observe(container, { childList: true, subtree: true });
}
