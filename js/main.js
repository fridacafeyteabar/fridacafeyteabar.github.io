const header = document.querySelector('[data-header]');
const updateHeader = () => header?.classList.toggle('is-sticky', window.scrollY > 24);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });
