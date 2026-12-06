{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

/* ---------- content ---------- */
const META = {
  home: ['House of Nyx | South African Designer Fashion', 'Discover House of Nyx, a South African fashion house creating conceptual collections, made-to-order garments and selected archive rentals.'],
  about: ['About House of Nyx | Nawaal Joosub', 'Meet South African designer Nawaal Joosub and explore the ideas, craftsmanship and thoughtful production behind House of Nyx.'],
  gallery: ['Collections & Special Projects | House of Nyx', 'Explore Vestige, Inheritance: Still Rooms and House of Nyx special projects, including the award-winning SAFW white shirt.'],
  'made-to-order': ['Made-to-Order Fashion | House of Nyx', 'Explore the House of Nyx corset, dress, skirt and jacket. View prices and request your made-to-order piece directly from the studio.'],
  rentals: ['Archive Fashion Rentals | House of Nyx', 'Enquire about renting selected House of Nyx runway and archive garments for events, editorials, performances and creative productions.'],
  bespoke: ['Bespoke Couture | House of Nyx', 'Commission a bespoke House of Nyx garment, developed with the studio from first conversation to final fitting.'],
  contact: ['Contact the Studio | House of Nyx', 'Contact House of Nyx for made-to-order garments, bespoke commissions, archive rentals, press, styling and creative collaborations.']
};

const COLS = [
  { id: 'vestige', title: 'Vestige', season: 'SS25', kind: 'Collection',
    text: ['Vestige explores mortality, mourning and the human desire to preserve. Drawing on ritual, devotion and the visual language of opulence, the collection considers how we seek permanence within a temporary life.',
      'Ornament becomes a meeting point between beauty and decay. Beadwork suggests both embellishment and consumption, placing extravagance alongside the forces that eventually erode it.',
      'At its centre is a question about value: what do we hold onto when time will transform everything?'],
    tag: 'What we preserve. What time changes. What remains.',
    imgs: [['vestige-runway-gown', 'Look 01'], ['vestige-runway-02', 'Look 02'], ['vestige-runway-03', 'Look 03'], ['vestige-portrait', 'Detail'], ['vestige-runway-wide', 'Runway', 1], ['portrait-beaded', 'Detail'], ['house-sofa-close', 'Behind the Scenes']] },
  { id: 'inheritance', title: 'Inheritance: Still Rooms', season: 'SS26', kind: 'Collection',
    text: ['Inheritance: Still Rooms turns towards memory, family and the intimate spaces that shape us.',
      'The collection considers inheritance through the habits, silences, gestures and ways of caring that pass between people. Domestic spaces become witnesses to these exchanges, holding traces of lives that continue to influence our own.',
      'Through silhouette, texture and construction, the work gives form to quiet experiences of intimacy, vulnerability and belonging.'],
    tag: 'The things we carry without always knowing.',
    imgs: [['inheritance-01', 'Look 01'], ['inheritance-02', 'Look 02'], ['inheritance-03', 'Look 03'], ['inheritance-04', 'Look 04'], ['inheritance-05', 'Look 05']] },
  { id: 'white-shirt', title: 'SAFW White Shirt', season: 'SA Fashion Week Student Competition / 2025', kind: 'Special project',
    text: ['The winning design for the 2025 SA Fashion Week Student Competition reimagines the white shirt through a zero-waste strip construction method using recycled cotton.',
      'A textured surface gives structure to the front, while an open back and extended panels reveal a different view of the garment. The work explores how material constraints can become a starting point for invention.',
      'The piece reflects a central interest within House of Nyx: using patternmaking and construction to develop the idea itself.'],
    tag: 'A study in resourcefulness and construction.',
    imgs: [['white-shirt-glass', 'Look 01'], ['white-shirt-studio', 'Construction Detail'], ['white-shirt-front', 'Runway', 1], ['white-shirt-back', 'Back View', 1]] },
  { id: 'reworked-denim', title: "Reworked Levi's Denim", season: 'STADIO', kind: 'Special project',
    text: ["Developed as a STADIO project, this look explores the potential of discarded Levi's denim through deconstruction and reconstruction.",
      'Existing garments are taken apart and reconsidered, allowing their seams, surfaces and signs of wear to inform a new silhouette. The process treats the original material as a design resource, with its own character and history.',
      'The result reflects an ongoing interest in resourcefulness: finding possibilities within what is already available.'],
    tag: 'Existing material. New possibilities.',
    imgs: [] }
];

const PRODS = [
  { id: 'corset', name: 'The Corset', img: 'vestige-portrait', price: 'Price on request',
    desc: 'A structured corset built through patternmaking and hand finishing, made to your measurements.',
    fabric: 'To be confirmed', colours: ['Black', 'Champagne'], sizing: 'XS to XL, or made to measure', time: 'To be confirmed' },
  { id: 'dress', name: 'The Dress', img: 'inheritance-01', price: 'Price on request',
    desc: 'A sculpted column dress with a fitted bodice and a fluid line to the floor.',
    fabric: 'To be confirmed', colours: ['Black'], sizing: 'XS to XL, or made to measure', time: 'To be confirmed' },
  { id: 'skirt', name: 'The Skirt', img: 'inheritance-03', price: 'Price on request',
    desc: 'A skirt with a shaped, textured hem, designed to be worn with the corset or on its own.',
    fabric: 'To be confirmed', colours: ['Black'], sizing: 'XS to XL, or made to measure', time: 'To be confirmed' },
  { id: 'jacket', name: 'The Jacket', img: 'house-sofa-close', price: 'Price on request',
    desc: 'A volume jacket with a textured lapel, cut to frame the shoulders.',
    fabric: 'To be confirmed', colours: ['Black', 'Black and ivory'], sizing: 'XS to XL, or made to measure', time: 'To be confirmed' }
];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'Made to measure'];
const img = n => `images/${n}.jpg`;

/* ---------- collection views ---------- */
let lbSet = [], lbI = 0;
function renderCol(id) {
  const i = COLS.findIndex(c => c.id === id), c = COLS[i];
  const next = COLS[(i + 1) % COLS.length], prev = COLS[(i - 1 + COLS.length) % COLS.length];
  const looks = c.imgs.length
    ? c.imgs.map(([n, cap, wide], k) => `<figure class="${wide ? 'w' : ''}" data-k="${k}"><img src="${img(n)}" alt="${esc(c.title + ', ' + cap)}" loading="lazy"><figcaption><span>${esc(cap)}</span><span>${String(k + 1).padStart(2, '0')}</span></figcaption></figure>`).join('')
    : `<div class="denim w" style="grid-column:1/-1"><p class="quote" style="margin:auto">${esc(c.tag)}</p></div>`;
  $('#colView').innerHTML = `
    <p class="small"><a href="#gallery" class="tlink">Gallery</a> &nbsp; ${esc(c.kind)}</p>
    <div class="col" style="margin-top:28px">
      <div class="txt">
        <h1 style="font-size:clamp(40px,5vw,72px)">${esc(c.title)}</h1>
        <p class="season">${esc(c.season)}</p>
        ${c.text.map(t => `<p>${esc(t)}</p>`).join('')}
        <p class="tag">${esc(c.tag)}</p>
        <div class="btns"><a class="btn" href="#contact" data-enq="Rental" data-ref="${esc(c.title)}">Enquire About a Look</a></div>
      </div>
      <div class="looks">${looks}</div>
    </div>
    <div class="colnav">
      <a href="#${prev.id}">Previous<b>${esc(prev.title)}</b></a>
      <a href="#${next.id}" style="text-align:right">Next<b>${esc(next.title)}</b></a>
    </div>`;
  lbSet = c.imgs.map(([n, cap]) => [img(n), `${c.title}, ${cap}`]);
}
$('#colView').addEventListener('click', e => {
  const f = e.target.closest('figure[data-k]');
  if (f) openLb(+f.dataset.k);
});
const lb = $('#lb');
function showLb() { $('#lbImg').src = lbSet[lbI][0]; $('#lbImg').alt = lbSet[lbI][1]; $('#lbCap').textContent = `${lbSet[lbI][1]}  ·  ${lbI + 1} of ${lbSet.length}`; }
function openLb(k) { if (!lbSet.length) return; lbI = k; showLb(); lb.classList.add('open'); $('#lbClose').focus(); }
function closeLb() { lb.classList.remove('open'); }
function stepLb(d) { lbI = (lbI + d + lbSet.length) % lbSet.length; showLb(); }
$('#lbClose').onclick = closeLb;
$('#lbPrev').onclick = () => stepLb(-1);
$('#lbNext').onclick = () => stepLb(1);
lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('stage')) closeLb(); });

/* ---------- products + request bag ---------- */
let bag = store.get('nyx-bag', []);
function renderProds() {
  $('#prods').innerHTML = PRODS.map(p => `
    <article class="prod" data-id="${p.id}">
      <div class="im"><img src="${img(p.img)}" alt="${esc(p.name)}" loading="lazy"></div>
      <h3>${esc(p.name)}</h3>
      <div class="price">${esc(p.price)}</div>
      <p>${esc(p.desc)}</p>
      <dl><dt>Fabric</dt><dd>${esc(p.fabric)}</dd><dt>Colours</dt><dd>${esc(p.colours.join(', '))}</dd><dt>Sizing</dt><dd>${esc(p.sizing)}</dd><dt>Production</dt><dd>${esc(p.time)}</dd></dl>
      <div class="opt">
        <label class="sr" for="sz-${p.id}">Size</label>
        <select id="sz-${p.id}">${SIZES.map(s => `<option>${s}</option>`).join('')}</select>
        <label class="sr" for="cl-${p.id}">Colour</label>
        <select id="cl-${p.id}">${p.colours.map(s => `<option>${esc(s)}</option>`).join('')}</select>
      </div>
      <button class="btn fill" data-add="${p.id}">Request to Order</button>
      <div class="added" aria-live="polite"></div>
    </article>`).join('');
}
function saveBag() { store.set('nyx-bag', bag); renderBag(); }
function renderBag() {
  $('#bagCount').textContent = bag.length;
  const rows = bag.map((b, i) => { const p = PRODS.find(x => x.id === b.id); return p ? { p, b, i } : null; }).filter(Boolean);
  $('#bagItems').innerHTML = rows.length
    ? rows.map(({ p, b, i }) => `<div class="it"><img src="${img(p.img)}" alt=""><div><b>${esc(p.name)}</b><span>Size: ${esc(b.size)}</span><span>Colour: ${esc(b.colour)}</span><span>${esc(p.price)}</span><button data-rm="${i}">Remove</button></div></div>`).join('')
    : `<p class="empty" style="margin-top:16px">Your request is empty. Choose a piece from Made to Order to begin.</p>`;
  $('#bagGo').style.display = rows.length ? '' : 'none';
  $('#chosen').innerHTML = rows.length
    ? `<ul class="chosen">${rows.map(({ p, b, i }) => `<li><div>${esc(p.name)}<br><span>${esc(b.size)} · ${esc(b.colour)}</span></div><button type="button" class="rm" data-rm="${i}">Remove</button></li>`).join('')}</ul>`
    : `<p class="empty">No pieces selected yet. Choose Request to Order on a garment above, or type the garment name in the form.</p>`;
  const g = $('#o-garment');
  if (rows.length) g.value = rows.map(({ p, b }) => `${p.name} (${b.size}, ${b.colour})`).join('; ');
  else if (g.dataset.auto) g.value = '';
  g.dataset.auto = rows.length ? '1' : '';
}
document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) {
    const id = add.dataset.add;
    bag.push({ id, size: $('#sz-' + id).value, colour: $('#cl-' + id).value });
    saveBag();
    add.closest('.prod').querySelector('.added').textContent = 'Added to your request.';
    openBag();
  }
  const rm = e.target.closest('[data-rm]');
  if (rm) { bag.splice(+rm.dataset.rm, 1); saveBag(); }
  const enq = e.target.closest('[data-enq]');
  if (enq) {
    $('#c-type').value = enq.dataset.enq;
    if (enq.dataset.ref && !$('#c-msg').value) $('#c-msg').value = `I'm interested in a look from ${enq.dataset.ref}. Look number: `;
  }
});
const bagEl = $('#bag'), scrim = $('#scrim');
function openBag() { bagEl.classList.add('open'); scrim.classList.add('open'); bagEl.setAttribute('aria-hidden', 'false'); }
function closeBag() { bagEl.classList.remove('open'); scrim.classList.remove('open'); bagEl.setAttribute('aria-hidden', 'true'); }
$('#bagOpen').onclick = openBag;
$('#bagClose').onclick = closeBag;
scrim.onclick = closeBag;
$('#bagGo').addEventListener('click', closeBag);

/* ---------- menu ---------- */
const menu = $('#menu');
$('#menuOpen').onclick = () => { menu.classList.add('open'); menu.setAttribute('aria-hidden', 'false'); };
$('#menuClose').onclick = () => { menu.classList.remove('open'); menu.setAttribute('aria-hidden', 'true'); };
$$('a', menu).forEach(a => a.addEventListener('click', () => $('#menuClose').click()));

document.addEventListener('keydown', e => {
  if (lb.classList.contains('open')) {
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') stepLb(-1);
    if (e.key === 'ArrowRight') stepLb(1);
    return;
  }
  if (e.key === 'Escape') { closeBag(); $('#menuClose').click(); }
});

/* ---------- forms (preview only: no inbox connected yet) ---------- */
function wire(formId, okId, errId, after) {
  const f = $('#' + formId);
  f.addEventListener('submit', e => {
    e.preventDefault();
    const bad = $$('[required]', f).filter(el => !el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value)));
    $$('[required]', f).forEach(el => el.setAttribute('aria-invalid', bad.includes(el) ? 'true' : 'false'));
    if (bad.length) {
      const lab = $(`label[for="${bad[0].id}"]`);
      $('#' + errId).textContent = bad.length === 1 ? `Please complete: ${lab ? lab.textContent.replace('*', '').trim() : 'the highlighted field'}.` : `Please complete the ${bad.length} required fields marked *.`;
      bad[0].focus();
      return;
    }
    $('#' + errId).textContent = '';
    f.style.display = 'none';
    $('#' + okId).classList.add('show');
    if (after) after();
  });
}
wire('orderForm', 'orderOk', 'orderErr', () => { bag = []; saveBag(); });
wire('rentalForm', 'rentalOk', 'rentalErr');
wire('bespokeForm', 'bespokeOk', 'bespokeErr');
wire('contactForm', 'contactOk', 'contactErr');
wire('mailForm', 'mailOk', 'mailErr');

/* ---------- router ---------- */
const hdr = $('#hdr');
function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'home';
  let page = h, anchor = null;
  if (COLS.some(c => c.id === h)) { page = 'collection'; renderCol(h); }
  else if (!$(`.page[data-page="${h}"]`)) {
    const el = document.getElementById(h);
    const host = el && el.closest('.page');
    page = host ? host.dataset.page : 'home';
    anchor = el;
  }
  $$('.page').forEach(p => p.classList.toggle('on', p.dataset.page === page));
  const navKey = page === 'collection' ? 'gallery' : page;
  $$('.hdr nav a').forEach(a => a.classList.toggle('cur', a.getAttribute('href') === '#' + navKey));
  const m = META[navKey] || META.home;
  document.title = page === 'collection' ? `${COLS.find(c => c.id === h).title} | House of Nyx` : m[0];
  $('meta[name=description]').setAttribute('content', m[1]);
  closeBag();
  if (anchor) requestAnimationFrame(() => anchor.scrollIntoView());
  else window.scrollTo(0, 0);
  onScroll();
}
function onScroll() {
  const onHero = $('.page.on')?.dataset.page === 'home' && window.scrollY < 40;
  hdr.classList.toggle('solid', !onHero);
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('hashchange', route);

renderProds();
renderBag();
route();
}
