
(() => {
  /* ---------- Sample data ---------- */
  const PRODUCTS = [
    { id: 'p1', title: 'Classic White Tee', price: 399, category: 'Clothing', desc: 'Cotton, comfy fit', img: '' },
    { id: 'p2', title: 'Blue Denim Jeans', price: 1299, category: 'Clothing', desc: 'Slim fit, stretch', img: '' },
    { id: 'p3', title: 'Sneaker Run 200', price: 2499, category: 'Footwear', desc: 'Lightweight running shoe', img: '' },
    { id: 'p4', title: 'Leather Wallet', price: 799, category: 'Accessories', desc: 'Genuine leather',img:'' },
    { id: 'p5', title: 'Sport Cap', price: 299, category: 'Accessories', desc: 'Breathable fabric', img: '' },
    { id: 'p6', title: 'Minimal Backpack', price: 1999, category: 'Bags', desc: 'Durable & water resistant', img: '' },
    { id: 'p7', title: 'Sunglasses Aviator', price: 1199, category: 'Accessories', desc: 'UV protected', img: 'https://i.pinimg.com/originals/79/6e/ef/796eefda148604948013ac730ebe2c51.jpg' },
    { id: 'p8', title: 'Graphic Hoodie', price: 1599, category: 'Clothing', desc: 'Soft fleece inside', img: '' },
  ];

  /* ---------- App state ---------- */
  const state = {
    products: PRODUCTS,
    cart: {}, // id -> { product, qty }
    filter: { category: 'All', query: '' },
    sort: 'popular' // 'popular'|'price-asc'|'price-desc'
  };

  /* ---------- Utility helpers ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const create = (tag, attrs = {}, children = []) => {
    const el = document.createElement(tag);
    for (const k in attrs) {
      if (k === 'class') el.className = attrs[k];
      else if (k === 'style') Object.assign(el.style, attrs[k]);
      else if (k.startsWith('on') && typeof attrs[k] === 'function') el.addEventListener(k.slice(2), attrs[k]);
      else el.setAttribute(k, attrs[k]);
    }
    (Array.isArray(children) ? children : [children]).forEach(c => {
      if (c == null) return;
      el.append(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return el;
  };
  const format = n => '₹' + n.toLocaleString('en-IN');

  /* ---------- Inject CSS ---------- */
  const injectCSS = () => {
    const css = `
      :root{ --bg:#f6f7fb; --card:#ffffff; --muted:#6b7280; --accent:#111827; --accent-2:#2563eb; --success:#10b981 }
      *{box-sizing:border-box}
      html,body,#app{height:100%; margin:0; font-family:Inter,Segoe UI,Roboto,Arial; background:var(--bg); color:var(--accent)}
      .container{max-width:1100px;margin:28px auto;padding:18px}
      .topbar{display:flex;gap:12px;align-items:center;justify-content:space-between;margin-bottom:18px}
      .brand{font-weight:700;font-size:20px;display:flex;gap:10px;align-items:center}
      .brand .logo{width:36px;height:36px;border-radius:8px;background:linear-gradient(135deg,var(--accent-2),#7c3aed);display:inline-flex;align-items:center;justify-content:center;color:#fff;font-weight:700}
      .controls{display:flex;gap:10px;align-items:center}
      .search{padding:8px 12px;border-radius:8px;border:1px solid #e6e7eb;background:#fff;min-width:220px}
      .select{padding:8px;border-radius:8px;border:1px solid #e6e7eb;background:#fff}
      .products-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px;margin-top:14px}
      .card{background:var(--card);border-radius:12px;padding:12px;box-shadow:0 8px 20px rgba(16,24,40,0.06);display:flex;flex-direction:column;gap:8px}
      .thumb{height:140px;border-radius:8px;background:linear-gradient(180deg,#f3f4f6,#e9eefc);display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--muted);font-size:14px}
      .price-row{display:flex;justify-content:space-between;align-items:center}
      .btn{padding:8px 12px;border-radius:8px;border:0;background:var(--accent-2);color:#fff;font-weight:600;cursor:pointer}
      .btn-ghost{background:transparent;border:1px solid #e6e7eb;color:var(--accent)}
      .muted{color:var(--muted);font-size:13px}
      .cart-btn{position:relative}
      .cart-count{position:absolute;top:-6px;right:-6px;background:var(--success);color:#fff;border-radius:999px;padding:4px 7px;font-size:12px}
      .sidebar{position:fixed;right:20px;bottom:20px;width:340px;max-height:72vh;overflow:auto;background:var(--card);padding:12px;border-radius:12px;box-shadow:0 14px 40px rgba(2,6,23,0.12)}
      .cart-item{display:flex;gap:10px;align-items:center;padding:10px 0;border-bottom:1px dashed #eef2ff}
      .qty{display:flex;gap:6px;align-items:center}
      .summary{margin-top:12px;padding-top:10px;border-top:1px solid #eef2ff}
      .empty{padding:40px;text-align:center;color:var(--muted)}
      .modal-backdrop{position:fixed;inset:0;background:rgba(2,6,23,0.45);display:flex;align-items:center;justify-content:center}
      .modal{background:var(--card);padding:18px;border-radius:12px;max-width:760px;width:92%}
      @media (max-width:720px){
        .sidebar{position:fixed;left:10px;right:10px;bottom:10px;width:auto}
      }
    `;
    const s = create('style', {}, css);
    document.head.appendChild(s);
  };

  /* ---------- App build ---------- */
  const mount = () => {
    const app = $('#app');
    app.innerHTML = '';
    const container = create('div', { class: 'container' });

    // Topbar
    const brand = create('div', { class: 'brand' }, [
      create('div', { class: 'logo' }, 'E'),
      create('div', {}, 'E-Shop Demo')
    ]);

    const searchInput = create('input', {
      class: 'search',
      placeholder: 'Search products, e.g., hoodie',
      value: state.filter.query,
      oninput: (e) => { state.filter.query = e.target.value; renderProducts(); }
    });

    const categories = ['All', ...new Set(state.products.map(p=>p.category))];
    const catSelect = create('select', {
      class: 'select',
      onchange: (e) => { state.filter.category = e.target.value; renderProducts(); }
    }, categories.map(c => {
      const opt = create('option', { value: c }, c);
      if (state.filter.category === c) opt.selected = true;
      return opt;
    }));

    const sortSelect = create('select', {
      class: 'select',
      onchange: (e) => { state.sort = e.target.value; renderProducts(); }
    }, [
      create('option', { value: 'popular' }, 'Sort: Popular'),
      create('option', { value: 'price-asc' }, 'Price: Low → High'),
      create('option', { value: 'price-desc' }, 'Price: High → Low')
    ]);

    // Cart button
    const cartBtn = create('button', { class: 'btn cart-btn', onclick: toggleCart }, [
      create('span', {}, 'Cart'),
      create('span', { class: 'cart-count', style: { display: 'none' } }, '0')
    ]);

    const topbar = create('div', { class: 'topbar' }, [
      brand,
      create('div', { class: 'controls' }, [searchInput, catSelect, sortSelect, cartBtn])
    ]);
    container.appendChild(topbar);

    // Products grid
    const grid = create('div', { class: 'products-grid', id: 'products-grid' });
    container.appendChild(grid);

    app.appendChild(container);

    // Cart sidebar element (hidden until needed)
    const sidebar = create('div', { class: 'sidebar', id: 'cart-sidebar', style: { display: 'none' } });
    document.body.appendChild(sidebar);

    renderProducts();
    updateCartCount();
  };

  /* ---------- Rendering products ---------- */
  function renderProducts() {
    const grid = $('#products-grid');
    grid.innerHTML = '';

    let list = state.products.slice();

    // Filter by query
    const q = state.filter.query.trim().toLowerCase();
    if (q) list = list.filter(p => (p.title + ' ' + p.desc + ' ' + p.category).toLowerCase().includes(q));

    // Filter by category
    if (state.filter.category && state.filter.category !== 'All') {
      list = list.filter(p => p.category === state.filter.category);
    }

    // Sort
    if (state.sort === 'price-asc') list.sort((a,b)=>a.price-b.price);
    else if (state.sort === 'price-desc') list.sort((a,b)=>b.price-a.price);
    // 'popular' - keep original order

    if (!list.length) {
      grid.appendChild(create('div', { class: 'empty' }, 'No products match your search.'));
      return;
    }

    list.forEach(p => {
      const thumb = create('div', { class: 'thumb' }, p.title.split(' ').slice(0,2).join(' '));
      const title = create('div', { style: { fontWeight: 700 } }, p.title);
      const desc = create('div', { class: 'muted' }, p.desc);
      const priceRow = create('div', { class: 'price-row' }, [
        create('div', {}, format(p.price)),
        create('div', {}, [
          create('button', { class: 'btn-ghost', onclick: () => showQuickView(p) }, 'Quick view'),
          create('button', { class: 'btn', onclick: () => addToCart(p.id) }, 'Add')
        ])
      ]);
      const card = create('div', { class: 'card' }, [thumb, title, desc, priceRow]);
      grid.appendChild(card);
    });
  }

  /* ---------- Cart management ---------- */
  function addToCart(id, qty = 1) {
    const product = state.products.find(p => p.id === id);
    if (!product) return;
    if (!state.cart[id]) state.cart[id] = { product, qty: 0 };
    state.cart[id].qty += qty;
    if (state.cart[id].qty < 1) delete state.cart[id];
    updateCartCount();
    renderCart();
    flashCartCount();
  }

  function removeFromCart(id) {
    delete state.cart[id];
    updateCartCount();
    renderCart();
  }

  function changeQty(id, delta) {
    if (!state.cart[id]) return;
    state.cart[id].qty += delta;
    if (state.cart[id].qty <= 0) removeFromCart(id);
    else { updateCartCount(); renderCart(); }
  }

  function cartTotals() {
    const items = Object.values(state.cart);
    const subtotal = items.reduce((s, it) => s + it.product.price * it.qty, 0);
    const shipping = subtotal > 1999 || subtotal === 0 ? 0 : 99;
    const total = subtotal + shipping;
    return { items, subtotal, shipping, total };
  }

  function updateCartCount() {
    const totalQty = Object.values(state.cart).reduce((s, it) => s + it.qty, 0);
    const countEl = $('.cart-count');
    countEl.textContent = totalQty;
    countEl.style.display = totalQty ? 'inline-block' : 'none';
  }

  function flashCartCount() {
    const el = $('.cart-count');
    el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }], { duration: 300 });
  }

  /* ---------- Cart UI ---------- */
  function toggleCart() {
    const sidebar = $('#cart-sidebar');
    sidebar.style.display = sidebar.style.display === 'none' ? 'block' : 'none';
    renderCart();
  }

  function renderCart() {
    const sidebar = $('#cart-sidebar');
    sidebar.innerHTML = '';
    const { items, subtotal, shipping, total } = cartTotals();

    sidebar.appendChild(create('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }, [
      create('div', { style: { fontWeight: 700 } }, 'Your cart'),
      create('button', { class: 'btn-ghost', onclick: () => { sidebar.style.display = 'none'; } }, 'Close')
    ]));

    if (!items.length) {
      sidebar.appendChild(create('div', { class: 'empty' }, 'Your cart is empty.'));
      return;
    }

    items.forEach(it => {
      const thumbnail = create('div', { style: { width:50, height:50, borderRadius:8, background:'#eef2ff', display:'flex',alignItems:'center',justifyContent:'center', fontSize:12 } }, it.product.title.split(' ').slice(0,2).join(' '));
      const title = create('div', {}, [
        create('div', { style: { fontWeight:700 } }, it.product.title),
        create('div', { class: 'muted', style: { fontSize:12 } }, format(it.product.price))
      ]);
      const qtyCtrl = create('div', { class: 'qty' }, [
        create('button', { class: 'btn-ghost', onclick: () => changeQty(it.product.id, -1) }, '-'),
        create('div', {}, String(it.qty)),
        create('button', { class: 'btn-ghost', onclick: () => changeQty(it.product.id, +1) }, '+')
      ]);
      const removeBtn = create('button', { class: 'btn-ghost', onclick: () => removeFromCart(it.product.id) }, 'Remove');

      const row = create('div', { class: 'cart-item' }, [
        thumbnail,
        create('div', { style: { flex: '1 1 auto' } }, title),
        create('div', { style: { display:'flex',flexDirection:'column',alignItems:'flex-end',gap:6 } }, [qtyCtrl, removeBtn])
      ]);
      sidebar.appendChild(row);
    });

    const summary = create('div', { class: 'summary' }, [
      create('div', {}, `Subtotal: ${format(subtotal)}`),
      create('div', {}, `Shipping: ${shipping ? format(shipping) : 'Free'}`),
      create('div', { style: { fontWeight: 800, marginTop:8 } }, `Total: ${format(total)}`),
      create('div', { style: { marginTop:10, display:'flex', gap:8 } }, [
        create('button', { class: 'btn', onclick: checkout }, 'Checkout'),
        create('button', { class: 'btn-ghost', onclick: clearCart }, 'Clear cart')
      ])
    ]);

    sidebar.appendChild(summary);
  }

  function clearCart() {
    for (const k in state.cart) delete state.cart[k];
    updateCartCount();
    renderCart();
  }

  /* ---------- Quick view modal ---------- */
  function showQuickView(product) {
    const backdrop = create('div', { class: 'modal-backdrop' });
    const modal = create('div', { class: 'modal' });
    const left = create('div', {}, create('div', { class: 'thumb', style: { height: '200px' } }, product.title));
    const right = create('div', {}, [
      create('h2', {}, product.title),
      create('div', { class: 'muted' }, product.category),
      create('p', {}, product.desc),
      create('div', { style: { fontWeight: 800, marginTop: 6 } }, format(product.price)),
      create('div', { style: { marginTop: 12, display: 'flex', gap: 8 } }, [
        create('button', { class: 'btn', onclick: () => { addToCart(product.id); document.body.removeChild(backdrop); } }, 'Add to cart'),
        create('button', { class: 'btn-ghost', onclick: () => document.body.removeChild(backdrop) }, 'Close')
      ])
    ]);
    modal.appendChild(create('div', { style: { display: 'flex', gap: 20, alignItems: 'flex-start' } }, [left, right]));
    backdrop.appendChild(modal);
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) document.body.removeChild(backdrop); });
    document.body.appendChild(backdrop);
  }

  /* ---------- Fake checkout ---------- */
  function checkout() {
    const { items, subtotal, shipping, total } = cartTotals();
    if (!items.length) return alert('Cart is empty.');
    // Simple pseudo checkout flow
    const name = prompt('Enter your name for the order:', 'Customer');
    if (name == null) return;
    const addr = prompt('Shipping address:', '123 Demo Street, City');
    if (addr == null) return;

    // simulate order placed
    alert(`Thanks ${name}! Order placed.\nTotal: ${format(total)}\nShipping to: ${addr}`);
    clearCart();
    const sidebar = $('#cart-sidebar');
    sidebar.style.display = 'none';
  }

  /* ---------- Initialize ---------- */
  injectCSS();
  mount();

  // Expose a global in case the user wants to debug from console:
  window._eshop = { state, addToCart, removeFromCart, changeQty };

})();






const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>
  <rect width='100%' height='100%' fill='#eee'/>
  <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle'
    font-family='Arial' font-size='20' fill='#999'>${text}</text>
</svg>`;
