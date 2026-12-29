{
const S = window.SITE, $ = id => document.getElementById(id), all = q => [...document.querySelectorAll(q)];
const make = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const calm = matchMedia('(prefers-reduced-motion:reduce)');

/* measurements: cm / in */
const VALUES = { height: ['168 cm', '5′6″'], bust: ['76 cm', '30 in'], waist: ['69 cm', '27 in'], hips: ['89 cm', '35 in'],
  hair: ['About 60 cm', 'About 24 in'], eyes: ['Brown', 'Brown'], dress: ['XS', 'XS'], shoe: ['IND 5', 'IND 5'] };
let unit = 'cm', look = 0, open = null;
const value = key => VALUES[key][unit === 'cm' ? 0 : 1];
function setUnit(u) {
  unit = u;
  all('.units button').forEach(b => b.setAttribute('aria-pressed', b.dataset.u === u));
  all('[data-cm]').forEach(e => e.textContent = e.dataset[u]);
  all('.pin b').forEach(b => b.textContent = value(b.dataset.k));
}
all('.units button').forEach(b => b.addEventListener('click', () => setUnit(b.dataset.u)));

/* opening screen: looks and pins */
const frame = $('frame');
S.looks.forEach((l, i) => {
  const img = make('img', { alt: l.alt, src: `img/${l.img}.webp` });
  if (i) img.loading = 'lazy';
  frame.append(img);
  const b = make('button', { type: 'button', textContent: l.name });
  b.addEventListener('click', () => showLook(i));
  $('looks').append(b);
});
function openPin(key) {
  open = key;
  all('.pin').forEach(p => p.setAttribute('aria-expanded', p.dataset.k === key));
  all('[data-m]').forEach(m => m.classList.toggle('on', m.dataset.m === key));
}
function showLook(i) {
  look = i;
  [...$('looks').children].forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  frame.querySelectorAll('img').forEach((m, n) => { m.classList.toggle('on', n === i); m.setAttribute('aria-hidden', n !== i); });
  all('.pin').forEach(p => p.remove());
  for (const [name, key, x, y] of S.looks[i].pins) {
    const b = make('b', { textContent: value(key) }); b.dataset.k = key;
    const p = make('button', { type: 'button', className: 'pin' + (x > 55 ? ' l' : '') }, make('span', {}, name, b));
    p.dataset.k = key; p.setAttribute('aria-label', name); p.style.left = x + '%'; p.style.top = y + '%';
    p.addEventListener('click', () => openPin(open === key ? null : key));
    frame.append(p);
  }
  openPin('height');
}
showLook(0);

/* gallery */
const CATS = [['all', 'All'], ['editorial', 'Editorial'], ['beauty', 'Beauty'], ['ethnic', 'Ethnic wear'], ['commercial', 'Commercial']];
const catName = Object.fromEntries(CATS);
let shown = S.photos, at = 0;
const tiles = S.photos.map(p => {
  const b = make('button', { type: 'button' }, make('img', { src: `img/${p.img}-s.webp`, alt: p.alt, loading: 'lazy' }));
  b.setAttribute('aria-label', 'Open photo: ' + p.alt);
  b.style.viewTransitionName = 'p' + p.img;
  b.addEventListener('click', () => { at = shown.indexOf(p); paint(); $('box').showModal(); });
  return b;
});
$('grid').append(...tiles);
CATS.forEach(([k, n]) => { const b = make('button', { type: 'button', textContent: n }); b.dataset.k = k; b.addEventListener('click', () => filter(k)); $('tabs').append(b); });
function filter(k, animate = true) {
  const run = () => {
    shown = S.photos.filter(p => k === 'all' || p.cat === k);
    tiles.forEach((t, i) => t.hidden = !shown.includes(S.photos[i]));
    [...$('tabs').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
    $('count').textContent = shown.length + ' photos';
  };
  animate && document.startViewTransition && !calm.matches ? document.startViewTransition(run) : run();
}
filter('all', false);
all('a[data-cat]').forEach(a => a.addEventListener('click', () => filter(a.dataset.cat, false)));

/* photo viewer */
const box = $('box');
function paint() {
  const p = shown[at];
  $('big').src = `img/${p.img}.webp`; $('big').alt = p.alt;
  $('cap').textContent = `${catName[p.cat]}, ${at + 1} of ${shown.length}` + (p.credit ? `. Photo by ${p.credit}` : '');
}
const step = d => { at = (at + d + shown.length) % shown.length; paint(); };
$('prev').addEventListener('click', () => step(-1));
$('next').addEventListener('click', () => step(1));
$('x').addEventListener('click', () => box.close());
box.addEventListener('click', e => { if (e.target === box || e.target.tagName === 'FIGURE') box.close(); });
box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
let x0 = null;
box.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
box.addEventListener('touchend', e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); x0 = null; });

/* dock highlights the section on screen */
const links = all('.dock a');
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50%' });
['home', 'about', 'work', 'contact'].forEach(id => spy.observe($(id)));

/* contact form */
const form = $('form'), status = $('status'), send = $('send');
$('mail').textContent = S.email; $('mail').href = 'mailto:' + S.email;
$('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(S.email); $('copy').textContent = 'Copied'; }
  catch { getSelection().selectAllChildren($('mail')); $('copy').textContent = 'Selected'; }
  setTimeout(() => $('copy').textContent = 'Copy', 2000);
});
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (send.disabled) return;
  const d = Object.fromEntries(new FormData(form));
  if (d._honey) return;
  const subject = `${d.project} enquiry from ${d.name}`;
  send.disabled = true; send.textContent = 'Sending…'; status.textContent = '';
  try {
    const r = await fetch('https://formsubmit.co/ajax/' + S.formTo, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, signal: AbortSignal.timeout(40000),
      body: JSON.stringify({ ...d, _subject: subject, _replyto: d.email, _template: 'table' })
    });
    const out = await r.json();
    if (!r.ok || String(out.success) !== 'true') throw new Error(out.message);
    form.reset();
    status.textContent = 'Message sent. Sonam will reply to ' + d.email + '.';
  } catch (err) {
    console.warn('Contact form:', err);
    const text = `${d.message}\n\n${d.dates_and_city ? 'Dates and city: ' + d.dates_and_city + '\n' : ''}${d.name}\n${d.email}`;
    if (/activ/i.test(err.message)) {
      status.replaceChildren('This form is waiting for a one-time activation, so your message has not reached Sonam yet. Until then, please ',
        make('a', { href: `mailto:${S.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`, textContent: 'send it from your email app' }), '.');
    } else status.replaceChildren('We could not confirm that your message was sent. Your text is still here. You can ',
      make('a', { href: `mailto:${S.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`, textContent: 'send it from your email app' }),
      ` or write to ${S.email}.`);
  }
  send.disabled = false; send.textContent = 'Send message';
});
}
