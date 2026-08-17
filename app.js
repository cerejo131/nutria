const products = [
  {id:1, name:"Bowl Tropical", restaurant:"Verde & Grão", category:"Bowls", price:19.90, rating:4.9, time:28, calories:430, tags:["Fit","Mais pedido"], desc:"Arroz integral, frango grelhado, manga, cenoura, folhas e molho de iogurte.", image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=82", badge:"-10%"},
  {id:2, name:"Salmão Crocante", restaurant:"Maré Fit", category:"Saudável", price:27.90, rating:4.8, time:32, calories:510, tags:["Proteína","Leve"], desc:"Salmão assado, batata rústica, brócolis e molho cítrico da casa.", image:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=82", badge:"Mais pedido"},
  {id:3, name:"Frango Teriyaki", restaurant:"Nori Kitchen", category:"Asiática", price:22.90, rating:4.8, time:25, calories:560, tags:["Popular","Arroz"], desc:"Frango grelhado ao teriyaki, arroz japonês, legumes e gergelim.", image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=82", badge:"Novo"},
  {id:4, name:"Smoothie Verde", restaurant:"Bendito Suco", category:"Bebidas", price:12.90, rating:4.7, time:18, calories:180, tags:["Vegano","Gelado"], desc:"Abacaxi, couve, limão, gengibre e água de coco batidos na hora.", image:"https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=900&q=82", badge:"-15%"},
  {id:5, name:"Pasta Cremosa", restaurant:"Casa da Massa", category:"Massas", price:18.90, rating:4.7, time:30, calories:590, tags:["Conforto","Popular"], desc:"Penne ao molho cremoso de tomate, parmesão e manjericão fresco.", image:"https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=900&q=82", badge:"Top"},
  {id:6, name:"Açaí Crunch", restaurant:"Açaí do Bairro", category:"Doces", price:16.90, rating:4.9, time:20, calories:360, tags:["Açaí","Gelado"], desc:"Açaí cremoso, banana, morango, granola crocante e leite em pó.", image:"https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=900&q=82", badge:"Favorito"},
  {id:7, name:"Wrap de Frango", restaurant:"Leve & Vai", category:"Lanches", price:15.90, rating:4.6, time:22, calories:390, tags:["Proteína","Rápido"], desc:"Tortilha integral, frango, alface, tomate, queijo e molho especial.", image:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=82", badge:"Oferta"},
  {id:8, name:"Panqueca de Banana", restaurant:"Café da Praça", category:"Café", price:14.90, rating:4.8, time:24, calories:340, tags:["Café","Doce"], desc:"Panquecas de banana com canela, mel e frutas frescas.", image:"https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=82", badge:"Queridinho"},
  {id:9, name:"Bowl Vegano", restaurant:"Verde & Grão", category:"Vegano", price:21.90, rating:4.9, time:29, calories:410, tags:["Vegano","Leve"], desc:"Quinoa, grão-de-bico, abacate, tomate, folhas e molho tahine.", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=82", badge:"Vegano"}
];

const categories = [
  ["🍽️","Todos","Tudo"],["🥗","Saudável","48 opções"],["🍔","Lanches","32 opções"],["🥙","Bowls","24 opções"],
  ["🍝","Massas","18 opções"],["🥤","Bebidas","27 opções"],["🍰","Doces","21 opções"],["🌱","Vegano","16 opções"]
];

let cart = JSON.parse(localStorage.getItem("nutria-cart") || "[]");
let currentCategory = "Todos";
let currentProduct = null;
let couponApplied = false;

const $ = s => document.querySelector(s);
const money = n => n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const saveCart = () => localStorage.setItem("nutria-cart", JSON.stringify(cart));

function renderCategories(){
  $("#categoryRow").innerHTML = categories.map(([emoji,name,count]) =>
    `<button class="category ${currentCategory===name?"active":""}" data-category="${name}">
      <span class="emoji">${emoji}</span><strong>${name}</strong><small>${count}</small>
    </button>`).join("");
  document.querySelectorAll(".category").forEach(b=>b.onclick=()=>{currentCategory=b.dataset.category;renderCategories();renderProducts();});
}

function renderProducts(){
  const q = $("#searchInput").value.trim().toLowerCase();
  let list = products.filter(p => {
    const matchesCat = currentCategory==="Todos" || p.category===currentCategory || p.tags.includes(currentCategory);
    const hay = `${p.name} ${p.restaurant} ${p.category} ${p.tags.join(" ")}`.toLowerCase();
    return matchesCat && (!q || hay.includes(q));
  });
  const sort = $("#sortSelect").value;
  if(sort==="rating") list.sort((a,b)=>b.rating-a.rating);
  if(sort==="price") list.sort((a,b)=>a.price-b.price);
  if(sort==="delivery") list.sort((a,b)=>a.time-b.time);

  $("#restaurantGrid").innerHTML = list.map(p => `
    <article class="restaurant-card" data-id="${p.id}">
      <div class="card-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="badge">${p.badge}</span>
        <button class="heart" aria-label="Favoritar" onclick="event.stopPropagation(); toggleFavorite(this)">♡</button>
      </div>
      <div class="card-body">
        <div class="card-top"><h3>${p.name}</h3><span class="rating">★ ${p.rating}</span></div>
        <p>${p.restaurant} · ${p.category}</p>
        <div class="card-tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
        <div class="card-meta"><span>⏱ ${p.time} min</span><span><b>${money(p.price)}</b></span></div>
      </div>
    </article>`).join("");

  document.querySelectorAll(".restaurant-card").forEach(card=>card.onclick=()=>openProduct(+card.dataset.id));
  $("#emptyState").classList.toggle("hidden", list.length!==0);
}

function openProduct(id){
  const p = products.find(x=>x.id===id); currentProduct=p;
  $("#modalImage").src=p.image; $("#modalImage").alt=p.name;
  $("#modalCategory").textContent=p.category; $("#modalTitle").textContent=p.name;
  $("#modalDescription").textContent=p.desc; $("#modalCalories").textContent=p.calories;
  $("#modalTime").textContent=`${p.time} min`; $("#modalPrice").textContent=money(p.price);
  openModal("productModal");
}

function addToCart(productId, qty=1){
  const p=products.find(x=>x.id===productId);
  const existing=cart.find(x=>x.id===productId);
  if(existing) existing.qty+=qty; else cart.push({...p,qty});
  saveCart(); renderCart(); updateCartCount(); toast(`${p.name} foi adicionado à cesta!`);
}

function updateCartCount(){
  $("#cartCount").textContent=cart.reduce((sum,x)=>sum+x.qty,0);
}

function renderCart(){
  const box=$("#cartItems");
  if(!cart.length){box.innerHTML=`<div class="empty-cart"><div>🛒</div><h3>Sua cesta está vazia</h3><p>Escolha alguma coisa gostosa para começar.</p></div>`}
  else box.innerHTML=cart.map(item=>`
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div><h4>${item.name}</h4><small>${item.restaurant}</small>
        <div class="qty"><button onclick="changeQty(${item.id},-1)">−</button><span>${item.qty}</span><button onclick="changeQty(${item.id},1)">+</button></div>
      </div><span class="item-price">${money(item.price*item.qty)}</span>
    </div>`).join("");
  const subtotal=cart.reduce((s,x)=>s+x.price*x.qty,0);
  const delivery=cart.length ? (subtotal>=35?0:4.90) : 0;
  const discount=couponApplied ? Math.min(10,subtotal) : 0;
  $("#subtotal").textContent=money(subtotal-discount);
  $("#deliveryFee").textContent=delivery===0 && cart.length ? "Grátis" : money(delivery);
  $("#total").textContent=money(Math.max(0,subtotal-discount+delivery));
  $("#checkoutTotal").textContent=money(Math.max(0,subtotal-discount+delivery));
}
function changeQty(id,delta){
  const item=cart.find(x=>x.id===id); if(!item)return;
  item.qty+=delta; if(item.qty<=0) cart=cart.filter(x=>x.id!==id);
  saveCart(); renderCart(); updateCartCount();
}
function toggleFavorite(btn){btn.textContent=btn.textContent==="♡"?"♥":"♡";toast(btn.textContent==="♥"?"Adicionado aos favoritos":"Removido dos favoritos");}

function openCart(){ $("#cartDrawer").classList.add("open");$("#overlay").classList.add("show");renderCart(); }
function closeCart(){ $("#cartDrawer").classList.remove("open");$("#overlay").classList.remove("show"); }
function openModal(id){ $("#"+id).classList.add("show");$("#overlay").classList.add("show"); }
function closeModal(id){ $("#"+id).classList.remove("show"); if(!$("#productModal").classList.contains("show")&&!$("#loginModal").classList.contains("show")&&!$("#checkoutModal").classList.contains("show"))$("#overlay").classList.remove("show"); }
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.__toast);window.__toast=setTimeout(()=>t.classList.remove("show"),2200);}

document.addEventListener("DOMContentLoaded",()=>{
  renderCategories();renderProducts();renderCart();updateCartCount();
  $("#searchInput").addEventListener("input",renderProducts);
  $("#sortSelect").addEventListener("change",renderProducts);
  $("#cartBtn").onclick=openCart; $("#closeCart").onclick=closeCart; $("#overlay").onclick=closeCart;
  $("#modalAdd").onclick=()=>{addToCart(currentProduct.id);closeModal("productModal");};
  $("#loginBtn").onclick=()=>openModal("loginModal");
  $("#addressBtn").onclick=()=>toast("Modo demonstração: endereço selecionado com sucesso!");
  $("#locationHeroBtn").onclick=()=>toast("Mostrando os restaurantes mais próximos de você.");
  $("#showAllOffers").onclick=()=>{currentCategory="Todos";$("#searchInput").value="";renderCategories();renderProducts();document.querySelector("#restaurants").scrollIntoView({behavior:"smooth"});};
  $("#copyCoupon").onclick=()=>{navigator.clipboard?.writeText("BEMVINDO10");toast("Cupom BEMVINDO10 copiado!");};
  $("#applyCoupon").onclick=()=>{
    const value=$("#couponInput").value.trim().toUpperCase();
    if(value==="BEMVINDO10"){couponApplied=true;renderCart();toast("Cupom aplicado: R$ 10 OFF");}
    else toast("Cupom inválido. Tente BEMVINDO10.");
  };
  $("#checkoutBtn").onclick=()=>{
    if(!cart.length){toast("Sua cesta está vazia.");return;}
    openModal("checkoutModal");
  };
  $("#confirmOrder").onclick=()=>{
    closeModal("checkoutModal");cart=[];couponApplied=false;saveCart();renderCart();updateCartCount();
    toast("Pedido confirmado! Você receberá atualizações em breve. 🎉");
    setTimeout(()=>toast("Obrigado por pedir na Nutria!"),2400);
  };
  document.querySelectorAll(".modal-close").forEach(b=>b.onclick=()=>closeModal(b.dataset.close));
  document.addEventListener("keydown",e=>{
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#searchInput").focus();}
    if(e.key==="Escape"){closeCart();document.querySelectorAll(".modal.show").forEach(m=>closeModal(m.id));}
  });
});
