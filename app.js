(() => {
  const KEY = 'maison_demo_v1';
  const products = [
    { id: 'm1', name: 'Sora Fluted Stoneware Vase', cat: 'Ceramics', price: 68, tag: 'Bestseller', bg: '#F3ECE4', color: '#B45309', shape: 'vase', swatches: ['#B45309', '#D6D3CD', '#27272A'], dims: '24cm H × 13cm W', desc: 'Wheel-thrown stoneware finished in a matte raw clay glaze.' },
    { id: 'm2', name: 'Arc Brushed Brass Table Lamp', cat: 'Lighting', price: 145, tag: 'New', bg: '#EFECE6', color: '#18181B', shape: 'lamp', swatches: ['#18181B', '#B45309'], dims: '36cm H × 22cm Shade', desc: 'Warm diffused linen dome over a weighted spun-metal base.' },
    { id: 'm3', name: 'Loom Heavyweight Linen Throw', cat: 'Textiles', price: 96, tag: '', bg: '#EDE9E3', color: '#78716C', shape: 'throw', swatches: ['#A8A29E', '#B45309', '#E7E5E4'], dims: '140cm × 200cm', desc: 'Stone-washed European flax linen with hand-knotted fringe.' },
    { id: 'm4', name: 'Kumo Ribbed Carafe & Tumbler Set', cat: 'Glassware', price: 54, tag: 'Popular', bg: '#EBF0F2', color: '#334155', shape: 'carafe', swatches: ['#94A3B8', '#CBD5E1'], dims: '1.1L Carafe + 2 Glasses', desc: 'Mouth-blown borosilicate glass with delicate vertical fluting.' },
    { id: 'm5', name: 'Terra Matte Dinner Plate Set (4)', cat: 'Ceramics', price: 84, tag: '', bg: '#F4EDE6', color: '#9A3412', shape: 'plate', swatches: ['#9A3412', '#E7E5E4'], dims: '27cm Diameter', desc: 'Speckled ceramic plates with raised rim for everyday dining.' },
    { id: 'm6', name: 'Atelier Pleated Pendant Shade', cat: 'Lighting', price: 118, tag: '', bg: '#F1EFEA', color: '#44403C', shape: 'lamp', swatches: ['#FAF7F2', '#44403C'], dims: '40cm Diameter', desc: 'Architectural paper-linen pleating for soft dining illumination.' },
    { id: 'm7', name: 'Woven Bouclé Cushion Cover', cat: 'Textiles', price: 48, tag: '', bg: '#F3EFEA', color: '#57534E', shape: 'throw', swatches: ['#E7E5E4', '#57534E'], dims: '50cm × 50cm', desc: 'Looped wool-cotton bouclé with concealed brass zip.' },
    { id: 'm8', name: 'Amber Coupe Cocktail Glasses (4)', cat: 'Glassware', price: 62, tag: 'Limited', bg: '#F8EFE6', color: '#D97706', shape: 'carafe', swatches: ['#D97706', '#94A3B8'], dims: '240ml each', desc: 'Hand-tinted stemware for aperitifs and espresso martinis.' }
  ];

  let cart = loadCart();
  let activeCat = 'All';
  let promoApplied = false;

  function loadCart() {
    try { const r = localStorage.getItem(KEY); if (r) return JSON.parse(r); } catch {}
    return [{ id: 'm1', qty: 1 }, { id: 'm4', qty: 1 }];
  }
  function saveCart() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} }

  function artSvg(p) {
    if (p.shape === 'lamp') {
      return `<svg width="110" height="110" viewBox="0 0 110 110"><path d="M26 52 Q55 18 84 52 Z" fill="#fff" stroke="${p.color}" stroke-width="2.5"/><line x1="55" y1="52" x2="55" y2="88" stroke="${p.color}" stroke-width="3"/><rect x="38" y="86" width="34" height="8" rx="4" fill="${p.color}"/></svg>`;
    }
    if (p.shape === 'throw') {
      return `<svg width="110" height="110" viewBox="0 0 110 110"><rect x="22" y="28" width="66" height="54" rx="10" fill="${p.color}" opacity="0.85"/><line x1="32" y1="42" x2="78" y2="42" stroke="#fff" stroke-width="2" opacity="0.5"/><line x1="32" y1="55" x2="78" y2="55" stroke="#fff" stroke-width="2" opacity="0.5"/><line x1="32" y1="68" x2="78" y2="68" stroke="#fff" stroke-width="2" opacity="0.5"/></svg>`;
    }
    if (p.shape === 'carafe') {
      return `<svg width="110" height="110" viewBox="0 0 110 110"><path d="M44 24 L66 24 L74 86 Q55 94 36 86 Z" fill="#fff" fill-opacity="0.7" stroke="${p.color}" stroke-width="2.5"/><line x1="48" y1="34" x2="46" y2="82" stroke="${p.color}" stroke-width="1.2" opacity="0.4"/><line x1="55" y1="34" x2="55" y2="84" stroke="${p.color}" stroke-width="1.2" opacity="0.4"/><line x1="62" y1="34" x2="64" y2="82" stroke="${p.color}" stroke-width="1.2" opacity="0.4"/></svg>`;
    }
    if (p.shape === 'plate') {
      return `<svg width="110" height="110" viewBox="0 0 110 110"><circle cx="55" cy="55" r="36" fill="#fff" stroke="${p.color}" stroke-width="3"/><circle cx="55" cy="55" r="24" fill="${p.color}" opacity="0.16"/></svg>`;
    }
    return `<svg width="110" height="110" viewBox="0 0 110 110"><path d="M42 26 L68 26 C78 48 82 70 74 90 L36 90 C28 70 32 48 42 26 Z" fill="${p.color}"/><ellipse cx="55" cy="26" rx="13" ry="3.5" fill="#18181b" opacity="0.3"/></svg>`;
  }

  function renderProducts() {
    const q = (document.getElementById('prod-search').value || '').toLowerCase();
    const sort = document.getElementById('prod-sort').value;
    let list = products.filter(p => (activeCat === 'All' || p.cat === activeCat) && (!q || p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q)));
    if (sort === 'asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'desc') list.sort((a, b) => b.price - a.price);
    document.getElementById('cat-heading').textContent = activeCat === 'All' ? 'All Objects' : activeCat;

    document.getElementById('product-grid').innerHTML = list.map(p => `<article class="p-card">
      <div class="p-img" style="background:${p.bg}" data-open="${p.id}">
        ${p.tag ? `<span class="p-tag">${p.tag}</span>` : ''}
        ${artSvg(p)}
      </div>
      <div class="p-body">
        <span class="p-cat">${p.cat}</span>
        <h3>${p.name}</h3>
        <div class="swatches">${p.swatches.map(s => `<span class="sw" style="background:${s}"></span>`).join('')}</div>
        <div class="p-foot">
          <span class="p-price">$${p.price}</span>
          <button class="btn btn-dark btn-sm" data-add="${p.id}">Add to Bag</button>
        </div>
      </div>
    </article>`).join('');
  }

  function renderCart() {
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    document.getElementById('bag-count').textContent = totalQty;
    const subtotal = cart.reduce((s, i) => s + (products.find(p => p.id === i.id)?.price || 0) * i.qty, 0);
    const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
    const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 12;
    const total = subtotal - discount + shipping;
    const remain = Math.max(0, 150 - subtotal);

    document.getElementById('ship-bar').innerHTML = `
      <div>${remain === 0 && subtotal > 0 ? '✓ You unlocked complimentary express shipping!' : `Add <strong>$${remain}</strong> more for free express shipping`}</div>
      <div class="ship-track"><div class="ship-fill" style="width:${Math.min(100, (subtotal / 150) * 100)}%"></div></div>
    `;
    document.getElementById('cart-items').innerHTML = cart.length ? cart.map(item => {
      const p = products.find(x => x.id === item.id);
      return `<div class="c-row">
        <div><strong style="font-size:0.9rem">${p.name}</strong><div class="muted">$${p.price} each</div></div>
        <div class="qty-box">
          <button data-qty="${p.id}|-1" aria-label="Decrease">−</button>
          <span>${item.qty}</span>
          <button data-qty="${p.id}|1" aria-label="Increase">+</button>
        </div>
      </div>`;
    }).join('') : '<p class="muted" style="text-align:center;margin-top:32px">Your bag is empty.</p>';

    document.getElementById('cart-totals').innerHTML = `
      <div class="tot-row"><span>Subtotal</span><span>$${subtotal}</span></div>
      ${discount ? `<div class="tot-row" style="color:#b45309"><span>Promo (WELCOME10)</span><span>−$${discount}</span></div>` : ''}
      <div class="tot-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : '$' + shipping}</span></div>
      <div class="tot-row" style="font-weight:800;font-size:1rem;padding-top:6px;border-top:1px solid #e5e0d8"><span>Total</span><span>$${total}</span></div>
    `;
    document.getElementById('checkout-btn').disabled = cart.length === 0;
  }

  function addToCart(id) {
    const found = cart.find(i => i.id === id);
    if (found) found.qty++; else cart.push({ id, qty: 1 });
    saveCart(); renderCart();
  }
  function openDrawer(open) {
    document.getElementById('cart-drawer').classList.toggle('open', open);
    document.getElementById('cart-backdrop').classList.toggle('open', open);
  }

  document.getElementById('cat-nav').addEventListener('click', (e) => {
    const b = e.target.closest('.c-link'); if (!b) return;
    activeCat = b.dataset.cat;
    document.querySelectorAll('.c-link').forEach(x => x.classList.toggle('active', x === b));
    renderProducts();
  });
  document.getElementById('prod-search').addEventListener('input', renderProducts);
  document.getElementById('prod-sort').addEventListener('change', renderProducts);
  document.getElementById('open-bag-btn').addEventListener('click', () => openDrawer(true));
  document.getElementById('close-bag-btn').addEventListener('click', () => openDrawer(false));
  document.getElementById('cart-backdrop').addEventListener('click', () => openDrawer(false));

  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) { addToCart(add.dataset.add); openDrawer(true); }
    const op = e.target.closest('[data-open]');
    if (op) {
      const p = products.find(x => x.id === op.dataset.open);
      document.getElementById('pm-title').textContent = p.name;
      document.getElementById('prod-modal-body').innerHTML = `
        <div style="background:${p.bg};border-radius:12px;height:160px;display:grid;place-items:center">${artSvg(p)}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px"><span class="p-cat">${p.cat}</span><strong style="font-size:1.2rem">$${p.price}</strong></div>
        <p style="margin:8px 0">${p.desc}</p>
        <p class="muted" style="margin:0 0 14px">Dimensions: ${p.dims}</p>
        <button class="btn btn-dark full" id="modal-add-btn">Add to Bag — $${p.price}</button>
      `;
      document.getElementById('modal-add-btn').addEventListener('click', () => {
        addToCart(p.id); document.getElementById('prod-modal').close(); openDrawer(true);
      });
      document.getElementById('prod-modal').showModal();
    }
    const q = e.target.closest('[data-qty]');
    if (q) {
      const [id, delta] = q.dataset.qty.split('|');
      const item = cart.find(x => x.id === id);
      if (item) {
        item.qty += Number(delta);
        if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
        saveCart(); renderCart();
      }
    }
    if (e.target.closest('[data-close]')) e.target.closest('dialog')?.close();
  });

  document.getElementById('promo-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (document.getElementById('promo-input').value.trim().toUpperCase() === 'WELCOME10') {
      promoApplied = true; renderCart();
    }
  });

  document.getElementById('checkout-btn').addEventListener('click', () => {
    openDrawer(false);
    document.getElementById('checkout-modal').showModal();
  });
  document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('ck-name').value.trim();
    const code = 'MC-' + Math.floor(10000 + Math.random() * 90000);
    cart = []; saveCart(); renderCart();
    document.getElementById('checkout-body').innerHTML = `
      <div style="text-align:center;padding:12px 0">
        <p style="font-size:2rem;margin:0">✓</p>
        <h3 style="margin:6px 0">Thank you, ${name}!</h3>
        <p class="muted">Demo order <strong>${code}</strong> has been confirmed.</p>
        <button type="button" class="btn btn-dark" data-close>Continue Shopping</button>
      </div>
    `;
  });

  renderProducts(); renderCart();
})();
