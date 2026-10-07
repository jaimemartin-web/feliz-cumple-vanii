(() => {
const C = birthdayConfig, $ = s => document.querySelector(s);
const h = (t, a = {}, ...k) => { const e = document.createElement(t);
  for (const [x, v] of Object.entries(a)) x === 'class' ? e.className = v : e.setAttribute(x, v);
  e.append(...k); return e; };
const pad = n => String(n).padStart(2, '0');
const MANGO = '<svg viewBox="0 0 48 56" aria-hidden="true"><path d="M26 6c3-3 9-3 12 0-4 0-8 1-10 4z" fill="#5b7a3a"/><path d="M24 10c12-2 22 8 21 22-1 14-12 22-23 20C10 50 2 38 5 26c2-9 9-15 19-16z" fill="#e8a33d"/><path d="M12 24c2-5 6-8 11-9" stroke="#f6d27a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
const dateTxt = pad(C.birthdayDay) + '.' + pad(C.birthdayMonth);
const target = new Date(C.birthdayYear, C.birthdayMonth - 1, C.birthdayDay);
const isOpen = () => C.forceBirthdayMode || Date.now() >= target;
document.title = 'Para ' + C.name;

// Mango reutilizable: toca → se aplasta + frase. roam = cambia de lugar.
function mango(parent, roam) {
  const b = h('button', { class: 'mango', 'aria-label': 'mango' }), t = h('span', { class: 'mtip', role: 'status' });
  const w = h('span', { class: 'mw' }, b, t); b.innerHTML = MANGO; let i = 0, tm;
  b.onclick = () => {
    b.classList.remove('sq'); void b.offsetWidth; b.classList.add('sq');
    t.textContent = C.mangoLines[i++ % C.mangoLines.length]; t.classList.add('on');
    clearTimeout(tm); tm = setTimeout(() => { t.classList.remove('on');
      if (roam) { w.style.left = (8 + Math.random() * 74) + '%'; b.style.setProperty('--r', (Math.random() * 70 - 35) + 'deg'); } }, 1900);
  };
  parent.append(w);
}

// ---------- Espera ----------
$('#wTitle').textContent = C.waitingTitle; $('#wMsg').textContent = C.waitingMessage;
$('#wAside').textContent = C.waitingAside; $('#wReturn').textContent = C.waitingReturn;
mango($('#wait'), true);
let timer;
function tick() {
  const d = target - Date.now();
  if (isOpen()) { clearInterval(timer); return unlock(); }
  const s = Math.floor(d / 1000), parts = [[Math.floor(s / 86400), 'días'], [Math.floor(s % 86400 / 3600), 'horas'], [Math.floor(s % 3600 / 60), 'min'], [s % 60, 'seg']];
  $('#count').replaceChildren(...parts.map(([n, l]) => h('div', {}, pad(n), h('small', {}, l))));
}

// ---------- Desbloqueo ----------
function unlock() {
  $('#wait').hidden = true; $('#gate').hidden = false;
  $('#g1').textContent = C.unlockMessage;
  $('#gTitle').textContent = `Feliz cumpleaños, ${C.name}.`; $('#gAge').textContent = C.age; $('#gDate').textContent = dateTxt;
  setTimeout(() => { $('#g1').hidden = true; $('#g2').hidden = false; }, 2000);
  $('#enter').onclick = () => { $('#gate').hidden = true; $('#main').hidden = false; scrollTo(0, 0); build(); };
}

// ---------- Contenido ----------
function build() {
  $('#heroTitle').textContent = C.heroTitle; $('#hDate').textContent = dateTxt; $('#hAge').textContent = C.age;

  // Colección
  const sheet = $('#sheet');
  C.memories.forEach((m, i) => {
    const ic = h('span', { class: 'ic' }); m.icon === '🥭' ? ic.innerHTML = MANGO : ic.textContent = m.icon || '✦';
    const b = h('button', { class: 'obj o' + (i % 5), style: `--r:${[-4, 3, -2, 5, -6][i % 5]}deg` }, ic, h('span', {}, m.title));
    b.onclick = () => { $('#sTitle').textContent = m.title; $('#sText').textContent = m.text; sheet.showModal(); };
    $('#board').append(b);
  });
  $('#sClose').onclick = () => sheet.close();
  sheet.onclick = e => { if (e.target === sheet) sheet.close(); };

  // Editorial
  Array.from({ length: 21 }, (_, i) => C.thingsIAdmire[i] || `[Cosa ${i + 1} que admiras de ti]`)
    .forEach((t, i) => $('#chapters').append(h('article', { class: 'ch' }, h('span', { class: 'n' }, pad(i + 1)), h('p', {}, t))));

  // Constelación
  $('#leftIntro').textContent = C.leftIntro;
  const pts = [], sky = $('#sky');
  C.thingsSheLeftMe.forEach((s, i) => {
    const x = s.x ?? 14 + (i * 37) % 72, y = s.y ?? 10 + (i * 53) % 78; pts.push(x + ',' + y);
    const b = h('button', { class: 'star', style: `left:${x}%;top:${y}%;--d:${i * .3}s` }, s.word);
    b.onclick = () => { sky.querySelectorAll('.on').forEach(e => e.classList.remove('on')); b.classList.add('on'); $('#skyNote').textContent = s.text; };
    sky.append(b);
  });
  sky.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts.join(' ')}"/></svg>`);

  // Regalos: tarjetas con scroll horizontal; al tocar se abre el contenido
  const gd = $('#gd'), gb = $('#gb');
  const R = {
    playlist: (g, box) => box.append(h('p', { class: 'serif' }, g.text || ''), C.playlistUrl
      ? h('a', { class: 'btn', href: C.playlistUrl, target: '_blank', rel: 'noopener' }, 'Abrir en Spotify')
      : h('p', { class: 'muted' }, '[Falta playlistUrl en config.js]')),
    album: (g, box) => {
      const m = [...C.photos.map(p => ({ ...p, v: 0 })), ...C.videos.map(p => ({ ...p, v: 1 }))];
      if (!m.length) return box.append(h('p', { class: 'muted', style: 'padding:4rem 1.5rem' }, '[Agrega fotos o videos en config.js]'));
      const tr = h('div', { class: 'track' }), n = h('span', { class: 'cnt' }, `1 / ${m.length}`);
      m.forEach(x => tr.append(h('figure', {},
        x.v ? h('video', { src: x.src, poster: x.poster || '', controls: '', playsinline: '', preload: 'none' }) : h('img', { src: x.src, alt: x.caption || '', loading: 'lazy' }),
        h('figcaption', {}, x.caption || ''))));
      tr.onscroll = () => { n.textContent = `${Math.round(tr.scrollLeft / tr.clientWidth) + 1} / ${m.length}`; };
      box.append(tr, n);
    },
    letter: (g, box) => { const b = h('button', { class: 'btn' }, 'Ir a la carta'); b.onclick = () => { gd.close(); $('#letter').scrollIntoView(); }; box.append(h('p', { class: 'serif' }, 'La carta completa está más abajo.'), b); },
    message: (g, box) => {
      const b = h('button', { class: 'hold' }, h('i'), 'Mantén presionado'); let t;
      const open = () => { b.className = 'hold done'; b.textContent = g.text; };
      const stop = () => { clearTimeout(t); if (!b.classList.contains('done')) b.classList.remove('go'); };
      b.onpointerdown = () => { b.classList.add('go'); t = setTimeout(open, 800); };
      b.onpointerup = b.onpointerleave = b.onpointercancel = stop;
      b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') open(); };
      box.append(b);
    },
    story: (g, box) => {
      const ls = (g.text || '').split('\n').filter(Boolean); let i = 0;
      const t = h('div', { class: 'serif' }), b = h('button', { class: 'btn' }, 'Siguiente');
      const next = () => { t.append(h('p', {}, ls[i++])); if (i >= ls.length) b.hidden = true; };
      b.onclick = next; next(); box.append(t, b);
    }
  };
  C.gifts.forEach((g, i) => {
    const b = h('button', { class: 'gc c' + (i % 3) }, h('span', { class: 'ct' }, g.title), h('span', { class: 'cs' }, g.hint || ''));
    b.onclick = () => { gb.replaceChildren(); gd.className = g.type === 'album' ? 'gal' : ''; $('#gT').textContent = g.title; R[g.type](g, gb); gd.showModal(); };
    $('#giftList').append(b);
  });
  $('#gClose').onclick = () => gd.close();
  gd.onclick = e => { if (e.target === gd && gd.className !== 'gal') gd.close(); };
  gd.onclose = () => gb.replaceChildren();

  // Carta
  const L = $('#letterBody');
  C.letter.split(/\n\s*\n/).forEach(p => L.append(h('p', {}, p)));

  // Epílogo + cierre
  C.epilogue.forEach(l => $('#epiLines').append(h('p', { class: 'serif rv' }, l)));
  $('#cTitle').textContent = `Feliz cumpleaños, ${C.name}.`; $('#cAge').textContent = C.age;
  $('#cMsg').textContent = C.finalMessage; $('#cSig').textContent = C.signature; $('#cPs').textContent = C.ps;
  mango($('#cMango'), false);

  // Apariciones al hacer scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .45 });
  document.querySelectorAll('.rv,.ch').forEach(e => io.observe(e));
}

if (isOpen()) unlock(); else { tick(); timer = setInterval(tick, 1000); }
})();