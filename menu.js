// Menu: no topo da página os links ficam visíveis; ao rolar, viram o botão MENU.
(function () {
  const nav = document.getElementById('nav');
  const btn = document.querySelector('.menu-btn');
  function update() {
    const scrolled = window.scrollY > 40;
    if (scrolled !== document.body.classList.contains('scrolled')) {
      document.body.classList.toggle('scrolled', scrolled);
      if (nav) nav.classList.remove('open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  }
  addEventListener('scroll', update, { passive: true });
  update();
})();
