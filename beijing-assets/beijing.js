(() => {
  'use strict';
  // Reserve image space before lazy loading so anchor targets do not move.
  const imageSizes = {
    'photo-safety-island.jpg':[400,266],
    'photo-safety-smart-crossing.jpg':[1800,1350],
    'photo-safety-enforcement.jpg':[1280,544],
    'diagram-responsibility.svg':[1100,570], 'diagram-measures.svg':[1100,540],
    'districts-tongzhou.svg':[1100,800], 'diagram-smart.svg':[1100,570],
    'diagram-implementation.svg':[1100,530], 'diagram-lessons.svg':[1100,570],
    'central-roads-ru.png':[889,1748], 'current-beijing-network-ru.png':[1072,1974],
    'current-central-network-ru.png':[1072,2031], 'current-region-network-ru.png':[1191,2631],
    'document-cover.png':[1072,1516], 'garden-project-4.jpg':[1800,1125],
    'garden-project-5.jpg':[1800,1125], 'garden-project-7.jpg':[1800,1165],
    'photo-bus.jpg':[1800,1200], 'photo-central-green-forest.jpg':[1400,933],
    'photo-centres.jpg':[1800,1201], 'photo-control.jpg':[1200,800],
    'photo-daxing-aerial-abb.jpg':[1280,720], 'photo-daxing-exterior.jpg':[1600,1066],
    'photo-daxing-interior.jpg':[1600,1288], 'photo-forbidden-city-overview.jpg':[768,512],
    'photo-governance.jpg':[1800,1200], 'photo-green.jpg':[1800,1350],
    'photo-interior.jpg':[640,480], 'photo-intro.jpg':[1800,1200],
    'photo-priorities.jpg':[1800,1200], 'photo-questions.jpg':[1800,1200],
    'photo-rail.jpg':[1800,1200], 'photo-reflection.jpg':[1125,1500],
    'photo-roads.jpg':[1800,1200], 'photo-siheyuan-overhead.jpg':[800,533],
    'photo-siheyuan-reference.jpg':[640,426], 'photo-songzhuang-park.jpg':[1400,934],
    'photo-streets.jpg':[1800,1350], 'photo-targets.jpg':[1800,1200],
    'photo-tongzhou-2026.jpg':[800,480], 'photo-tongzhou.jpg':[1800,1193],
    'photo-transfer.jpg':[1800,1200], 'photo-wangjing-garden.jpg':[1500,1001],
    'planned-expressways-ru.png':[1072,1825], 'planned-highways-ru.png':[1191,2271],
    'rail-network-ru.png':[894,1510], 'siheyuan-plan.png':[489,863]
  };
  document.querySelectorAll('main img').forEach(image => {
    const size = imageSizes[image.getAttribute('src')?.split('/').pop()];
    if (size) [image.width, image.height] = size;
  });
  const slides = [...document.querySelectorAll('main > .slide')];
  const previous = document.getElementById('previous');
  const next = document.getElementById('next');
  const counter = document.getElementById('counter');
  const progress = document.querySelector('.progress');
  const links = [...document.querySelectorAll('nav a')];
  const roadsLink = links.find(link => link.hash === '#roads');
  roadsLink.textContent = 'Дороги и внешние связи';
  const safetyLink = document.createElement('a');
  safetyLink.href = '#road-safety';
  safetyLink.textContent = 'Безопасность движения';
  roadsLink.before(safetyLink);
  links.splice(links.indexOf(roadsLink), 0, safetyLink);
  const daxingLink = document.createElement('a');
  daxingLink.href = '#daxing';
  daxingLink.textContent = 'Аэропорт Дасин';
  roadsLink.after(daxingLink);
  links.splice(links.indexOf(roadsLink) + 1, 0, daxingLink);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const menuToggle = document.getElementById('menu-toggle');
  const sectionMenu = document.getElementById('section-menu');
  function closeMenu(returnFocus = false) {
    sectionMenu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.querySelector('.menu-icon').textContent = '☰';
    if (returnFocus) menuToggle.focus({ preventScroll: true });
  }
  menuToggle.addEventListener('click', () => {
    if (!sectionMenu.hidden) return closeMenu();
    sectionMenu.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.querySelector('.menu-icon').textContent = '×';
  });
  sectionMenu.addEventListener('click', event => {
    const link = event.target.closest('a');
    const target = link && document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    closeMenu();
    history.pushState(null, '', link.hash);
    // A direct jump avoids smooth-scroll drift across a long image-heavy page.
    target.scrollIntoView({ behavior: 'instant', block: 'start' });
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    requestUpdate();
  });
  document.addEventListener('click', event => {
    if (!sectionMenu.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !sectionMenu.hidden) {
      event.preventDefault();
      closeMenu(true);
    }
  });
  document.addEventListener('focusin', event => {
    if (!sectionMenu.contains(event.target) && event.target !== menuToggle) closeMenu();
  });
  let current = 0;
  let scheduled = false;

  slides.forEach((slide, index) => {
    slide.querySelector('.slide-number').textContent = `${String(index + 1).padStart(2, '0')} / ${slides.length}`;
  });

  function update() {
    scheduled = false;
    const marker = window.scrollY + window.innerHeight * 0.35;
    current = 0;
    slides.forEach((slide, index) => {
      if (slide.offsetTop <= marker) current = index;
    });
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll > 0 && window.scrollY >= maxScroll - 2) current = slides.length - 1;
    counter.textContent = `${current + 1} / ${slides.length}`;
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    progress.style.width = `${maxScroll > 0 ? Math.min(100, Math.max(0, window.scrollY / maxScroll * 100)) : 100}%`;
    links.forEach(link => {
      if (link.hash === `#${slides[current].id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function requestUpdate() {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(update);
    }
  }

  function go(index) {
    const target = slides[Math.max(0, Math.min(slides.length - 1, index))];
    target.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
  }

  previous.addEventListener('click', () => go(current - 1));
  next.addEventListener('click', () => go(current + 1));
  document.getElementById('print').addEventListener('click', () => window.print());
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  window.addEventListener('load', requestUpdate);
  if (document.fonts) document.fonts.ready.then(requestUpdate);

  const dialog = document.getElementById('map-dialog');
  const largeImage = document.getElementById('map-large');
  const canvas = dialog.querySelector('.map-scroll');
  const zoomValue = document.getElementById('zoom-value');
  const zoomIn = document.getElementById('zoom-in');
  const zoomOut = document.getElementById('zoom-out');
  let scale = 0;
  function setScale(value) {
    scale = Math.max(0, Math.min(3, value));
    canvas.classList.toggle('is-zoomed', scale > 0);
    largeImage.style.width = scale > 0 ? `${scale * 100}%` : '';
    zoomValue.textContent = scale > 0 ? `${Math.round(scale * 100)}%` : 'Вписать';
    zoomIn.disabled = scale >= 3;
    zoomOut.disabled = scale === 0;
    if (scale === 0) canvas.scrollTo(0, 0);
  }
  zoomIn.addEventListener('click', () => setScale(scale === 0 ? 1 : scale + 0.5));
  zoomOut.addEventListener('click', () => setScale(scale <= 1 ? 0 : scale - 0.5));
  document.getElementById('zoom-fit').addEventListener('click', () => setScale(0));
  let mapTrigger = null;
  document.querySelectorAll('.map-open').forEach(button => {
    button.addEventListener('click', () => {
      mapTrigger = button;
      largeImage.src = button.dataset.map;
      largeImage.alt = button.querySelector('img')?.alt || button.dataset.alt || button.dataset.caption;
      document.getElementById('map-title').textContent = button.closest('figure')?.querySelector('figcaption strong')?.textContent || 'Иллюстрация к стратегии';
      const caption = document.getElementById('map-caption');
      caption.replaceChildren();
      const originalCaption = button.closest('figure')?.querySelector('figcaption');
      if (originalCaption) caption.append(...[...originalCaption.childNodes].map(node => node.cloneNode(true)));
      else caption.textContent = button.dataset.caption;
      document.getElementById('map-original').href = button.dataset.map;
      setScale(0);
      dialog.showModal();
      document.body.classList.add('photo-is-open');
    });
  });
  document.getElementById('close-map').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('photo-is-open');
    if (mapTrigger) mapTrigger.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', event => {
    if (dialog.open || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.target.closest('a, button, input, textarea, select, [contenteditable="true"]')) return;
    if (event.key === 'ArrowRight' || event.key === 'PageDown') {
      event.preventDefault();
      go(current + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      go(current - 1);
    }
  });
  update();
})();
