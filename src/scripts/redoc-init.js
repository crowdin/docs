import { init } from '/node_modules/redoc/bundles/redoc.standalone.js';

const container = document.getElementById('redoc-container');

watchForLoadError(container);
mountBackLink(container);

init(container.dataset.specUrl, {
  disableTelemetry: true,
  sortRequiredPropsFirst: true,
}, container);

// Redoc 3 has no load callback. When the spec fails to load, it renders a `role="alert"` box with the raw error,
// which crawlers would index, so the static fallback is shown instead.
function watchForLoadError(container) {
  const observer = new MutationObserver(() => {
    const alert = container.querySelector(':scope > [role="alert"]');
    if (!alert) return;
    observer.disconnect();
    console.error('Failed to load the API reference:', alert.textContent);
    container.hidden = true;
    document.querySelector('.redoc-load-error').hidden = false;
    document.documentElement.classList.remove('js');
  });
  observer.observe(container, { childList: true });
}

// React re-renders the sidebar footer, so the link is put back whenever it drops out.
function mountBackLink(container) {
  const link = document.getElementById('back-to-portal');
  new MutationObserver(() => {
    const footer = container
      .querySelector('[data-component-name="Sidebar/SidebarActions"]')
      ?.closest('.menu-content > *');
    if (footer && link.parentElement !== footer) footer.prepend(link);
  }).observe(container, { childList: true, subtree: true });
}
