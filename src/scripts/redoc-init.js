import { init } from '/node_modules/redoc/bundles/redoc.standalone.js';

const container = document.getElementById('redoc-container');

watchForLoadError(container);
mountInSidebar(container);
labelTitle(container);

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

// Puts the page's own sidebar links into Redoc's sidebar: the project type between the logo and the search box, the
// link back to the portal at the top of the footer. React re-renders the sidebar, so they are put back whenever they
// drop out.
function mountInSidebar(container) {
  const projectType = document.getElementById('project-type');
  const backLink = document.getElementById('back-to-portal');
  new MutationObserver(() => {
    const search = container.querySelector('.menu-content > :has(> [data-testid="search-trigger"])');
    if (search && projectType.nextElementSibling !== search) search.before(projectType);

    const footer = container
      .querySelector('[data-component-name="Sidebar/SidebarActions"]')
      ?.closest('.menu-content > *');
    if (footer && backLink.parentElement !== footer) footer.prepend(backLink);
  }).observe(container, { childList: true, subtree: true });
}

// Names the project type in the reference's title as well, so the two references of one API differ at a glance even
// where the sidebar, and the switch in it, is collapsed or out of view. React re-renders the title, so the badge is put
// back whenever it drops out.
function labelTitle(container) {
  const current = document.querySelector('#project-type [aria-current="page"]');
  if (!current) return;
  const badge = document.createElement('span');
  badge.className = 'api-project-type';
  badge.textContent = current.textContent;
  new MutationObserver(() => {
    const title = container.querySelector('h1[data-component-name="Typography/H1"]');
    if (title && badge.parentElement !== title) title.append(badge);
  }).observe(container, { childList: true, subtree: true });
}
