     Data: demo items (replace with your own or fetch from API)
    const ITEMS = [
      // Biryani
      {id:'c-hyd', name:'Hyderabadi Chicken Biryani', cat:'biryani', veg:false, spice:'medium', price:269, img:'https://static.vecteezy.com/system/resources/thumbnails/038/970/594/small_2x/ai-generated-chicken-biryani-in-a-shiny-silver-bowl-spicy-curry-and-aromatic-flavors-authentic-indian-food-serving-fancy-food-in-a-restaurant-photo.jpg', desc:'Overnight marinade, saffron milk finish.'},
      {id:'m-nalli', name:'Nalli Mutton Dum', cat:'biryani', veg:false, spice:'rich', price:369, img:'https://thumbs.dreamstime.com/z/dum-nalli-14704594.jpg?w=768', desc:'Slow-cooked shanks, aromatic spices.'},
      {id:'v-paneer', name:'Paneer Tikka Biryani', cat:'biryani', veg:true, spice:'mild', price:239, img:'https://biryaniboss.ca/wp-content/uploads/2020/08/Paneer-Tikka-2-scaled.jpg', desc:'Smoky paneer & peppers.'},
      {id:'e-andhra', name:'Andhra Egg Biryani', cat:'biryani', veg:false, spice:'hot', price:189, img:'https://thumbs.dreamstime.com/b/sri-lankan-egg-dum-biryani-buriyani-anda-basmati-rice-lanka-andhra-style-indian-cooked-masala-roasted-eggs-spices-201739227.jpg', desc:'Fiery mirchi tadka, double-egg.'},
      // Kebabs
      {id:'k-malai', name:'Malai Tikka Kebab', cat:'kebabs', veg:false, spice:'mild', price:219, img:'https://yourfoodfantasy.com/wp-content/webpc-passthru.php?src=https://yourfoodfantasy.com/wp-content/uploads/2020/10/Malai-Chicken-Tikka-Kebab-Your-Food-Fantasy.jpg&nocache=1', desc:'Creamy & tender melt-in-mouth.'},
      {id:'k-seekh', name:'Seekh Kebab', cat:'kebabs', veg:false, spice:'medium', price:199, img:'https://tse4.mm.bing.net/th/id/OIP.I1nveO29EntzLNah0ZTPvAHaEY?rs=1&pid=ImgDetMain&o=7&rm=3', desc:'Charcoal-grilled minced meat rolls.'},
      {id:'k-paneer', name:'Paneer Achari Tikka', cat:'kebabs', veg:true, spice:'medium', price:189, img:'https://i.pinimg.com/736x/b5/e8/85/b5e885eebeb896bd54eb5388962ce557.jpg', desc:'Tangy pickled spices.'},
      // Breads
      {id:'b-butter', name:'Butter Naan', cat:'breads', veg:true, spice:'mild', price:59, img:'https://cdn.urbanpiper.com/media/bizmedia/2021/10/20/Butter_naan_COMPRESSED.jpg', desc:'Soft, buttery, tandoor-baked.'},
      {id:'b-garlic', name:'Garlic Naan', cat:'breads', veg:true, spice:'mild', price:69, img:'https://spiceofnepal.ca/wp-content/uploads/2020/08/garlic-naan.jpg', desc:'Garlic & coriander.'},
      // Desserts
      {id:'d-kheer', name:'Kesar Phirni', cat:'desserts', veg:true, spice:'mild', price:119, img:'https://as1.ftcdn.net/v2/jpg/07/26/88/66/1000_F_726886654_aY0XcQPPpOQJDz6XigQe9kZ4eNRRAxdO.jpg', desc:'Saffron rice pudding.'},
      {id:'d-halwa', name:'Bread Halwa', cat:'desserts', veg:true, spice:'mild', price:129, img:'https://img.freepik.com/premium-photo/bread-halwa-also-called-halva-sheera-pudding-suji-is-instant-sweet-dish-from-india_466689-89730.jpg?w=1380', desc:'Old-Chennai classic.'},
      // Beverages
      {id:'t-lassi', name:'Sweet Lassi', cat:'beverages', veg:true, spice:'mild', price:89, img:'https://tse4.mm.bing.net/th/id/OIP.4N4QHE_ct0YfffTLO-Q9OgHaE4?rs=1&pid=ImgDetMain&o=7&rm=3', desc:'Thick & frothy.'},
      {id:'t-chai', name:'Irani Chai', cat:'beverages', veg:true, spice:'mild', price:39, img:'https://coffeevoila.com/wp-content/uploads/2024/08/spices-and-coffee-piccolo.jpg', desc:'Strong & sweet.'},
    ];

    State
    const state = { cat:'all', veg:'any', spice:'any', sort:'pop', query:'' };
    const cart = [];

    // Helpers
    const qs = (s, el=document) => el.querySelector(s);
    const qsa = (s, el=document) => [...el.querySelectorAll(s)];
    const fmt = n => n.toLocaleString('en-IN');

    // Render grid
    const grid = qs('#grid');
    function filterItems(){
      let list = [...ITEMS];

      if(state.cat!=='all') list = list.filter(i=>i.cat===state.cat);
      if(state.veg==='veg') list = list.filter(i=> i.veg===true);
      if(state.veg==='nonveg') list = list.filter(i=> i.veg===false);
      if(state.spice!=='any'){
        list = list.filter(i=> i.spice===state.spice);
      }
      if(state.query){
        const q = state.query.toLowerCase();
        list = list.filter(i=> i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q));
      }
      if(state.sort==='priceAsc') list.sort((a,b)=>a.price-b.price);
      if(state.sort==='priceDesc') list.sort((a,b)=>b.price-a.price);
      // 'pop' -> keep original
      return list;
    }
    function render(){
      const items = filterItems();
      grid.innerHTML = '';
      items.forEach(item=>{
        const card = document.createElement('article');
        card.className = 'card'; card.setAttribute('role','listitem');
        card.innerHTML = `
          <div class="thumb">
            <span class="${item.veg ? 'vegdot' : 'nvdot'}" title="${item.veg?'Veg':'Non-Veg'}"></span>
            <img src="${item.img}" alt="${item.name}">
          </div>
          <div class="body">
            <div style="display:flex; justify-content:space-between; align-items:center">
              <h3 style="margin:0">${item.name}</h3>
              <span class="price">₹${fmt(item.price)}</span>
            </div>
            <div class="tiny">${item.desc}</div>
            <div class="meta">
              ${item.veg ? '<span class="pill ok">Veg</span>' : '<span class="pill hot">Non-Veg</span>'}
              ${item.spice==='hot' ? '<span class="pill hot">Hot</span>' : item.spice==='medium' ? '<span class="pill">Medium</span>' : '<span class="pill">Mild</span>'}
            </div>
            <div class="price-row">
              <div class="qty" aria-label="Quantity picker">
                <button class="minus">−</button>
                <strong class="qv">1</strong>
                <button class="plus">+</button>
              </div>
              <div style="display:flex; gap:8px">
                <button class="btn ghost quick">Quick View</button>
                <button class="btn brand add">Add +</button>
              </div>
            </div>
          </div>
        `;
        const qv = card.querySelector('.qv');
        let qty = 1;
        card.querySelector('.plus').onclick = ()=>{ qty++; qv.textContent = qty; };
        card.querySelector('.minus').onclick = ()=>{ qty = Math.max(1, qty-1); qv.textContent = qty; };
        card.querySelector('.add').onclick = ()=>{ addToCart(item, qty); card.querySelector('.add').textContent='Added ✓'; setTimeout(()=>card.querySelector('.add').textContent='Add +',900); };
        card.querySelector('.quick').onclick = ()=> openQuick(item);
        grid.appendChild(card);
      });
    }

    Tabs & controls
    qsa('.tab').forEach(t=>{
      t.addEventListener('click', ()=>{
        qsa('.tab').forEach(b=>b.classList.remove('active'));
        t.classList.add('active');
        state.cat = t.dataset.cat; render();
      });
    });
    qs('#veg').onchange = e=>{ state.veg = e.target.value; render(); };
    qs('#spice').onchange = e=>{ state.spice = e.target.value; render(); };
    qs('#sort').onchange = e=>{ state.sort = e.target.value; render(); };
    qs('#query').oninput = e=>{ state.query = e.target.value.trim(); render(); };

    // Modal
    const quick = qs('#quick');
    function openQuick(item){
      const el = qs('#modalBody');
      el.innerHTML = `
        <div class="img"><img src="${item.img}" alt="${item.name}"></div>
        <div>
          <h2 style="margin:.2rem 0">${item.name}</h2>
          <div class="tiny" style="margin:.3rem 0 1rem">${item.desc}</div>
          <div style="display:flex; gap:8px; align-items:center">
            ${item.veg ? '<span class="pill ok">Veg</span>' : '<span class="pill hot">Non-Veg</span>'}
            ${item.spice==='hot' ? '<span class="pill hot">Hot</span>' : item.spice==='medium' ? '<span class="pill">Medium</span>' : '<span class="pill">Mild</span>'}
          </div>
          <div class="actions">
            <strong class="price">₹${fmt(item.price)}</strong>
            <span class="qty">
              <button id="m-" class="btn ghost" style="width:40px; justify-content:center">−</button>
              <b id="mqty">1</b>
              <button id="m+" class="btn ghost" style="width:40px; justify-content:center">+</button>
            </span>
            <button id="madd" class="btn brand">Add to Cart</button>
          </div>
        </div>
      `;
      let q = 1;
      el.querySelector('#m+').onclick = ()=>{ q++; el.querySelector('#mqty').textContent=q; };
      el.querySelector('#m-').onclick = ()=>{ q = Math.max(1, q-1); el.querySelector('#mqty').textContent=q; };
      el.querySelector('#madd').onclick = ()=>{ addToCart(item, q); quick.close(); openDrawer(); };
      quick.showModal();
    }

    // Cart
    const drawer = qs('#drawer');
    const subtotalEl = qs('#subtotal');
    const cartItems = qs('#cartItems');
    const cartMsg = qs('#cartMsg');

    function openDrawer(){ drawer.classList.add('open'); }
    function closeDrawer(){ drawer.classList.remove('open'); }

    qs('#openCart').onclick = openDrawer;
    qs('#closeCart').onclick = closeDrawer;

    function addToCart(item, qty=1){
      const existing = cart.find(c=>c.id===item.id);
      if(existing) existing.qty += qty;
      else cart.push({ ...item, qty });
      persistCart(); renderCart();
    }
    function setQty(id, qty){
      const it = cart.find(c=>c.id===id);
      if(!it) return;
      it.qty = Math.max(1, qty|0);
      persistCart(); renderCart();
    }
    function removeItem(id){
      const i = cart.findIndex(c=>c.id===id);
      if(i>-1){ cart.splice(i,1); persistCart(); renderCart(); }
    }
    function renderCart(){
      cartItems.innerHTML = '';
      let sum = 0;
      cart.forEach(it=>{
        sum += it.price * it.qty;
        const row = document.createElement('div');
        row.className = 'item';
        row.innerHTML = `
          <div class="ph"><img src="${it.img}" alt=""></div>
          <div>
            <strong>${it.name}</strong>
            <div class="tiny">₹${fmt(it.price)} • ${it.veg?'Veg':'Non-Veg'}</div>
            <div style="display:flex; gap:8px; align-items:center; margin-top:6px">
              <button class="btn ghost dec" style="width:36px; justify-content:center">−</button>
              <b>${it.qty}</b>
              <button class="btn ghost inc" style="width:36px; justify-content:center">+</button>
              <button class="btn ghost rm" style="margin-left:auto">Remove</button>
            </div>
          </div>
          <div style="font-weight:800">₹${fmt(it.price*it.qty)}</div>
        `;
        row.querySelector('.dec').onclick = ()=> setQty(it.id, it.qty-1);
        row.querySelector('.inc').onclick = ()=> setQty(it.id, it.qty+1);
        row.querySelector('.rm').onclick  = ()=> removeItem(it.id);
        cartItems.appendChild(row);
      });
      subtotalEl.textContent = fmt(sum);
      qs('#checkout').disabled = sum === 0;
    }
    qs('#checkout').onclick = ()=>{
      if(!cart.length) return;
      cartMsg.textContent = '✅ Order placed! We\'ll confirm shortly.';
      cart.length = 0; persistCart(); renderCart();
      setTimeout(()=>{ cartMsg.textContent=''; closeDrawer(); }, 1200);
    };

    Persist
    const KEY='bb_cart_v2';
    function persistCart(){ try{ localStorage.setItem(KEY, JSON.stringify(cart)); }catch{} }
    (function(){ try{ const c = JSON.parse(localStorage.getItem(KEY)||'[]'); if(Array.isArray(c)&&c.length){ cart.push(...c); renderCart(); } }catch{} })();

    // Init
    qs('#yr').textContent = new Date().getFullYear();
    render();

    // Close modal with Esc
    document.addEventListener('keydown', e=>{ if(e.key==='Escape' && quick.open) quick.close(); });

    // Close modal on backdrop click (native dialog handles it in most browsers)






















// const ITEMS = [
//   {id:1, name:"Hyderabadi Chicken Biryani", price:269, img:"https://static.vecteezy.com/system/resources/thumbnails/038/970/594/small_2x/ai-generated-chicken-biryani-in-a-shiny-silver-bowl-spicy-curry-and-aromatic-flavors-authentic-indian-food-serving-fancy-food-in-a-restaurant-photo.jpg"},
//   {id:2, name:"Nalli Mutton Dum", price:369, img:"https://thumbs.dreamstime.com/z/dum-nalli-14704594.jpg?w=768"},
//   {id:3, name:"Paneer Tikka Biryani", price:239, img:"https://biryaniboss.ca/wp-content/uploads/2020/08/Paneer-Tikka-2-scaled.jpg"},
//   {id:4, name:"Butter Naan", price:59, img:"https://cdn.urbanpiper.com/media/bizmedia/2021/10/20/Butter_naan_COMPRESSED.jpg"},
//   {id:5, name:"Sweet Lassi", price:89, img:"https://tse4.mm.bing.net/th/id/OIP.4N4QHE_ct0YfffTLO-Q9OgHaE4?rs=1&pid=ImgDetMain&o=7&rm=3"}
// ];

// --- State ---
// let cart = [];

// // --- Render Menu ---
// const menu = document.getElementById("menu");
// ITEMS.forEach(it=>{
//   const div = document.createElement("div");
//   div.className="card";
//   div.innerHTML=`
//     <img src="${it.img}" alt="${it.name}">
//     <h4>${it.name}</h4>
//     <p>₹${it.price}</p>
//     <button>Add to Cart</button>
//   `;
//   div.querySelector("button").onclick = ()=> addToCart(it);
//   menu.appendChild(div);
// });

// // --- Cart functions ---
// function addToCart(item){
//   let found = cart.find(x=>x.id===item.id);
//   if(found){ found.qty++; }
//   else { cart.push({...item, qty:1}); }
//   renderCart();
// }

// function renderCart(){
//   let box = document.getElementById("cartItems");
//   let total=0;
//   if(cart.length===0){ box.innerHTML="No items yet"; }
//   else{
//     box.innerHTML="";
//     cart.forEach(it=>{
//       total += it.price*it.qty;
//       let row = document.createElement("div");
//       row.className="item";
//       row.innerHTML=`
//         ${it.name} x ${it.qty} <span>₹${it.price*it.qty}</span>
//         <br>
//         <button onclick="inc(${it.id})">+</button>
//         <button onclick="dec(${it.id})">-</button>
//         <button onclick="removeItem(${it.id})">Remove</button>
//       `;
//       box.appendChild(row);
//     });
//   }
//   document.getElementById("total").textContent = total;
// }

// function inc(id){ let it=cart.find(x=>x.id===id); if(it){it.qty++; renderCart();} }
// function dec(id){ let it=cart.find(x=>x.id===id); if(it&&it.qty>1){it.qty--; renderCart();} }
// function removeItem(id){ cart=cart.filter(x=>x.id!==id); renderCart(); }

// // --- Checkout ---
// document.getElementById("checkout").onclick=()=>{
//   if(cart.length===0) return;
//   document.getElementById("msg").textContent="✅ Order placed!";
//   cart=[]; renderCart();
// };


