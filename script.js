// Menu data
const ITEMS=[
{id:1,name:"Sourdough Loaf",cat:"Bread",price:650,e:"🍞"},
{id:2,name:"Milk Bread",cat:"Bread",price:280,e:"🥖"},
{id:3,name:"Butter Croissant",cat:"Pastries",price:220,e:"🥐"},
{id:4,name:"Chocolate Cake (1 kg)",cat:"Cakes",price:3200,e:"🍰"},
{id:5,name:"Vanilla Cupcake",cat:"Cakes",price:180,e:"🧁"},
{id:6,name:"Cinnamon Roll",cat:"Pastries",price:250,e:"🥮"},
{id:7,name:"Fish Bun",cat:"Bread",price:90,e:"🍔"},
{id:8,name:"Ribbon Cake (1 kg)",cat:"Cakes",price:2800,e:"🎂"}];
const money=n=>"Rs. "+n.toLocaleString("en-US");
// Cart stored in the browser (localStorage), with a safe fallback
let mem=[];
const getCart=()=>{try{return JSON.parse(localStorage.getItem("cart"))||[]}catch(e){return mem}};
const saveCart=c=>{mem=c;try{localStorage.setItem("cart",JSON.stringify(c))}catch(e){}updateBadge()};
const updateBadge=()=>{const b=document.getElementById("cartCount");if(b)b.textContent=getCart().reduce((s,i)=>s+i.qty,0)};
const total=c=>c.reduce((s,i)=>s+ITEMS.find(x=>x.id===i.id).price*i.qty,0);
function addToCart(id){const c=getCart(),f=c.find(i=>i.id===id);f?f.qty++:c.push({id,qty:1});saveCart(c)}
function card(i){return `<div class="card"><div class="emoji" aria-hidden="true">${i.e}</div><h3>${i.name}</h3><span class="tag">${i.cat}</span><span class="price">${money(i.price)}</span><button class="btn small" data-add="${i.id}">Add to cart</button></div>`}
document.addEventListener("click",e=>{const id=e.target.dataset.add;if(id){addToCart(+id);const b=e.target;b.textContent="Added";setTimeout(()=>b.textContent="Add to cart",900)}});
// Home: featured items
const feat=document.getElementById("featured");if(feat)feat.innerHTML=ITEMS.slice(0,4).map(card).join("");
// Menu: search + filter
const grid=document.getElementById("menuGrid");
function drawMenu(){const q=search.value.toLowerCase(),f=filter.value;
const list=ITEMS.filter(i=>(f==="All"||i.cat===f)&&i.name.toLowerCase().includes(q));
grid.innerHTML=list.map(card).join("");noResult.hidden=list.length>0}
if(grid){search.oninput=drawMenu;filter.onchange=drawMenu;drawMenu()}
// Cart page
const box=document.getElementById("cartBox");
function drawCart(){const c=getCart();
if(!c.length){box.innerHTML='<p>Your cart is empty. <a href="menu.html">Add something from the menu.</a></p>';return}
box.innerHTML=`<table><tr><th>Item</th><th>Price</th><th>Quantity</th><th>Subtotal</th><th></th></tr>${c.map(i=>{const p=ITEMS.find(x=>x.id===i.id);
return `<tr><td>${p.name}</td><td>${money(p.price)}</td><td><span class="qty"><button data-d="${i.id}" aria-label="Decrease">-</button>${i.qty}<button data-u="${i.id}" aria-label="Increase">+</button></span></td><td>${money(p.price*i.qty)}</td><td><button class="btn small light" data-r="${i.id}">Remove</button></td></tr>`}).join("")}</table>
<p class="total">Total: ${money(total(c))}</p><div class="actions"><button class="btn light" id="clearBtn">Clear cart</button><a class="btn" href="order.html">Continue to order</a></div>`}
if(box){drawCart();box.addEventListener("click",e=>{const t=e.target.dataset;let c=getCart();
if(t.u)c.find(i=>i.id==t.u).qty++;
if(t.d){const i=c.find(i=>i.id==t.d);i.qty--;if(i.qty<1)c=c.filter(x=>x!==i)}
if(t.r)c=c.filter(i=>i.id!=t.r);
if(e.target.id==="clearBtn")c=[];
if(t.u||t.d||t.r||e.target.id==="clearBtn"){saveCart(c);drawCart()}})}
// Order page
const form=document.getElementById("orderForm");
if(form){const c=getCart(),s=document.getElementById("orderSummary");
s.innerHTML=c.length?`<strong>Order summary</strong><br>${c.map(i=>`${ITEMS.find(x=>x.id===i.id).name} x ${i.qty}`).join("<br>")}<br><strong>Total: ${money(total(c))}</strong>`:'Your cart is empty. <a href="menu.html">Choose items first.</a>';
date.min=new Date().toISOString().split("T")[0];
form.onsubmit=e=>{e.preventDefault();const err=formErr;err.textContent="";
if(!getCart().length)return err.textContent="Add at least one item to the cart before ordering.";
if(name.value.trim().length<3)return err.textContent="Enter your full name (at least 3 letters).";
if(!/^0\d{9}$/.test(phone.value.trim()))return err.textContent="Enter a 10-digit phone number starting with 0.";
if(address.value.trim().length<8)return err.textContent="Enter your full delivery address.";
if(!date.value)return err.textContent="Choose a delivery date.";
const ref="GC"+Math.floor(1000+Math.random()*9000);
form.hidden=true;s.hidden=true;thanks.hidden=false;
thanks.innerHTML=`<h2>Order confirmed</h2><p>Thank you, ${name.value.trim()}. Your order number is <strong>${ref}</strong>. We will deliver on ${date.value} and call ${phone.value.trim()} to confirm.</p><a class="btn" href="index.html">Back to home</a>`;
saveCart([])}}
// Contact page
const cf=document.getElementById("contactForm");
if(cf)cf.onsubmit=e=>{e.preventDefault();cErr.textContent="";cOk.hidden=true;
if(cName.value.trim().length<2)return cErr.textContent="Enter your name.";
if(!/^\S+@\S+\.\S+$/.test(cEmail.value))return cErr.textContent="Enter a valid email address.";
if(cMsg.value.trim().length<5)return cErr.textContent="Write a short message.";
cOk.hidden=false;cf.reset()};
updateBadge();
