(() => {
  const C = birthdayConfig;
  const $ = selector => document.querySelector(selector);
  function h(tag, attributes = {}, ...children) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    node.append(...children);
    return node;
  }
  const pad = number => String(number).padStart(2, '0');
  const mangoArt = '<svg viewBox="0 0 48 56" aria-hidden="true"><path d="M26 6c3-3 9-3 12 0-4 0-8 1-10 4z" fill="#5b7a3a"/><path d="M24 10c12-2 22 8 21 22-1 14-12 22-23 20C10 50 2 38 5 26c2-9 9-15 19-16z" fill="#e8a33d"/><path d="M12 24c2-5 6-8 11-9" stroke="#f6d27a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
  const dateText = pad(C.birthdayDay) + '.' + pad(C.birthdayMonth);
  const birthday = new Date(C.birthdayYear, C.birthdayMonth - 1, C.birthdayDay);
  const isOpen = () => C.forceBirthdayMode || Date.now() >= birthday;
  const review = C.forceBirthdayMode && ['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname)
    && new URLSearchParams(location.search).has('review');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const dialog = $('#gd');
  const dialogBody = $('#gb');
  const galleryDate = new Intl.DateTimeFormat('es', { dateStyle: 'long', timeZone: 'UTC' });
  let releaseGift = () => {};
  document.title = 'Para ' + C.name;

  function mango(parent, roam) {
    const button = h('button', { class: 'mango', 'aria-label': 'mango', type: 'button' });
    const line = h('span', { class: 'mtip', role: 'status' });
    const wrapper = h('span', { class: 'mw' }, button, line);
    button.innerHTML = mangoArt;
    let count = 0;
    let timeout;
    button.onclick = () => {
      button.classList.remove('sq');
      void button.offsetWidth;
      button.classList.add('sq');
      line.textContent = C.mangoLines[count++ % C.mangoLines.length];
      line.classList.add('on');
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        line.classList.remove('on');
        if (roam) {
          const room = Math.max(0, parent.clientWidth - button.offsetWidth - 32);
          wrapper.style.setProperty('--mango-x', (16 + Math.random() * room - parent.clientWidth * .22) + 'px');
          button.style.setProperty('--r', (Math.random() * 70 - 35) + 'deg');
        }
      }, 1900);
    };
    parent.append(wrapper);
  }

  $('#wTitle').textContent = C.waitingTitle;
  $('#wMsg').textContent = C.waitingMessage;
  $('#wAside').textContent = C.waitingAside;
  $('#wReturn').textContent = C.waitingReturn;
  mango($('#wait'), true);

  function tick() {
    if (isOpen()) {
      clearInterval(timer);
      unlock();
      return;
    }
    const seconds = Math.floor((birthday - Date.now()) / 1000);
    const parts = [
      [Math.floor(seconds / 86400), 'días'], [Math.floor(seconds % 86400 / 3600), 'horas'],
      [Math.floor(seconds % 3600 / 60), 'min'], [seconds % 60, 'seg'],
    ];
    $('#count').replaceChildren(...parts.map(([value, label]) =>
      h('div', {}, pad(value), h('small', {}, label))));
  }

  function unlock() {
    $('#wait').hidden = true;
    if (review) {
      enter();
      openGift(C.gifts.find(gift => gift.type === 'album'));
      return;
    }
    $('#gate').hidden = false;
    $('#g1').textContent = C.unlockMessage;
    $('#gTitle').textContent = 'Feliz cumpleaños, ' + C.name + '.';
    $('#gAge').textContent = C.age;
    $('#gDate').textContent = dateText;
    setTimeout(() => {
      $('#g1').hidden = true;
      $('#g2').hidden = false;
    }, reducedMotion.matches ? 500 : 2000);
    $('#enter').onclick = enter;
  }

  function enter() {
    $('#gate').hidden = true;
    $('#main').hidden = false;
    scrollTo({ top: 0, behavior: 'instant' });
    build();
    if (!review) {
      $('#hero').classList.add('hero-enter');
      const title = $('#heroTitle');
      title.tabIndex = -1;
      title.focus({ preventScroll: true });
    }
  }

  const giftIcons = {
    // Spotify mark from https://github.com/simple-icons/simple-icons/blob/develop/icons/spotify.svg
    playlist: 'M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z',
    album: 'M6 5h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM4 15l4-4 4 4 3-3 5 5M16.5 9h.01',
    letter: 'M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm-2 2 9 6 9-6'
  };

  function icon(shape) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', shape);
    svg.append(path);
    return svg;
  }

  function arrow(direction) {
    return icon(direction === 'left' ? 'm14 6-6 6 6 6' : 'm10 6 6 6-6 6');
  }

  function showLetter() {
    const letter = h('article', { class: 'letter-body' });
    for (const paragraph of birthdayLetter) {
      const p = h('p');
      for (const part of paragraph) {
        let text = document.createTextNode(part.text);
        if (part.italic) text = h('em', {}, text);
        if (part.bold) text = h('strong', {}, text);
        p.append(text);
      }
      letter.append(p);
    }
    dialogBody.append(letter);
  }

  function showGallery() {
    const items = birthdayGallery;
    if (!items.length) {
      dialogBody.append(h('p', { class: 'dialog-message' }, 'El álbum todavía está vacío.'));
      return () => {};
    }
    const track = h('div', { class: 'gallery-track', role: 'region', 'aria-label': 'Carrusel de fotos y videos', tabindex: '0' });
    const previous = h('button', { class: 'icon-button gallery-arrow gallery-previous', type: 'button', 'aria-label': 'Anterior' }, arrow('left'));
    const next = h('button', { class: 'icon-button gallery-arrow gallery-next', type: 'button', 'aria-label': 'Siguiente' }, arrow('right'));
    const indicator = h('p', { class: 'gallery-count', 'aria-live': 'polite', 'aria-atomic': 'true' });
    const details = h('p', { class: 'review-details' });
    const footer = h('footer', { class: 'gallery-footer' }, indicator);
    const slides = items.map((_, i) => h('div', { class: 'gallery-slide', role: 'group', 'aria-label': (i + 1) + ' de ' + items.length, inert: '' }));
    track.append(...slides);
    dialogBody.append(h('div', { class: 'gallery-stage' }, track, previous, next), footer);

    let jumpInput;
    if (review) {
      jumpInput = h('input', { id: 'galleryJump', type: 'number', min: 1, max: items.length, required: '' });
      const jump = h('form', { class: 'review-jump' },
        h('label', { for: 'galleryJump' }, 'Ir al número'), jumpInput,
        h('button', { class: 'btn', type: 'submit' }, 'Ver'));
      jump.addEventListener('submit', event => {
        event.preventDefault();
        goTo(jumpInput.valueAsNumber - 1, false);
      });
      footer.append(jump, details);
    }

    let index = 0;
    let size = 0;
    const mounted = new Map();

    function mediaAt(at) {
      const item = items[at];
      const label = (item.kind === 'video' ? 'Video ' : 'Foto ') + (at + 1);
      const media = item.kind === 'video'
        ? h('video', { src: item.src, poster: item.poster, controls: '', playsinline: '', preload: 'none', 'aria-label': label })
        : h('img', { src: item.src, alt: label, decoding: 'async', draggable: 'false' });
      const frame = h('figure', { class: 'gallery-media ' + item.kind }, media);
      if (item.caption) frame.append(h('figcaption', { class: 'gallery-caption' }, item.caption));
      media.addEventListener('error', () => {
        slides[at].replaceChildren(h('p', { class: 'media-error' }, 'No se pudo cargar este archivo.'));
      });
      slides[at].append(frame);
      return media;
    }

    function render(at) {
      const oldIndex = index;
      index = at;
      slides[oldIndex].inert = true;
      slides[index].inert = false;
      if (oldIndex !== index && mounted.get(oldIndex) instanceof HTMLVideoElement) {
        mounted.get(oldIndex).pause();
      }
      for (const [position] of mounted) {
        if (Math.abs(position - index) > 1) {
          slides[position].replaceChildren();
          mounted.delete(position);
        }
      }
      for (const position of [index, index + 1, index - 1]) {
        if (items[position] && !mounted.has(position)) mounted.set(position, mediaAt(position));
      }
      const item = items[index];
      previous.disabled = index === 0;
      next.disabled = index === items.length - 1;
      indicator.textContent = (index + 1) + ' / ' + items.length;
      if (review) {
        if (document.activeElement !== jumpInput) jumpInput.value = index + 1;
        details.textContent = item.date
          ? 'Archivo del ' + galleryDate.format(new Date(item.date))
          : 'Sin fecha de captura';
      }
    }

    function goTo(at, smooth) {
      const target = Math.max(0, Math.min(items.length - 1, at));
      const behavior = smooth && !reducedMotion.matches ? 'smooth' : 'instant';
      track.scrollTo({ left: target * track.clientWidth, behavior });
      if (behavior === 'instant') render(target);
    }

    previous.onclick = () => goTo(index - 1, true);
    next.onclick = () => goTo(index + 1, true);
    track.addEventListener('scroll', () => {
      if (!track.clientWidth) return;
      const at = Math.min(items.length - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));
      if (at !== index) render(at);
    }, { passive: true });
    const resize = new ResizeObserver(() => {
      if (track.clientWidth && track.clientWidth !== size) {
        size = track.clientWidth;
        if (Math.round(track.scrollLeft / size) !== index) goTo(index, false);
      }
    });
    resize.observe(track);
    track.addEventListener('keydown', event => {
      if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      goTo(index + (event.key === 'ArrowRight' ? 1 : -1), true);
    });
    render(0);
    return () => {
      resize.disconnect();
      for (const media of mounted.values()) {
        if (media instanceof HTMLVideoElement) {
          media.pause();
          media.removeAttribute('src');
          media.load();
        }
      }
    };
  }

  function openGift(gift) {
    if (dialog.open) return;
    dialog.className = 'gift-dialog ' + gift.type;
    $('#gT').textContent = gift.title;
    $('#galleryHint').hidden = gift.type !== 'album';
    dialog.removeAttribute('aria-describedby');
    if (gift.type === 'playlist') {
      dialogBody.append(h('p', { class: 'dialog-message' }, gift.text));
      if (C.playlistUrl) {
        dialogBody.append(h('a', { class: 'btn', href: C.playlistUrl, target: '_blank', rel: 'noopener' }, 'Abrir en Spotify'));
      }
    } else if (gift.type === 'album') {
      dialog.setAttribute('aria-describedby', 'galleryHint');
      releaseGift = showGallery();
    } else {
      showLetter();
    }
    dialog.showModal();
  }

  $('#gClose').onclick = () => dialog.close();
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    releaseGift();
    releaseGift = () => {};
    dialogBody.replaceChildren();
  });

  function build() {
    $('#heroTitle').textContent = C.heroTitle;
    $('#hDate').textContent = dateText;
    $('#hAge').textContent = C.age;
    for (const gift of C.gifts) {
      const titleId = 'gift-title-' + gift.type;
      const descriptionId = 'gift-description-' + gift.type;
      const copy = h('span', { class: 'gift-copy' },
        h('span', { class: 'gift-title', id: titleId }, gift.title));
      const card = h('button', { class: 'gift-card ' + gift.type, type: 'button', 'aria-haspopup': 'dialog' },
        h('span', { class: 'gift-icon' }, icon(giftIcons[gift.type])),
        copy, h('span', { class: 'gift-arrow' }, arrow('right')));
      card.setAttribute('aria-labelledby', titleId);
      if (gift.text) {
        copy.append(h('span', { class: 'gift-description', id: descriptionId }, gift.text));
        card.setAttribute('aria-describedby', descriptionId);
      }
      card.onclick = () => openGift(gift);
      $('#giftList').append(card);
    }

    for (const line of C.epilogue) $('#epiLines').append(h('p', { class: 'serif rv' }, line));
    $('#cTitle').textContent = 'Feliz cumpleaños, ' + C.name + '.';
    $('#cAge').textContent = C.age;
    $('#cMsg').textContent = C.finalMessage;
    $('#cSig').textContent = C.signature;
    $('#cPs').textContent = C.ps;
    mango($('#cMango'), false);

    if ('IntersectionObserver' in window) {
      const punchline = $('#punchline');
      const animatePunchline = !reducedMotion.matches && punchline.getBoundingClientRect().top >= innerHeight;
      if (animatePunchline) punchline.classList.add('waiting-reveal');
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('waiting-reveal');
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        }
      }, { threshold: .15 });
      document.querySelectorAll('.rv').forEach(node => observer.observe(node));
      if (animatePunchline) observer.observe(punchline);
    }
  }

  let timer;
  if (isOpen()) {
    unlock();
  } else {
    timer = setInterval(tick, 1000);
    tick();
    const code = $('#previewCode');
    const feedback = $('#previewFeedback');
    $('#previewAccess').hidden = !C.previewCodeHash || !globalThis.crypto?.subtle;
    code.addEventListener('input', () => {
      code.removeAttribute('aria-invalid');
      feedback.textContent = '';
    });
    $('#previewForm').addEventListener('submit', async event => {
      event.preventDefault();
      const value = code.value;
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
      if (isOpen() || code.value !== value || $('#wait').hidden) return;
      const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
      if (hash !== C.previewCodeHash) {
        code.setAttribute('aria-invalid', 'true');
        feedback.textContent = 'La contraseña no coincide.';
        code.focus();
        return;
      }
      clearInterval(timer);
      code.value = '';
      $('#wait').hidden = true;
      enter();
    });
  }
})();
