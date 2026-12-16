(() => {
  const $ = id => document.getElementById(id);
  const visibles = INVITACIONES.filter(i => !i.oculta);
  const wa = texto => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
  const enlace = i => `${BASE}${i.ruta}/`;
  const portada = i => `assets/portadas/${i.id}.webp`;
  const deTipo = t => visibles.filter(i => i.tipo === t);
  const ocasiones = OCASIONES.filter(t => deTipo(t).length);

  document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa); });

  /* Abanico de la portada */
  const naipes = DESTACADAS.map(id => visibles.find(i => i.id === id)).filter(Boolean);
  $('abanico').innerHTML = naipes.map((i, k) =>
    `<button type="button" class="naipe" data-id="${i.id}" style="--n:${k - (naipes.length - 1) / 2}" aria-label="Abrir la invitación de ${i.nombre}"><img src="${portada(i)}" alt="" width="480" height="935"></button>`).join('');

  /* Galería */
  const tarjeta = i => `<a class="diseno" href="${enlace(i)}" data-id="${i.id}" target="_blank" rel="noopener"><span class="diseno-portada"><img src="${portada(i)}" alt="" width="480" height="935" loading="lazy"></span><strong>${i.nombre}</strong><small>${i.estilo}</small></a>`;
  let filtro = 'Todas';

  function pintar() {
    $('galeria').className = filtro === 'Todas' ? 'repisas' : '';
    $('galeria').innerHTML = filtro === 'Todas'
      ? ocasiones.map(t => {
          const lista = deTipo(t);
          const ver = lista.length > 4 ? `<button type="button" data-filtro="${t}"${lista.length === 5 ? ' class="justas"' : ''}>Ver las ${lista.length}</button>` : '';
          return `<section class="ocasion" style="--cuantas:${lista.length}" aria-label="${t}"><div class="ocasion-cabeza"><h3>${t}</h3>${ver}</div><div class="fila">${lista.map(tarjeta).join('')}</div></section>`;
        }).join('')
      : `<div class="fila grilla">${deTipo(filtro).map(tarjeta).join('')}</div>`;
    $('filtros').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.filtro === filtro));
  }

  $('filtros').innerHTML = ['Todas', ...ocasiones].map(t =>
    `<button type="button" data-filtro="${t}">${t}<span>${t === 'Todas' ? visibles.length : deTipo(t).length}</span></button>`).join('');
  pintar();

  document.addEventListener('click', e => {
    const f = e.target.closest('[data-filtro]');
    if (f) {
      filtro = f.dataset.filtro;
      pintar();
      const activo = $('filtros').querySelector('[aria-pressed=true]');
      $('filtros').scrollTo({ left: activo.offsetLeft - 60 });
      $('disenos').scrollIntoView();
      if (!f.closest('#filtros')) activo.focus({ preventScroll: true });
      return;
    }
    const d = e.target.closest('[data-id]');
    if (!d || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    history.pushState({ visor: true }, '', `#/${d.dataset.id}`);
    abrir(d.dataset.id);
  });

  /* Visor: la invitación real, funcionando dentro de la página */
  const visor = $('visor');
  let actual = null;

  function abrir(id) {
    const i = visibles.find(x => x.id === id);
    if (!i) return cerrar();
    actual = i;
    $('visor-nombre').textContent = i.nombre;
    $('visor-estilo').textContent = `${i.tipo}: ${i.estilo.charAt(0).toLowerCase()}${i.estilo.slice(1)}`;
    $('visor-portada').src = portada(i);
    $('visor-completa').href = enlace(i);
    $('visor-pedir').href = wa(`Hola Digital Pro, me gustó la invitación de ${i.nombre} (${i.tipo}) y quiero una así.\n${enlace(i)}`);
    const marco = document.createElement('iframe');
    marco.title = `Invitación de ${i.nombre}`;
    marco.allow = 'autoplay; fullscreen; clipboard-write; web-share';
    marco.addEventListener('load', () => marco.classList.add('lista'));
    marco.src = enlace(i);
    $('visor-marco').replaceChildren(marco);
    if (!visor.open) { visor.showModal(); $('visor-cerrar').focus(); }
    document.body.classList.add('con-visor');
  }
  function cerrar() {
    $('visor-marco').replaceChildren();
    if (visor.open) visor.close();
    document.body.classList.remove('con-visor');
    actual = null;
  }
  function salir() {
    if (history.state && history.state.visor) history.back();
    else { history.replaceState(null, '', location.pathname); cerrar(); }
  }
  function pasar(paso) {
    const lista = filtro === 'Todas' ? ocasiones.flatMap(deTipo) : deTipo(filtro);
    const n = lista.indexOf(actual);
    const i = lista[(n + paso + lista.length) % lista.length];
    history.replaceState(history.state, '', `#/${i.id}`);
    abrir(i.id);
  }
  function segunDireccion() {
    const m = location.hash.match(/^#\/(.+)$/);
    if (m) abrir(decodeURIComponent(m[1])); else if (visor.open) cerrar();
  }
  $('visor-cerrar').addEventListener('click', salir);
  $('visor-antes').addEventListener('click', () => pasar(-1));
  $('visor-despues').addEventListener('click', () => pasar(1));
  visor.addEventListener('cancel', e => { e.preventDefault(); salir(); });
  visor.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); salir(); }
    if (e.key === 'ArrowLeft') pasar(-1);
    if (e.key === 'ArrowRight') pasar(1);
  });
  visor.addEventListener('close', () => { if (actual) salir(); });
  window.addEventListener('popstate', segunDireccion);
  segunDireccion();
})();
