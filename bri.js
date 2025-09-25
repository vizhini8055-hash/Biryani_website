    // Data: demo items (replace with your own or fetch from API)
    const ITEMS = [
      // Biryani
      {id:'c-hyd', name:'Hyderabadi Chicken Biryani', cat:'biryani', veg:false, spice:'medium', price:269, img:'https://static.vecteezy.com/system/resources/thumbnails/038/970/594/small_2x/ai-generated-chicken-biryani-in-a-shiny-silver-bowl-spicy-curry-and-aromatic-flavors-authentic-indian-food-serving-fancy-food-in-a-restaurant-photo.jpg', desc:'Overnight marinade, saffron milk finish.'},
      {id:'m-nalli', name:'Nalli Mutton Dum', cat:'biryani', veg:false, spice:'rich', price:369, img:'https://thumbs.dreamstime.com/z/dum-nalli-14704594.jpg?w=768', desc:'Slow-cooked shanks, aromatic spices.'},
      {id:'v-paneer', name:'Paneer Tikka Biryani', cat:'biryani', veg:true, spice:'mild', price:239, img:'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop', desc:'Smoky paneer & peppers.'},
      {id:'e-andhra', name:'Andhra Egg Biryani', cat:'biryani', veg:false, spice:'hot', price:189, img:'https://thumbs.dreamstime.com/b/sri-lankan-egg-dum-biryani-buriyani-anda-basmati-rice-lanka-andhra-style-indian-cooked-masala-roasted-eggs-spices-201739227.jpg', desc:'Fiery mirchi tadka, double-egg', desc:'Fiery mirchi tadka, double-egg.'},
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

  const cart = [];
  const grid = document.getElementById("grid");
  const cartItems = document.getElementById("cartItems");
  const totalEl = document.getElementById("total");

  // Render products
  function renderProducts(){
    grid.innerHTML = "";
    ITEMS.forEach(item=>{
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <h3>${item.name}</h3>
        <span class="price">₹${item.price}</span>
        <button>Add to Cart</button>
      `;
      card.querySelector("button").onclick = ()=> addToCart(item);
      grid.appendChild(card);
    });
  }

  // Add to cart
  function addToCart(item){
    const found = cart.find(c=>c.id===item.id);
    if(found){ found.qty++; }
    else{ cart.push({...item, qty:1}); }
    renderCart();
  }

  // Render cart
  function renderCart(){
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach(it=>{
      total += it.price * it.qty;
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        ${it.name} (x${it.qty}) - ₹${it.price*it.qty}
        <button>Remove</button>
      `;
      row.querySelector("button").onclick = ()=> removeItem(it.id);
      cartItems.appendChild(row);
    });
    totalEl.textContent = total;
  }

  // Remove item
  function removeItem(id){
    const i = cart.findIndex(c=>c.id===id);
    if(i>-1) cart.splice(i,1);
    renderCart();
  }

  renderProducts();





  
    // // ✅ TIP 2: Set image source
    // img.src = "https://wallpaperaccess.com/full/1972917.jpg"; 

    // // ✅ TIP 3: Add attributes (alt, width, height)
    // img.alt = "Sample Image";
    // img.width = 200;
    // img.height = 200;

    // // ✅ TIP 4: Apply inline style
    // img.style.border = "2px solid black";
    // img.style.borderRadius = "10px";

    // // ✅ TIP 5: Append image to container
    // document.getElementById("container").appendChild(img);






  
// Example: Create 3 images dynamically with JavaScript
// function createImages() {
//   const container = document.getElementById("grid"); // target your grid
//   container.innerHTML = ""; // clear old stuff

//   const imgSources = [
//     "https://static.vecteezy.com/system/resources/thumbnails/038/970/594/small_2x/ai-generated-chicken-biryani.jpg",
//     "https://thumbs.dreamstime.com/z/dum-nalli-14704594.jpg",
//     "https://images.unsplash.com/photo-1544025162-d76694265947"
//   ];

//   imgSources.forEach(src => {
//     const img = document.createElement("img");
//     img.src = src;
//     img.alt = "Menu item";
//     img.style.width = "200px";
//     img.style.margin = "10px";
//     img.style.borderRadius = "8px";
//     container.appendChild(img);
//   });
// }

// // run it
// createImages();





