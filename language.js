// Keep the linked section when switching between the two versions of a page.
const languageLink = document.querySelector('.language');
function syncSection() {
  const section = document.getElementById(location.hash.slice(1));
  languageLink.hash = section?.closest('main') ? location.hash : '';
}
syncSection();
window.addEventListener('hashchange', syncSection);
