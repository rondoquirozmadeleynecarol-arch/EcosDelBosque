// Juego integrado: se carga al pulsar «Iniciar el juego» o «Jugar en el navegador» (así la página abre rápido).
(function () {
  const caja = document.getElementById('juego');
  const btnPantalla = document.getElementById('pantalla-completa');
  let marco = null;

  function iniciar() {
    if (marco) { marco.focus({ preventScroll: true }); return; }
    marco = document.createElement('iframe');
    marco.src = 'juego/index.html';
    marco.title = 'Ecos del Bosque: juego en el navegador';
    marco.allow = 'autoplay; fullscreen; gamepad';
    marco.allowFullscreen = true;
    caja.replaceChildren(marco);
    marco.addEventListener('load', function () { marco.focus({ preventScroll: true }); });
    btnPantalla.disabled = false;
  }

  document.getElementById('iniciar').addEventListener('click', iniciar);
  document.getElementById('jugar-ya').addEventListener('click', function (e) {
    e.preventDefault();
    document.getElementById('jugar').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#jugar');
    iniciar();
  });
  btnPantalla.addEventListener('click', function () {
    const el = marco || caja;
    (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
  });
})();
