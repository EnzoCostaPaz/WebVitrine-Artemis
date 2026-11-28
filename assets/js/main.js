// Artemis — Webvitrine
// Comportamentos leves: menu móvel acessível, link ativo na navegação e ano no rodapé.
// O conteúdo do site funciona sem JavaScript; aqui só há melhorias progressivas.

(function () {
  'use strict';

  const menuToggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('menu-principal');
  const mobileQuery = window.matchMedia('(max-width: 60rem)');

  // ---------- Menu móvel ----------
  function setMenu(open, { returnFocus = false } = {}) {
    if (!menuToggle || !menu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    if (!open && returnFocus) menuToggle.focus();
  }

  if (menuToggle && menu) {
    menuToggle.addEventListener('click', () => {
      setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
    });

    // Esc fecha o menu e devolve o foco ao botão (WCAG 2.1.2 / padrão de disclosure)
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenu(false, { returnFocus: true });
      }
    });

    // Escolher um link fecha o menu
    menu.addEventListener('click', (event) => {
      if (event.target.closest('a') && mobileQuery.matches) setMenu(false);
    });

    // Foco saiu do menu (ex.: Tab depois do último item): fecha
    menu.addEventListener('focusout', (event) => {
      if (!mobileQuery.matches) return;
      const next = event.relatedTarget;
      if (next && !menu.contains(next) && next !== menuToggle) setMenu(false);
    });

    // Voltou para desktop: garante estado limpo
    mobileQuery.addEventListener('change', (event) => {
      if (!event.matches) setMenu(false);
    });
  }

  // ---------- Link ativo na navegação (aria-current) ----------
  const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          navLinks.forEach((link) => {
            if (link.getAttribute('href') === id) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
  }

  // ---------- Ano no rodapé ----------
  const year = document.querySelector('[data-ano]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
