const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const moreMenu = document.querySelector('.more-menu');
const privacyDialog = document.querySelector('#privacy-dialog');

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 24);
}

function closeMenu() {
  header.classList.remove('menu-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Menü öffnen');
  moreMenu.open = false;
}

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });
menuToggle.addEventListener('click', () => {
  const isOpen = header.classList.toggle('menu-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');
});
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('click', (event) => {
  if (!header.contains(event.target)) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

document.querySelector('.privacy-button').addEventListener('click', () => privacyDialog.showModal());
document.querySelectorAll('.close-dialog').forEach(button => {
  button.addEventListener('click', () => privacyDialog.close());
});

const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(`Kontaktanfrage von ${data.get('name')}`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\n\n${data.get('message')}`);
    const status = document.querySelector('#form-status');
    status.hidden = false;
    status.textContent = 'Bitte senden Sie die vorbereitete Nachricht in Ihrem E-Mail-Programm. Falls es sich nicht öffnet, schreiben Sie direkt an ' + form.dataset.email + '.';
    window.location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${body}`;
  });
  document.querySelector('#map-consent').addEventListener('click', () => {
    document.querySelector('#map-status').hidden = false;
  });
}
