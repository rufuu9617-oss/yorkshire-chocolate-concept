/* Preview behaviour (dizayn1). In a Shopify theme the rendering moves to Liquid. */
(() => {
  const P = window.PRODUCTS, FL = window.FLAVOURS, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const by = id => P.find(p => p.id === id), I = 'assets/images/', MAX = 6, LETTERS = 12, page = document.body.dataset.page, qs = new URLSearchParams(location.search);
  const gbp = n => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(n), esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`);
  const TYPES = { boxes: 'Chocolate boxes', slabs: 'Sharing slabs', bars: 'Chocolate bars', figures: 'Animals and figures', treats: 'Buttons, nuts and stirrers' };
  const DIET = { xmas: 'Christmas', msg: 'With your message', love: 'Hearts', dark: 'Dark chocolate' }, PRICES = { low: ['Under £10', 0, 10], mid: ['£10 to £25', 10, 25.01], high: ['Over £25', 25.01, 999] };
  const SIZES = { 16: { price: 24.95, cols: 8, rows: 2 }, 24: { price: 37.5, cols: 6, rows: 4 } }, TEL = '<a href="tel:+447886590143">07886 590143</a>', MAIL = '<a href="mailto:info@choxchocolates.co.uk" style="overflow-wrap:anywhere">info@choxchocolates.co.uk</a>';
  const url = p => 'product.html?id=' + p.id, from = p => p.v.some(v => v[1] !== p.v[0][1]) || /^From/.test(p.v[0][0]), cost = p => (from(p) ? 'From ' : '') + gbp(p.v[0][1]);
  const pic = (p, w = 600, lazy = ' loading="lazy"') => `<img src="${I + p.imgs[0]}" alt="" width="${w}" height="${w}"${lazy}>`;
  const ic = { bag: '<path d="M4 9h16l-1.6 11H5.6zM8 9l3-6M16 9l-3-6M9.500 13v3.500M14.500 13v3.500"/>', menu: '<path d="M3 6h18M3 12h14M3 18h18"/>', l: '<path d="M15 5l-7 7 7 7"/>', r: '<path d="M9 5l7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', f: '<path d="M3 7h18M3 12h18M3 17h18M8 5v4M16 10v4M10 15v4"/>' };
  const svg = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ic[k]}</svg>`;

  /* the letter box: {size, txt, f}. Words wrap into rows and sit in the middle, chocolates fill the rest */
  const choc = i => `<img src="${I}c/${i}.webp" alt="" width="240" height="240">`, OURS = [0, 3, 8, 5, 11, 4], SAMPLE = { size: 24, txt: 'HAPPY XMAS', f: OURS };
  const layout = (size, txt) => {
    const { cols, rows } = SIZES[size], L = [];
    for (const w of txt.trim().split(/ +/).filter(Boolean)) { if (w.length > cols) return null; const l = L.length - 1; if (l >= 0 && L[l].length + 1 + w.length <= cols) L[l] += ' ' + w; else L.push(w); }
    if (L.length > rows) return null;
    const c = Array(cols * rows).fill(''), top = Math.floor((rows - L.length) / 2); L.forEach((t, r) => [...t].forEach((x, k) => { if (x !== ' ') c[(top + r) * cols + Math.floor((cols - t.length) / 2) + k] = x; })); return c;
  };
  const tray = b => { const f = b.f && (b.f.length ? b.f : OURS); let n = 0; return `<div class="tw"><div class="tray" style="--c:${SIZES[b.size].cols}">${layout(b.size, b.txt).map(x => `<div class="cell">${x ? `<span class="let">${x}</span>` : f ? choc(f[n++ % f.length]) : ''}</div>`).join('')}</div></div>`; };
  const boxed = b => `<div class="carton" role="img" aria-label="Box of ${b.size} chocolates that spells ${esc(b.txt)}">${tray(b)}</div>`;

  /* bag lines: {id, v, msg, n} or {box: {size, c, msg}, n} */
  let cart = [], undo = null; const KEY = 'chox-bag', okBox = b => SIZES[b.size] && /^[A-Z ]+$/.test(b.txt) && layout(b.size, b.txt) && b.f.every(c => FL[c]);
  try { cart = (JSON.parse(localStorage.getItem(KEY)) || []).filter(l => l.box ? okBox(l.box) : by(l.id)?.v[l.v]); } catch { cart = []; }
  const unit = l => l.box ? SIZES[l.box.size].price : by(l.id).v[l.v][1];
  const count = () => { const n = cart.reduce((a, l) => a + l.n, 0); $('.bag b').textContent = n || ''; $('.bag').setAttribute('aria-label', `Bag, ${n} item${n === 1 ? '' : 's'}`); };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} count(); };

  /* frame */
  const cur = k => page === k ? ' aria-current="page"' : '', cat = (href, img, t) => `<a class="cat" href="${href}"><img src="${I + img}" alt="" width="400" height="300" loading="lazy"><span>${t}</span></a>`;
  const li = (o, k) => Object.entries(o).map(([a, b]) => `<li><a href="shop.html?${k}=${a}">${Array.isArray(b) ? b[0] : b}</a></li>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `<a class="skip" href="#main">Skip to content</a><div class="concept" role="note">Design concept. This isn’t Chox’s shop and no orders are taken.</div>
  <div class="usp pad"><span>UK delivery, or collect in store</span><span>Call us: ${TEL}</span><span>Open every day in Wakefield and Holmfirth</span></div>
  <header class="top pad"><button class="burger" aria-label="Menu" aria-expanded="false">${svg('menu')}</button><a class="logo" href="index.html"><img src="${I}logo.png" width="320" height="320" alt="Chox, home"></a>
  <nav aria-label="Main"><button aria-expanded="false" aria-controls="mega">Shop</button><div class="mega pad" id="mega" hidden><div><h3>By type</h3><ul><li><a href="shop.html">Everything</a></li>${li(TYPES, 'type')}</ul></div><div><h3>Occasion and price</h3><ul>${li(DIET, 'diet')}${li(PRICES, 'price')}</ul></div><div class="two">${cat('build.html', 'p24.jpg', 'Say it in chocolate')}${cat('shop.html?diet=xmas', 'xsel2.jpg', 'Christmas')}</div></div>
  <a href="build.html"${cur('build')}>Say it in chocolate</a><a href="shop.html?diet=xmas">Christmas</a><a href="index.html#us">About us</a><a href="#visit">Visit</a></nav><a class="bag" href="bag.html">${svg('bag')}<b class="num"></b></a></header>`);
  document.body.insertAdjacentHTML('beforeend', `<section class="shops" id="visit"><div><h2>Blacker Hall Farm</h2><p>Branch Road, Calder Grove, Wakefield WF4 3DN<br>Monday to Saturday, 9am to 5pm. Sunday, 10am to 5pm</p></div><div><h2>Holmfirth</h2><p>6-8 Hollowgate, Holmfirth HD9 2DG<br>Sunday to Tuesday, 10am to 3pm. Wednesday to Saturday, 10am to 4pm</p></div></section>
  <footer class="foot"><div class="g pad"><div><img class="logo" src="${I}logo.png" width="320" height="320" alt="Chox"><p>Chocolates handmade in Yorkshire.</p></div><div><h3>Shop</h3><ul>${li(TYPES, 'type')}</ul></div><div><h3>Chox</h3><ul><li><a href="build.html">Say it in chocolate</a></li><li><a href="index.html#work">For businesses</a></li><li><a href="index.html#us">About us</a></li><li><a href="#visit">Visit</a></li></ul></div><div><h3>Contact</h3><p>${TEL}<br>${MAIL}</p></div></div><div class="end pad"><span>© 2026 Chox Ltd</span><span>Design concept, not the live shop</span></div></footer>
  <dialog class="side" id="bagd" aria-labelledby="bh"><div class="in"><div class="hd"><div><h2 id="bh">Your bag</h2><button class="round" data-close aria-label="Close bag">${svg('x')}</button></div></div><div class="body" data-lines></div><div class="ft" data-sum></div></div></dialog><div class="vh" aria-live="polite" id="live"></div>`);
  count();
  const bagd = $('#bagd'), say = t => { $('#live').textContent = t; }, mega = $('#mega'), shopBtn = $('nav>button');
  const setMega = o => { mega.hidden = !o; shopBtn.setAttribute('aria-expanded', o); }, setMenu = o => { document.body.classList.toggle('menu', o); $('.burger').setAttribute('aria-expanded', o); $('.burger').innerHTML = svg(o ? 'x' : 'menu'); if (!o) setMega(false); };
  shopBtn.onclick = () => setMega(mega.hidden); $('.burger').onclick = () => setMenu(!document.body.classList.contains('menu'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('dialog[open]')) { const o = !mega.hidden; setMenu(false); if (o && shopBtn.offsetParent) shopBtn.focus(); } });
  document.addEventListener('click', e => { if (e.target.closest('nav a')) setMenu(false); else if (!e.target.closest('header')) setMega(false); });

  const exi = p => `<div class="exi">${pic(p, 64)}<span>${esc(p.name)}<br><b class="num">${gbp(p.v[0][1])}</b></span><button data-add="${p.id}" aria-label="Add ${esc(p.name)} to bag">Add</button></div>`;
  function drawBag() {
    const lines = (undo ? '<div class="undo"><span>Removed</span><button class="txt" data-undo>Undo</button></div>' : '') + (cart.length ? cart.map((l, i) => { const p = l.box ? null : by(l.id), nm = p ? p.name : 'Say it in chocolate', msg = p ? l.msg : l.box.txt;
      return `<div class="li">${p ? pic(p, 88, '') : `<div class="mini">${tray(l.box)}</div>`}${p ? `<a class="nm" href="${url(p)}">${esc(nm)}</a>` : `<span class="nm">${nm}</span>`}<b class="num">${gbp(unit(l) * l.n)}</b><div class="v">${p ? esc(p.v[l.v][0]) : `Box of ${l.box.size}`}${msg ? `<div style="overflow-wrap:anywhere">${p?.id === 'assorted' ? 'Flavours' : 'Message'}: ${esc(msg)}</div>` : ''}${p ? '' : `<div>Spaces: ${l.box.f.length ? l.box.f.map(x => esc(FL[x])).join(', ') : 'we choose the flavours'}</div>`}</div><div class="q"><div class="qty"><button data-c="-1" data-i="${i}" aria-label="One fewer ${esc(nm)}"${l.n < 2 ? ' disabled' : ''}>−</button><output class="num">${l.n}</output><button data-c="1" data-i="${i}" aria-label="One more ${esc(nm)}"${l.n >= MAX ? ' disabled' : ''}>+</button></div><button class="txt" data-rm="${i}" aria-label="Remove ${esc(nm)}">Remove</button></div></div>`; }).join('') : '<p style="padding-top:16px">Your bag is empty.</p><a class="btn" href="shop.html">Shop all chocolate</a>');
    const t = cart.reduce((a, l) => a + unit(l) * l.n, 0), more = ['tstir', 'tbut'].map(by).filter(p => !cart.some(l => l.id === p.id));
    const sum = cart.length ? `${more.length ? `<b>Add something small</b><div class="ex">${more.map(exi).join('')}</div>` : ''}<div class="tot"><span>Total</span><span class="num">${gbp(t)}</span></div><button class="btn buy full num" data-pay>Checkout - ${gbp(t)}</button><p role="status">${t < 10 ? 'Delivery starts at £10. You can collect any order in store.' : 'UK delivery, or collect in store.'}</p>` : '';
    $$('[data-lines]').forEach(e => { e.innerHTML = lines; }); $$('[data-sum]').forEach(e => { e.innerHTML = sum; e.hidden = !sum; });
  }
  const openBag = () => { drawBag(); if (page !== 'bag' && !bagd.open) bagd.showModal(); };
  const put = line => { const k = l => JSON.stringify(l.box || [l.id, l.v, l.msg || '']), f = cart.find(l => k(l) === k(line)); if (f) f.n = Math.min(MAX, f.n + line.n); else cart.push(line); undo = null; save(); say('Added to your bag'); openBag(); };
  document.addEventListener('click', e => {
    const t = e.target, g = s => t.closest(s), root = g('.in,.bagpage') || document;
    if (g('.bag') && page !== 'bag' && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); undo = null; openBag(); }
    if (g('[data-close]')) g('dialog').close(); if (t.matches('dialog') && e.clientX < t.getBoundingClientRect().left) t.close();
    if (g('[data-add]')) { const b = g('[data-add]'), m = b.dataset.main; put({ id: b.dataset.add, v: m ? +$('[name=v]:checked').value : 0, msg: m && !$('#mw')?.hidden ? ($('#msg')?.value || '').trim() : '', n: m ? +$('#q').value : 1 }); }
    if (g('[data-c]')) { const b = g('[data-c]'), { c, i } = b.dataset; cart[i].n = Math.max(1, Math.min(MAX, cart[i].n + +c)); undo = null; save(); drawBag(); const n = $(`[data-c="${c}"][data-i="${i}"]`, root); (n.disabled ? $(`[data-c="${-c}"][data-i="${i}"]`, root) : n).focus(); }
    if (g('[data-rm]')) { undo = JSON.stringify(cart); cart.splice(g('[data-rm]').dataset.rm, 1); save(); drawBag(); say('Removed'); $('[data-undo]', root).focus(); }
    if (g('[data-undo]')) { cart = JSON.parse(undo); undo = null; save(); drawBag(); $('[data-rm]', root).focus(); }
    if (g('[data-pay]')) g('[data-pay]').nextElementSibling.textContent = 'This is a design preview, so no order has been placed.';
    if (g('[data-q]')) $('#q').value = Math.max(1, Math.min(MAX, +$('#q').value + +g('[data-q]').dataset.q));
    if (g('[data-go]')) { const r = $('#' + g('[data-go]').dataset.rail); r.scrollBy({ left: g('[data-go]').dataset.go * r.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
  });
  if (page === 'bag') drawBag();

  const card = p => `<article class="card"><div class="im"><a class="ph" href="${url(p)}" tabindex="-1" aria-hidden="true">${pic(p)}</a>${p.tags.includes('msg') ? '<span class="st">Add a message</span>' : ''}${p.v.length < 2 ? `<button class="round" data-add="${p.id}" aria-label="Add ${esc(p.name)} to bag">${svg('bag')}</button>` : ''}</div><h3><a href="${url(p)}">${esc(p.name)}</a></h3><div class="meta"><span>${p.id === 'heart' ? `${p.v.length} flavours` : p.id === 'assorted' ? '5 sizes' : p.v.length > 1 ? '250g or 400g' : ''}</span></div><div class="price num">${cost(p)}</div></article>`;
  $$('[data-arrows]').forEach(e => { const id = e.dataset.arrows; e.outerHTML = `<div class="arrows"><button class="round" data-go="-1" data-rail="${id}" aria-label="Scroll back">${svg('l')}</button><button class="round" data-go="1" data-rail="${id}" aria-label="Scroll on">${svg('r')}</button></div>`; });
  $$('[data-tray]').forEach(e => { e.innerHTML = boxed(SAMPLE); });

  if (page === 'home') {
    $('#fest').innerHTML = [['xsel', '24 festive chocolates'], ['baub', 'For the table'], ['santa', 'For the stocking'], ['xslab', 'To share, or not'], ['snow', 'White chocolate'], ['tree', 'A little extra'], ['bike', 'For cyclists']].map(([id, s]) => { const p = by(id); return `<a class="pick" href="${url(p)}">${pic(p)}<span><small>${s}</small><b>${esc(p.name)}</b><i class="num">${cost(p)}</i></span></a>`; }).join('');
    $('.cats').innerHTML = [['build.html', 'p24.jpg', 'Say it in chocolate'], ['shop.html?type=boxes', 'b24.jpg', 'Chocolate boxes'], ['shop.html?type=slabs', 'srr.jpg', 'Sharing slabs'], ['shop.html?type=bars', 'rmo.jpg', 'Chocolate bars'], ['shop.html?type=figures', 'asheep.jpg', 'Animals and figures'], ['shop.html?diet=love', 'blove.jpg', 'Hearts'], ['shop.html?type=treats', 'thon.jpg', 'Buttons, nuts and stirrers'], ['shop.html?price=low', 'ahen.jpg', 'Under £10']].map(a => cat(...a)).join('');
    const T = ['slabs', 'boxes', 'bars', 'figures'], tab = k => { $('#tabs').innerHTML = T.map(t => `<button class="tab" aria-pressed="${t === k}" data-t="${t}">${TYPES[t]}</button>`).join(''); $('#prod').innerHTML = P.filter(p => p.type === k).map(card).join(''); $('#prod').scrollLeft = 0; $('#all').href = 'shop.html?type=' + k; };
    tab('slabs'); $('#tabs').onclick = e => { const b = e.target.closest('[data-t]'); if (b) { tab(b.dataset.t); $(`[data-t="${b.dataset.t}"]`).focus(); } };
  }

  if (page === 'shop') {
    const type = (qs.get('type') || '').split(',').filter(t => TYPES[t]), diet = (qs.get('diet') || '').split(',').filter(t => DIET[t]), price = PRICES[qs.get('price')] ? qs.get('price') : '', sort = ['low', 'high'].includes(qs.get('sort')) ? qs.get('sort') : '';
    const go = (t, d, p, s) => { const q = new URLSearchParams(); if (t.length) q.set('type', t.join()); if (d.length) q.set('diet', d.join()); if (p) q.set('price', p); if (s) q.set('sort', s); location.href = 'shop.html' + (q.size ? '?' + q : ''); };
    const one = type.length === 1 ? type[0] : '', H = { boxes: ['Boxes of 8 to 48, all made by hand.', 'b24.jpg'], slabs: ['Belgian chocolate slabs, with toppings we make ourselves.', 'srr.jpg'], bars: ['Handmade with Belgian chocolate.', 'rmo.jpg'], figures: ['A whole farmyard, a football, and a few visitors for Christmas.', 'asheep.jpg'], treats: ['Little things to add to your order.', 'thon.jpg'] }[one] || { xmas: ['Boxes, baubles and a Santa on a bicycle.', 'xsel2.jpg'], msg: ['Tell us what to write, and we’ll write it by hand.', 'shp2.jpg'], love: ['For someone you love.', 'blove.jpg'], dark: ['Dark chocolate slabs and bars.', 'sdg.jpg'] }[!type.length && diet.length === 1 ? diet[0] : ''] || ['Handmade in Yorkshire. Have it delivered, or collect it in store.', 'b48.jpg'];
    $('h1').textContent = one ? TYPES[one] : !type.length && diet.length === 1 ? DIET[diet[0]] : !type.length && !diet.length && price ? PRICES[price][0] : 'All our chocolate';
    $('#intro').textContent = H[0]; $('.hero img').src = I + H[1];
    const l = P.filter(p => (!type.length || type.includes(p.type)) && diet.every(d => p.tags.includes(d)) && (!price || p.v[0][1] >= PRICES[price][1] && p.v[0][1] < PRICES[price][2])); if (sort) l.sort((a, b) => (sort === 'low' ? 1 : -1) * (a.v[0][1] - b.v[0][1]));
    $('.shelf').innerHTML = l.length ? l.map(card).join('') : '<p>Nothing matches those filters. <a href="shop.html">Show everything</a></p>'; $('#n').textContent = `${l.length} product${l.length === 1 ? '' : 's'}`;
    $('#sort').value = sort; $('#sort').onchange = e => go(type, diet, price, e.target.value);
    const ck = (o, n, on) => Object.entries(o).map(([k, v]) => `<label><input type="checkbox" name="${n}" value="${k}"${on.includes(k) ? ' checked' : ''}>${v}</label>`).join('');
    document.body.insertAdjacentHTML('beforeend', `<dialog class="side" id="filt" aria-labelledby="fh"><form class="in"><div class="hd"><div><h2 id="fh">Filter by</h2><button type="button" class="round" data-close aria-label="Close filters">${svg('x')}</button></div></div><div class="body"><fieldset><legend>Type</legend>${ck(TYPES, 't', type)}</fieldset><fieldset><legend>Occasion and taste</legend>${ck(DIET, 'd', diet)}</fieldset><fieldset><legend>Price</legend><label><input type="radio" name="p" value=""${price ? '' : ' checked'}>Any price</label>${Object.entries(PRICES).map(([k, v]) => `<label><input type="radio" name="p" value="${k}"${price === k ? ' checked' : ''}>${v[0]}</label>`).join('')}</fieldset></div><div class="ft"><button class="btn full">Show products</button></div></form></dialog>`);
    $('#fopen').insertAdjacentHTML('afterbegin', svg('f')); $('#fopen').onclick = () => $('#filt').showModal(); $('#filt form').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); go(f.getAll('t'), f.getAll('d'), f.get('p'), sort); };
  }

  const ac = (a, b) => `<details class="ac"><summary>${a}</summary><p>${b}</p></details>`, allergy = `Have an allergy? Call us on ${TEL} before you order.`, ship = 'We deliver across the UK on orders of £10 or more. You can also order online and collect in store, with no minimum.';
  const field = (id, n, label, ph) => `<label class="field"><textarea id="${id}" maxlength="${n}" aria-label="${label}" placeholder="${ph}"></textarea><span class="num cnt">0/${n}</span></label>`;
  if (page === 'product') {
    const p = by(qs.get('id')) || by('ssc'), want = p.id === 'assorted', lab = want ? 'Flavours you’d like' : 'Your message', n = want ? 200 : p.msg; document.title = `Design concept: ${p.name} | Chox`;
    const ex = ['tstir', 'tbut', 'rsc'].map(by).filter(x => x !== p).slice(0, 2);
    $('.pdp').innerHTML = `<div><img class="main" src="${I + p.imgs[0]}" alt="${esc(p.name)}" width="600" height="600" fetchpriority="high">${p.imgs.length > 1 ? `<div class="th">${p.imgs.map((f, i) => `<button aria-pressed="${!i}" aria-label="Show photo ${i + 1}" data-f="${f}"><img src="${I + f}" alt="" width="76" height="76"></button>`).join('')}</div>` : ''}</div><div class="info"><nav class="crumb" aria-label="Breadcrumb"><a href="shop.html">Shop</a> / <a href="shop.html?type=${p.type}">${TYPES[p.type]}</a></nav><h1>${esc(p.name)}</h1><div class="price num"></div><p>${esc(p.desc)}</p><div class="vars" role="radiogroup" aria-label="Choose"${p.v.length < 2 ? ' hidden' : ''}>${p.v.map((v, i) => `<label><input type="radio" name="v" value="${i}"${i ? '' : ' checked'}><span>${esc(v[0])}${p.id === 'heart' ? '' : `<small class="num">${gbp(v[1])}</small>`}</span></label>`).join('')}</div>${n ? `<div id="mw"><span class="lab">${lab}</span>${field('msg', n, lab, want ? 'Leave it blank and we’ll choose' : 'Happy birthday Grandad')}</div>` : ''}<div class="buyrow"><div class="qty"><button data-q="-1" aria-label="One fewer">−</button><output id="q" class="num">1</output><button data-q="1" aria-label="One more">+</button></div><button class="btn buy num" data-add="${p.id}" data-main="1"></button></div><p>UK delivery on orders of £10 or more, or collect in store.${p.type === 'boxes' ? ' Want a message inside? <a href="build.html"><b>Say it in chocolate</b></a>' : ''}</p><b>Goes well with</b><div class="ex">${ex.map(exi).join('')}</div><div>${p.al ? ac('Allergens', esc(p.al) + ' ' + allergy) : ''}${ac('Delivery and collection', ship)}</div></div>`;
    const pr = () => { const v = p.v[+$('[name=v]:checked').value], t = v[1]; if (p.msg === 100) $('#mw').hidden = !/message/.test(v[0]); $('.info .price').textContent = /^From/.test(v[0]) ? cost(p) : gbp(t); $('[data-main]').textContent = `Add to bag - ${gbp(t * +$('#q').value)}`; }; pr();
    $('.vars').onchange = pr; $('.info').addEventListener('input', e => { if (e.target.id === 'msg') $('.cnt').textContent = `${e.target.value.length}/${n}`; }); document.addEventListener('click', e => { if (e.target.closest('[data-q]')) pr(); });
    $('.pdp').addEventListener('click', e => { const t = e.target.closest('[data-f]'); if (t) { $('.main').src = I + t.dataset.f; $$('.th button').forEach(b => b.setAttribute('aria-pressed', b === t)); } });
    const same = P.filter(x => x.type === p.type && x !== p); $('#more').innerHTML = [...same, ...P.filter(x => x.type === 'boxes' && x !== p && !same.includes(x))].slice(0, 8).map(card).join('');
  }

  if (page === 'build') {
    const S = ['Choose your box', 'Write your message', 'Fill the spaces'], IDEAS = ['LOVE YOU', 'THANK YOU', 'MERRY XMAS', 'WELL DONE', 'BEST MUM'];
    let at = 0, size = 0, txt = '', f = [], done = false, odd = '';
    document.body.insertAdjacentHTML('beforeend', `<dialog class="side" id="build" aria-labelledby="gh"><div class="in"><div class="hd"><div><h2 id="gh">Say it in chocolate</h2><button class="round" data-close aria-label="Close">${svg('x')}</button></div><span id="st"></span><div class="dots" aria-hidden="true"></div><div id="tr"></div></div><div class="body"></div><div class="ft"><p class="hint" role="status"></p><div class="nav"><button class="btn line" id="back">Back</button><button class="btn buy num" id="next"></button></div></div></div></dialog>`);
    const d = $('#build'), B = $('.body', d), main = $('#main-btn'), letters = () => txt.replace(/ /g, '').length, clean = () => txt.trim().replace(/ +/g, ' ');
    const why = () => {
      if (!at) return size ? '' : 'Choose a box to carry on.';
      if (at === 2) return '';
      if (!letters()) return 'Type a message to carry on.';
      if (layout(size, txt)) return '';
      const w = clean().split(' ').find(w => w.length > SIZES[size].cols);
      return w ? `${w} is too long for a row of ${SIZES[size].cols}.${size === 24 && layout(16, txt) ? ' It fits in the box of 16.' : ''}` : `That needs more rows than this box has.${size === 16 && layout(24, txt) ? ' It fits in the box of 24.' : ' Try fewer words.'}`;
    };
    const foot = () => { const w = why(); $('#next').setAttribute('aria-disabled', !!w); $('#next').textContent = (at === 2 ? 'Done' : 'Next') + (size ? ' - ' + gbp(SIZES[size].price) : ''); $('#back').hidden = !at; $('.hint', d).textContent = at === 1 ? (letters() && w ? w : odd) : at === 2 ? (f.length ? `${f.length} of 6 flavours` : 'Leave it blank and we’ll choose for you.') : ''; };
    const live = () => { $('#tr').innerHTML = at && size ? tray({ size, txt: layout(size, txt) ? txt : '', f: at === 2 || f.length ? f : null }) : ''; foot(); paint(); };
    const draw = () => {
      $('#st').textContent = `Step ${at + 1} of 3`; $('.dots', d).innerHTML = S.map((_, i) => `<i class="${i < at ? 'was' : i === at ? 'now' : ''}"></i>`).join('');
      B.innerHTML = `<h3 tabindex="-1">${S[at]}</h3>` + (at === 0 ? `<div class="tiles big">${Object.entries(SIZES).map(([n, s]) => `<button class="tile size" data-size="${n}" aria-pressed="${size === +n}"><span class="dots2" style="grid-template-columns:repeat(${s.cols},1fr)" aria-hidden="true">${'<i></i>'.repeat(n)}</span><b>${n} chocolates</b><small>${s.rows} rows of ${s.cols}</small><small class="num">${gbp(s.price)}</small></button>`).join('')}</div><p style="margin:16px 0 0">Either box spells up to ${LETTERS} letters. We fill the other spaces with handmade chocolates.</p>`
        : at === 1 ? `<label class="field"><input id="bm" value="${esc(txt)}" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Your message" placeholder="LOVE YOU"><span class="num cnt2">${letters()}/${LETTERS}</span></label><div class="ktools2">${IDEAS.map(t => `<button class="tab" data-idea="${t}">${t}</button>`).join('')}</div>`
          : `<div class="tiles">${FL.map((n, i) => `<button class="fl" data-f="${i}" aria-pressed="${f.includes(i)}">${choc(i)}${esc(n)}</button>`).join('')}</div><p style="margin:16px 0 0">All our chocolates contain milk and soya, and are made where nuts are handled. Other allergens depend on the flavour, and some may contain alcohol. ${allergy}</p>`);
      B.scrollTop = 0; live(); (at === 1 ? $('#bm') : $('h3', B)).focus({ preventScroll: true });
    };
    const set = v => { const up = v.toUpperCase(); odd = /[^A-Z ]/.test(up) ? 'Our letters are A to Z only.' : ''; let n = 0; txt = [...up.replace(/[^A-Z ]/g, '').replace(/^ +/, '').replace(/ {2,}/g, ' ')].filter(c => c === ' ' || ++n <= LETTERS).join(''); if (n > LETTERS) odd = `The box spells up to ${LETTERS} letters.`; done = false; $('#bm').value = txt; $('.cnt2').textContent = `${letters()}/${LETTERS}`; live(); };
    d.addEventListener('input', e => { if (e.target.id === 'bm') { const p = e.target.selectionStart, end = p === e.target.value.length; set(e.target.value); if (!end) e.target.setSelectionRange(p, p); } });
    d.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'bm') { e.preventDefault(); $('#next').click(); } });
    d.addEventListener('click', e => {
      const g = s => e.target.closest(s);
      if (g('[data-size]')) { size = +g('[data-size]').dataset.size; done = false; $$('[data-size]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.size === size)); live(); }
      if (g('[data-idea]')) set(g('[data-idea]').dataset.idea);
      if (g('[data-f]')) { const b = g('[data-f]'), i = +b.dataset.f; if (f.includes(i)) f = f.filter(x => x !== i); else if (f.length < 6) f.push(i); else { $('.hint', d).textContent = 'That’s six. Take one out to swap it.'; return; } done = false; b.setAttribute('aria-pressed', f.includes(i)); live(); }
    });
    $('#next').onclick = () => { const w = why(); if (w) { $('.hint', d).textContent = w; return; } if (at < 2) { at++; draw(); } else { txt = clean(); done = true; paint(); d.close(); } };
    $('#back').onclick = () => { at--; draw(); };
    const start = () => { at = size ? 1 : 0; d.showModal(); draw(); };
    const paint = () => {
      const any = size && letters() && layout(size, txt); $('#stage').innerHTML = boxed(any ? { size, txt, f } : SAMPLE); $('#cap').textContent = any ? `Your box of ${size}` : 'An example box of 24.'; $('.info .price').textContent = size ? gbp(SIZES[size].price) : 'From ' + gbp(SIZES[16].price); main.textContent = done ? `Add to bag - ${gbp(SIZES[size].price)}` : any ? 'Carry on with your box' : 'Write your message';
      const pl = $('.pills'); pl.hidden = !done; pl.innerHTML = done ? `<span>${size} chocolates</span><span>${esc(txt)}</span><span>${f.length ? `${f.length} flavour${f.length > 1 ? 's' : ''}` : 'We choose flavours'}</span><button id="edit">Edit</button>` : ''; if (done) $('#edit').onclick = start;
    };
    d.addEventListener('close', paint); main.onclick = () => { if (!done) return start(); put({ box: { size, txt, f: [...f] }, n: 1 }); size = 0; txt = ''; f = []; done = false; paint(); };
    $('#acs').innerHTML = ac('Allergens', 'All our chocolates contain milk and soya, and are made where nuts are handled. Other allergens depend on the flavours. Every box comes with flavour cards. ' + allergy) + ac('Delivery and collection', ship); paint();
  }
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
})();
