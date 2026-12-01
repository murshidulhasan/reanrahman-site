// Small progressive enhancements. Every page works without this file.
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Mobile menu
  const toggle = $('.nav-toggle'), menu = $('#nav-list');
  if (toggle && menu) {
    const set = open => { menu.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); };
    toggle.addEventListener('click', () => set(!menu.classList.contains('open')));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { set(false); toggle.focus(); } });
    $$('a', menu).forEach(a => a.addEventListener('click', () => set(false)));
  }

  // Vimeo: load the player only when someone presses play
  document.addEventListener('click', e => {
    const b = e.target.closest('.film-play');
    if (!b) return;
    const id = b.dataset.vimeo;
    const f = document.createElement('iframe');
    f.src = `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1&title=0&byline=0&portrait=0`;
    f.title = b.dataset.title || 'Video';
    f.allow = 'autoplay; fullscreen; picture-in-picture';
    f.allowFullscreen = true;
    f.style.aspectRatio = getComputedStyle(b).aspectRatio;
    b.replaceWith(f);
    f.focus();
  });

  // Sideways scrollers: buttons and arrow keys
  $$('[data-scroll]').forEach(btn => btn.addEventListener('click', () => {
    const sc = btn.dataset.target ? $(btn.dataset.target) : btn.closest('.wrap')?.querySelector('.quotes');
    if (sc) sc.scrollBy({ left: Number(btn.dataset.scroll) * sc.clientWidth * 0.8, behavior: 'smooth' });
  }));
  $$('.sheet, .carousel, .quotes').forEach(sc => sc.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); sc.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * sc.clientWidth * 0.8, behavior: 'smooth' }); }
  }));

  // Filter chips (film library and gallery)
  const chips = $$('.chip[data-filter]');
  if (chips.length) {
    const groups = $$('.lib-group, .gal-group');
    const apply = f => {
      chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.filter === f)));
      groups.forEach(g => { g.hidden = !(f === 'all' || g.dataset.group === f || (f === 'reels' && g.dataset.reels === 'true')); });
    };
    chips.forEach(c => c.addEventListener('click', () => {
      apply(c.dataset.filter);
      try { history.replaceState(null, '', c.dataset.filter === 'all' ? location.pathname : '#' + c.dataset.filter.toLowerCase().replace(/\s+/g, '-')); } catch {}
    }));
    const h = decodeURIComponent(location.hash.slice(1));
    const match = chips.find(c => c.dataset.filter.toLowerCase().replace(/\s+/g, '-') === h) || (groups.find(g => g.id === h) && null);
    if (match) apply(match.dataset.filter);
  }

  // Lightbox for photo links
  const links = $$('a[data-lightbox]');
  if (links.length && 'HTMLDialogElement' in window) {
    const dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.setAttribute('aria-label', 'Photo viewer');
    dlg.innerHTML = '<div class="lb-stage"><img alt=""></div><div class="lb-bar"><span class="lb-cap"></span><span class="lb-count"></span></div><button class="lb-btn lb-close" type="button" aria-label="Close">✕</button><button class="lb-btn lb-prev" type="button" aria-label="Previous photo">←</button><button class="lb-btn lb-next" type="button" aria-label="Next photo">→</button>';
    document.body.append(dlg);
    const im = $('img', dlg), cap = $('.lb-cap', dlg), count = $('.lb-count', dlg);
    let set = [], i = 0;
    const show = n => {
      i = (n + set.length) % set.length;
      const a = set[i], t = $('img', a);
      im.src = a.href; im.alt = t?.alt || '';
      cap.textContent = t?.alt || ''; count.textContent = `${i + 1} / ${set.length}`;
    };
    links.forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      set = links.filter(l => !l.closest('[hidden]') && (l.closest('.gal-group') ? true : l.dataset.lightbox === a.dataset.lightbox));
      show(set.indexOf(a)); dlg.showModal();
    }));
    $('.lb-close', dlg).onclick = () => dlg.close();
    $('.lb-prev', dlg).onclick = () => show(i - 1);
    $('.lb-next', dlg).onclick = () => show(i + 1);
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.classList.contains('lb-stage')) dlg.close(); });
    dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); });
    let x0 = null;
    dlg.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  // Booking form: send in the background, keep the visitor on the page
  $$('form.form').forEach(form => form.addEventListener('submit', async e => {
    e.preventDefault();
    const status = $('.form-status', form), btn = $('button[type=submit]', form);
    if (!form.reportValidity()) return;
    status.className = 'form-status';
    if (form.dataset.demo) { status.textContent = 'This is a preview of the new site, so the form doesn’t send yet. On the live site this goes straight to Rean.'; return; }
    btn.disabled = true; status.textContent = 'Sending…';
    try {
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(r.status);
      form.reset();
      status.textContent = 'Thank you. Your inquiry is in, and I’ll reply personally soon.';
    } catch {
      const d = new FormData(form);
      const body = [...d].filter(([k]) => k !== 'company').map(([k, v]) => `${k}: ${v}`).join('\n');
      status.className = 'form-status err';
      status.innerHTML = '';
      status.append('The form couldn’t send right now. ');
      const a = document.createElement('a');
      a.href = `mailto:reanrahman@gmail.com?subject=${encodeURIComponent('Booking inquiry')}&body=${encodeURIComponent(body)}`;
      a.textContent = 'Email it to reanrahman@gmail.com instead';
      status.append(a, '.');
    } finally { btn.disabled = false; }
  }));

  if (new URLSearchParams(location.search).has('sent')) { const m = $('.sent-msg'); if (m) m.hidden = false; }
}
