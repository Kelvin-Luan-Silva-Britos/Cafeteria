(() => {
  const config = window.POINT_CONFIG || {};
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
      toggle.textContent = isOpen ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = '☰';
    }));
  }
  document.querySelectorAll('[data-ifood]').forEach(link => {
    if (config.ifoodUrl) { link.href = config.ifoodUrl; link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    else { link.classList.add('order-disabled'); link.setAttribute('aria-disabled', 'true'); link.addEventListener('click', e => e.preventDefault()); link.textContent = 'Pedidos em breve'; }
  });
  document.querySelectorAll('[data-instagram]').forEach(link => { if (config.instagramUrl) link.href = config.instagramUrl; });
  document.querySelectorAll('[data-maps]').forEach(link => { if (config.mapsUrl) link.href = config.mapsUrl; });
  const tabs = document.querySelectorAll('[data-category]');
  const items = document.querySelectorAll('[data-menu-category]');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    const category = tab.dataset.category;
    tabs.forEach(item => item.setAttribute('aria-pressed', String(item === tab)));
    items.forEach(item => item.classList.toggle('hidden', category !== 'todos' && item.dataset.menuCategory !== category));
  }));
  const year = document.querySelector('[data-year]'); if (year) year.textContent = new Date().getFullYear();
})();
