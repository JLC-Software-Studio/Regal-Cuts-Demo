'use strict';

const menuButton = document.querySelector('.mobile-menu-btn');
const menu = document.getElementById('nav-links');
function setMenu(open) {
  menu.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}
menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));

const date = document.getElementById('date');
const today = new Date();
const localDay = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
date.min = localDay;
date.value = localDay;
const service = document.getElementById('service');
const chair = document.getElementById('chair');
const status = document.getElementById('booking-status');
const slots = [...document.querySelectorAll('.time-slot')];
let chosen = null;

[service, chair, date].forEach((field) => field.addEventListener('change', () => { status.textContent = ''; }));
slots.forEach((slot) => slot.addEventListener('click', () => {
  chosen = slot;
  slots.forEach((option) => option.setAttribute('aria-pressed', String(slot === option)));
  status.textContent = '';
}));
document.getElementById('simulate').addEventListener('click', () => {
  if (!service.value || !chair.value || !date.value || !date.validity.valid || !chosen) {
    status.textContent = 'Elige un servicio, un puesto, una fecha válida y una hora de ejemplo.';
    return;
  }
  const prettyDate = new Intl.DateTimeFormat('es-ES', { dateStyle: 'medium' }).format(new Date(date.value + 'T12:00:00'));
  status.textContent = `Cita simulada: ${service.selectedOptions[0].textContent} · ${chair.selectedOptions[0].textContent} · ${prettyDate} a las ${chosen.textContent}. No se ha realizado ninguna reserva.`;
});

const dialog = document.getElementById('gallery-dialog');
const image = document.createElement('img');
let opener = null;
document.querySelectorAll('.gallery-item').forEach((button) => button.addEventListener('click', () => {
  const preview = button.querySelector('img');
  opener = button;
  image.alt = preview.alt;
  image.src = preview.currentSrc || preview.src;
  dialog.append(image);
  dialog.showModal();
}));
document.getElementById('close-gallery').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  image.remove();
  image.removeAttribute('src');
  opener?.focus();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('is-open')) {
    setMenu(false);
    menuButton.focus();
  }
});
