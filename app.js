"use strict";
/* AutoVista Motors — front-end application.
   Accounts, favourites, bookings and enquiries live in the browser
   (localStorage). Passwords are stored only as salted SHA-256 hashes. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>"$"+Math.round(n).toLocaleString("en-US");
const store={get(k,d){try{const v=localStorage.getItem("av_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem("av_"+k,JSON.stringify(v))}};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const VEHICLES=[
{id:1,make:"Vantara",model:"Ridge X5",year:2025,price:46900,body:"SUV",fuel:"Petrol",trans:"8-speed auto",miles:12,color:"Glacier White",seats:5,engine:"2.0L turbo",hp:255,mpg:"29 mpg",cond:"New",img:"116675.jpg",badge:"New arrival",desc:"A composed family SUV with a panoramic roof, adaptive cruise and a cabin trimmed in open-pore ash. One owner from new, full AutoVista service history."},
{id:2,make:"Kestrel",model:"S450",year:2024,price:38750,body:"Sedan",fuel:"Petrol",trans:"8-speed auto",miles:9840,color:"Portimao Blue",seats:5,engine:"2.0L turbo",hp:255,mpg:"35 mpg",cond:"Certified",img:"170811.jpg",badge:"Certified",desc:"Certified pre-owned executive sedan with heated leather, Harman audio and balance of factory warranty to 2028."},
{id:3,make:"Aurelion",model:"GT-R Coupe",year:2025,price:118500,body:"Coupe",fuel:"Petrol",trans:"7-speed DCT",miles:8,color:"Selenite Grey",seats:2,engine:"4.0L V8 biturbo",hp:577,mpg:"18 mpg",cond:"New",img:"112460.jpg",badge:"Performance",desc:"Hand-built V8 grand tourer with rear-axle steering, carbon-ceramic brakes and a 0–60 time of 3.5 seconds."},
{id:4,make:"Aurelion",model:"Solace Roadster",year:2024,price:86200,body:"Convertible",fuel:"Petrol",trans:"9-speed auto",miles:6210,color:"Polar White",seats:2,engine:"3.0L turbo I6",hp:382,mpg:"24 mpg",cond:"Certified",img:"136872.jpg",badge:"",desc:"Open-top motoring with a folding hard top, air scarf neck heating and ventilated seats. Summer-ready and freshly serviced."},
{id:5,make:"Nordvik",model:"Trailhawk 4x4",year:2025,price:92400,body:"SUV",fuel:"Diesel",trans:"9-speed auto",miles:15,color:"Solar Orange",seats:5,engine:"3.0L diesel I6",hp:330,mpg:"23 mpg",cond:"New",img:"164654.jpg",badge:"4x4",desc:"The go-anywhere flagship: three locking differentials, 700mm wading depth and a hand-finished interior."},
{id:6,make:"Aurelion",model:"Veloce S",year:2023,price:74900,body:"Coupe",fuel:"Petrol",trans:"7-speed DCT",miles:11230,color:"Rosso Red",seats:2,engine:"2.9L V6 biturbo",hp:505,mpg:"21 mpg",cond:"Used",img:"210019.jpg",badge:"Price drop",desc:"Mid-engined Italian-style sports coupe with carbon tub, launch control and a soundtrack you will never tire of."},
{id:7,make:"Aurelion",model:"Tempesta V10",year:2025,price:249000,body:"Coupe",fuel:"Petrol",trans:"7-speed DCT",miles:5,color:"Verde Mantis",seats:2,engine:"5.2L V10",hp:640,mpg:"15 mpg",cond:"New",img:"2127733.jpg",badge:"Showroom star",desc:"Naturally aspirated V10, all-wheel drive and active aerodynamics. The centrepiece of our performance hall."},
{id:8,make:"Kestrel",model:"S520 Gran Coupe",year:2024,price:52300,body:"Coupe",fuel:"Hybrid",trans:"8-speed auto",miles:7415,color:"San Marino Blue",seats:4,engine:"3.0L I6 hybrid",hp:382,mpg:"32 mpg",cond:"Certified",img:"244206.jpg",badge:"",desc:"Four-door coupe elegance with mild-hybrid efficiency, laser headlights and a Meridian sound system."},
{id:9,make:"Vantara",model:"Ridge X7",year:2024,price:54600,body:"SUV",fuel:"Hybrid",trans:"CVT",miles:13280,color:"Onyx Black",seats:7,engine:"2.4L hybrid",hp:326,mpg:"36 mpg",cond:"Certified",img:"2676096.jpg",badge:"7 seats",desc:"Seven-seat family flagship with captain chairs, tri-zone climate and a 2,500kg towing capacity."},
{id:10,make:"Vantara",model:"CrossTrail",year:2025,price:41250,body:"SUV",fuel:"Petrol",trans:"8-speed auto",miles:9,color:"Abyss Black",seats:5,engine:"2.5L turbo",hp:277,mpg:"28 mpg",cond:"New",img:"2920064.jpg",badge:"",desc:"All-weather confidence with torque-vectoring AWD, hill descent control and a 12.3-inch digital cockpit."},
{id:11,make:"Nordvik",model:"Tourer Estate",year:2024,price:47800,body:"Wagon",fuel:"Diesel",trans:"8-speed auto",miles:10260,color:"Sepang Blue",seats:5,engine:"3.0L diesel V6",hp:286,mpg:"38 mpg",cond:"Certified",img:"1035108.jpg",badge:"",desc:"The thinking driver's estate: 640 litres of boot, air suspension and effortless long-distance pace."},
{id:12,make:"Kestrel",model:"S380",year:2023,price:33900,body:"Sedan",fuel:"Petrol",trans:"8-speed auto",miles:18940,color:"Alpine White",seats:5,engine:"2.0L turbo",hp:184,mpg:"38 mpg",cond:"Used",img:"100656.jpg",badge:"Great value",desc:"A beautifully kept executive saloon with parking assistant, ambient lighting and two keys."},
{id:13,make:"Solace",model:"City Hatch",year:2025,price:21450,body:"Hatchback",fuel:"Petrol",trans:"7-speed DCT",miles:11,color:"Elbaite Blue",seats:5,engine:"1.3L turbo",hp:163,mpg:"44 mpg",cond:"New",img:"810357.jpg",badge:"First car pick",desc:"Premium compact hatch with reversing camera, smartphone mirroring and 5-star safety rating."},
{id:14,make:"Kestrel",model:"Stallion GT",year:2024,price:44700,body:"Coupe",fuel:"Petrol",trans:"6-speed manual",miles:4980,color:"Race Red",seats:4,engine:"5.0L V8",hp:486,mpg:"19 mpg",cond:"Certified",img:"544542.jpg",badge:"V8 manual",desc:"American muscle with a proper manual gearbox, line-lock and active exhaust. Pure theatre."},
{id:15,make:"Kestrel",model:"S450 xDrive",year:2022,price:29850,body:"Sedan",fuel:"Diesel",trans:"8-speed auto",miles:27410,color:"Mineral White",seats:5,engine:"2.0L diesel",hp:190,mpg:"47 mpg",cond:"Used",img:"707046.jpg",badge:"",desc:"All-wheel-drive diesel saloon that shrugs off winter roads and returns superb economy."},
{id:16,make:"Kestrel",model:"Stallion R/T",year:2023,price:39600,body:"Coupe",fuel:"Petrol",trans:"8-speed auto",miles:14120,color:"White Knuckle",seats:5,engine:"5.7L V8 HEMI",hp:375,mpg:"18 mpg",cond:"Used",img:"733745.jpg",badge:"",desc:"Retro-styled muscle coupe with launch control, heated and ventilated seats and a sunroof."},
{id:17,make:"Aurelion",model:"Nightfall",year:2024,price:68300,body:"Coupe",fuel:"Petrol",trans:"6-speed manual",miles:8360,color:"Magnetic Black",seats:2,engine:"3.0L V6 biturbo",hp:400,mpg:"22 mpg",cond:"Certified",img:"919073.jpg",badge:"",desc:"Twin-turbo V6 sports coupe with mechanical limited-slip differential and Recaro seats."},
{id:18,make:"Heritage",model:"Beetle Classic",year:1967,price:28500,body:"Classic",fuel:"Petrol",trans:"4-speed manual",miles:61200,color:"Tangerine",seats:4,engine:"1.5L flat-4",hp:53,mpg:"28 mpg",cond:"Classic",img:"1209774.jpg",badge:"Heritage",desc:"A lovingly restored 1967 icon in Tangerine over cream. Matching numbers, photographic restoration file."},
{id:19,make:"Heritage",model:"Windsor Roadster",year:1962,price:57900,body:"Classic",fuel:"Petrol",trans:"4-speed manual",miles:43800,color:"Signal Red",seats:2,engine:"1.8L I4",hp:95,mpg:"26 mpg",cond:"Classic",img:"627678.jpg",badge:"Heritage",desc:"British-style open roadster with wire wheels, overdrive and a heritage certificate. Summer evenings, sorted."},
{id:20,make:"Heritage",model:"Alpine Coupe",year:1971,price:46200,body:"Classic",fuel:"Petrol",trans:"5-speed manual",miles:52900,color:"Bleu Alpine",seats:2,engine:"1.6L I4",hp:125,mpg:"27 mpg",cond:"Classic",img:"1592384.jpg",badge:"Heritage",desc:"Rally-bred featherweight coupe in period Bleu. Recent engine rebuild with invoices on file."},
{id:21,make:"Aurelion",model:"GT Coupe",year:2023,price:97800,body:"Coupe",fuel:"Petrol",trans:"7-speed DCT",miles:9870,color:"Graphite Grey",seats:2,engine:"4.0L V8 biturbo",hp:523,mpg:"19 mpg",cond:"Used",img:"241316.jpg",badge:"",desc:"Front-mid V8 GT with rear transaxle balance, Burmester audio and track package."},
{id:22,make:"Aurelion",model:"GT Black Series",year:2025,price:164000,body:"Coupe",fuel:"Petrol",trans:"7-speed DCT",miles:6,color:"Solarbeam Red",seats:2,engine:"4.0L V8 biturbo",hp:720,mpg:"16 mpg",cond:"New",img:"3729464.jpg",badge:"Limited",desc:"The most powerful Aurelion ever built: flat-plane crank V8, carbon aero and GT3-derived suspension."},
{id:23,make:"Aurelion",model:"Corvair Z06",year:2024,price:112400,body:"Coupe",fuel:"Petrol",trans:"8-speed DCT",miles:3640,color:"Shark Grey",seats:2,engine:"5.5L flat-plane V8",hp:670,mpg:"17 mpg",cond:"Certified",img:"358070.jpg",badge:"",desc:"Mid-engined supercar with an 8,600rpm redline and carbon-fibre wheels. Collector kept."},
{id:24,make:"Aurelion",model:"Sovereign L",year:2025,price:189000,body:"Sedan",fuel:"Petrol",trans:"8-speed auto",miles:4,color:"Arctic White",seats:4,engine:"6.75L V12",hp:563,mpg:"14 mpg",cond:"New",img:"3764984.jpg",badge:"Chauffeur spec",desc:"Hand-built luxury limousine with starlight headliner, rear theatre seating and self-levelling air ride."},
{id:25,make:"Kestrel",model:"S600",year:2024,price:61200,body:"Sedan",fuel:"Hybrid",trans:"9-speed auto",miles:8120,color:"Obsidian Black",seats:5,engine:"3.0L I6 hybrid",hp:429,mpg:"30 mpg",cond:"Certified",img:"3786091.jpg",badge:"",desc:"Flagship saloon with rear-axle steering, executive rear seats and digital light technology."},
{id:26,make:"Kestrel",model:"RS Avant",year:2024,price:83500,body:"Wagon",fuel:"Petrol",trans:"8-speed auto",miles:6950,color:"Tango Red",seats:5,engine:"4.0L V8 biturbo",hp:591,mpg:"20 mpg",cond:"Certified",img:"1545743.jpg",badge:"Super estate",desc:"591hp family estate with quattro all-wheel drive and a 0–60 sprint of 3.6 seconds."}
];
const FEATURES=["Adaptive cruise control","Heated seats","Reversing camera","Apple CarPlay & Android Auto","Blind-spot monitoring","Keyless entry & start","Dual-zone climate control","LED matrix headlights","Parking sensors front & rear","Wireless phone charging","Lane-keep assist","Power tailgate"];
const byId=id=>VEHICLES.find(v=>v.id===+id);
const monthly=(price,dep=price*0.15,apr=7.9,months=60)=>{const p=Math.max(price-dep,0),r=apr/100/12;return r?p*r/(1-Math.pow(1+r,-months)):p/months};

/* ---------- toast / modal ---------- */
function toast(msg,bad){const t=document.createElement("div");t.className="toast-msg"+(bad?" bad":"");t.textContent=msg;$("#toast").appendChild(t);setTimeout(()=>t.remove(),4200)}
function openModal(html){$("#modal-box").innerHTML='<button class="icon-btn x" onclick="closeModal()" aria-label="Close">✕</button>'+html;$("#modal").classList.add("open")}
function closeModal(){$("#modal").classList.remove("open")}

/* ---------- auth ---------- */
async function hashPw(pw,salt){const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+"::"+pw));return[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}
const users=()=>store.get("users",[]), session=()=>store.get("session",null);
const me=()=>{const s=session();return s?users().find(u=>u.email===s):null};
function requireLogin(next){if(me())return true;toast("Please sign in to continue.",true);location.href="login.html?next="+encodeURIComponent(next||location.pathname.split("/").pop());return false}

/* ---------- header / footer ---------- */
function chrome(){
 const page=document.body.dataset.page||"";
 const link=(href,label)=>`<a href="${href}" class="${page===href.replace(".html","")?"on":""}">${label}</a>`;
 const favs=store.get("favs",[]).length, u=me();
 $("#site-header").innerHTML=`
 <div class="topbar"><div class="wrap"><span>📍 480 Meridian Avenue, Austin, TX · Open today 9:00–20:00</span><span>Sales <a href="tel:+15125550184">(512) 555-0184</a> · Service <a href="tel:+15125550192">(512) 555-0192</a></span></div></div>
 <header class="site"><div class="wrap nav">
  <a class="logo" href="index.html"><span class="mark">◆</span><span>AutoVista<small>MOTORS</small></span></a>
  <nav id="mainnav">${link("inventory.html","Inventory")}${link("finance.html","Finance")}${link("tradein.html","Trade-In")}${link("service.html","Service")}${link("about.html","About")}${link("contact.html","Contact")}</nav>
  <div class="acts">
   <button class="icon-btn" id="theme-btn" title="Toggle theme" aria-label="Toggle theme">${document.body.classList.contains("light")?"🌙":"☀️"}</button>
   <a class="icon-btn" href="dashboard.html#favourites" title="Saved cars" style="display:grid;place-items:center">♥${favs?`<span class="n">${favs}</span>`:""}</a>
   ${u?`<a class="btn small" href="dashboard.html">${esc(u.name.split(" ")[0])} ▸</a>`:`<a class="btn ghost small" href="login.html">Sign in</a><a class="btn small" href="signup.html">Create account</a>`}
   <button class="icon-btn burger" id="burger" aria-label="Menu">☰</button>
  </div></div></header>`;
 $("#burger").onclick=()=>$("#mainnav").classList.toggle("open");
 $("#theme-btn").onclick=()=>{document.body.classList.toggle("light");store.set("theme",document.body.classList.contains("light")?"light":"dark");chrome()};
 $("#site-footer").innerHTML=`
 <footer class="site"><div class="wrap">
  <div class="foot">
   <div><a class="logo" href="index.html" style="color:#fff"><span class="mark">◆</span><span>AutoVista<small>MOTORS</small></span></a>
   <p style="margin-top:1rem">Family-owned since 1998. New, certified and heritage cars with transparent pricing, in-house finance and a workshop that treats your car like our own.</p></div>
   <div><h4>Shop</h4><a href="inventory.html">All inventory</a><a href="inventory.html?cond=New">New cars</a><a href="inventory.html?cond=Certified">Certified pre-owned</a><a href="inventory.html?body=Classic">Heritage collection</a><a href="finance.html">Finance calculator</a></div>
   <div><h4>Ownership</h4><a href="service.html">Book a service</a><a href="tradein.html">Value your trade-in</a><a href="faq.html">FAQ</a><a href="about.html">About us</a><a href="contact.html">Contact & directions</a></div>
   <div><h4>New arrivals, first</h4><p>One email a week with fresh stock and price drops. No spam.</p>
   <form class="news" id="news-form" style="margin-top:.8rem"><input type="email" required placeholder="you@email.com" aria-label="Email"><button class="btn small" type="submit">Join</button></form></div>
  </div>
  <div class="foot-bot"><span>© ${new Date().getFullYear()} AutoVista Motors · 480 Meridian Avenue, Austin, TX 78701 · Dealer licence TX-88412</span><span>Prices exclude tax & registration. Finance subject to status.</span></div>
 </div></footer>`;
 $("#news-form").onsubmit=e=>{e.preventDefault();const em=e.target.querySelector("input").value.trim();const list=store.get("newsletter",[]);if(!list.includes(em))list.push(em);store.set("newsletter",list);e.target.reset();toast("You're on the list — fresh arrivals every Friday.")};
 const tray=document.createElement("div");tray.className="tray";tray.id="cmp-tray";document.body.appendChild(tray);renderTray();
}
if(store.get("theme","dark")==="light")document.body.classList.add("light");

/* ---------- vehicle cards / favourites / compare ---------- */
const favs=()=>store.get("favs",[]), compare=()=>store.get("compare",[]);
function carCard(v){
 const fav=favs().includes(v.id), cmp=compare().includes(v.id);
 return `<article class="car">
  <div class="ph"><a href="vehicle.html?id=${v.id}"><img src="images/${v.img}" alt="${v.year} ${v.make} ${v.model}" loading="lazy"></a>
  ${v.badge?`<span class="badge">${v.badge}</span>`:""}
  <button class="fav ${fav?"on":""}" onclick="toggleFav(${v.id},this)" aria-label="Save car">${fav?"♥":"♡"}</button></div>
  <div class="bd">
   <div><span class="chip">${v.cond}</span> <span style="color:var(--mut);font-size:.85rem">${v.color}</span>
   <h3 style="margin-top:.35rem"><a href="vehicle.html?id=${v.id}">${v.year} ${v.make} ${v.model}</a></h3></div>
   <div class="specs"><span>🛣 ${v.miles.toLocaleString()} mi</span><span>⛽ ${v.fuel}</span><span>⚙ ${v.trans}</span><span>💺 ${v.seats} seats</span></div>
   <div class="price-row"><span class="price">${money(v.price)}</span><span class="mo">${money(monthly(v.price))}/mo est.</span></div>
   <div class="row"><a class="btn small" href="vehicle.html?id=${v.id}">View car</a><button class="btn ghost small" onclick="testDrive(${v.id})">Test drive</button></div>
   <label class="cmp-check"><input type="checkbox" ${cmp?"checked":""} onchange="toggleCompare(${v.id},this.checked)"> Add to compare</label>
  </div></article>`;
}
function toggleFav(id,btn){let f=favs();const on=f.includes(id);f=on?f.filter(x=>x!==id):[...f,id];store.set("favs",f);if(btn){btn.classList.toggle("on",!on);btn.textContent=!on?"♥":"♡"}toast(on?"Removed from saved cars.":"Saved to your garage ♥");chromeRefreshCounts()}
function chromeRefreshCounts(){const p=document.body.dataset.page;if(p==="dashboard")initDashboard()}
function toggleCompare(id,on){let c=compare();if(on&&c.length>=3){toast("Compare up to 3 cars at a time.",true);event.target.checked=false;return}c=on?[...c,id]:c.filter(x=>x!==id);store.set("compare",c);renderTray()}
function renderTray(){const t=$("#cmp-tray");if(!t)return;const c=compare();t.classList.toggle("show",c.length>0);
 t.innerHTML=`<span><b>${c.length}</b> car${c.length>1?"s":""} to compare</span><button class="btn small" ${c.length<2?"disabled":""} onclick="showCompare()">Compare now</button><button class="btn ghost small" onclick="store.set('compare',[]);renderTray();location.reload()">Clear</button>`}
function showCompare(){const c=compare().map(byId);const row=(label,f)=>`<tr><th>${label}</th>${c.map(v=>`<td>${f(v)}</td>`).join("")}</tr>`;
 openModal(`<h2>Side by side</h2><div style="overflow:auto"><table>
 <tr><th></th>${c.map(v=>`<td><img src="images/${v.img}" style="height:110px;width:100%;object-fit:cover;border-radius:10px"><b>${v.year} ${v.make} ${v.model}</b></td>`).join("")}</tr>
 ${row("Price",v=>"<b style='color:var(--acc)'>"+money(v.price)+"</b>")}
 ${row("Est. monthly",v=>money(monthly(v.price))+"/mo")}
 ${row("Condition",v=>v.cond)}${row("Mileage",v=>v.miles.toLocaleString()+" mi")}
 ${row("Body",v=>v.body)}${row("Engine",v=>v.engine)}${row("Power",v=>v.hp+" hp")}
 ${row("Fuel / economy",v=>v.fuel+" · "+v.mpg)}${row("Gearbox",v=>v.trans)}${row("Seats",v=>v.seats)}
 <tr><th></th>${c.map(v=>`<td><a class="btn small" href="vehicle.html?id=${v.id}">View car</a></td>`).join("")}</tr>
 </table></div>`)}

/* ---------- test drive / enquiry ---------- */
function testDrive(id){const v=byId(id);const u=me();const today=new Date().toISOString().slice(0,10);
 openModal(`<span class="chip">Test drive</span><h2 style="margin:.5rem 0">${v.year} ${v.make} ${v.model}</h2>
 <p style="color:var(--mut);margin-bottom:1.2rem">45 minutes with a product specialist, your route or ours. Bring your driving licence — we'll handle the insurance.</p>
 <form id="td-form">
  <div class="field"><label>Your name</label><input name="name" required value="${esc(u?.name||"")}" placeholder="Full name"></div>
  <div class="field"><label>Phone</label><input name="phone" required pattern="[0-9+()\\- ]{7,}" placeholder="(512) 555-0100"></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
   <div class="field"><label>Date</label><input type="date" name="date" required min="${today}"></div>
   <div class="field"><label>Time</label><select name="time">${["09:30","11:00","13:00","15:00","17:30","19:00"].map(t=>`<option>${t}</option>`).join("")}</select></div>
  </div>
  <div class="field"><label>Where</label><select name="place"><option>At the showroom</option><option>Bring the car to me (within 15 miles)</option></select></div>
  <button class="btn" style="width:100%;justify-content:center">Book my test drive</button>
 </form>`);
 $("#td-form").onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
  const list=store.get("bookings",[]);list.unshift({id:Date.now(),type:"Test drive",car:`${v.year} ${v.make} ${v.model}`,carId:v.id,...d,status:"Confirmed"});
  store.set("bookings",list);closeModal();toast(`Test drive booked — ${d.date} at ${d.time}. See you then, ${d.name.split(" ")[0]}!`)};
}

/* ---------- pages ---------- */
function initHome(){
 $("#featured").innerHTML=[...VEHICLES].sort((a,b)=>b.price-a.price).slice(0,6).map(carCard).join("");
 $("#fresh").innerHTML=VEHICLES.filter(v=>v.year>=2025).slice(0,3).map(carCard).join("");
 $("#hero-search").onsubmit=e=>{e.preventDefault();const q=new FormData(e.target);location.href=`inventory.html?q=${encodeURIComponent(q.get("q"))}&body=${q.get("body")}&max=${q.get("max")}`};
 const c={n:VEHICLES.length};$("#stat-stock").textContent=c.n+" cars in stock";
}
function initInventory(){
 const p=new URLSearchParams(location.search);
 const bodies=[...new Set(VEHICLES.map(v=>v.body))], fuels=[...new Set(VEHICLES.map(v=>v.fuel))], conds=[...new Set(VEHICLES.map(v=>v.cond))];
 $("#f-body").innerHTML='<option value="">All body types</option>'+bodies.map(b=>`<option ${p.get("body")===b?"selected":""}>${b}</option>`).join("");
 $("#f-fuel").innerHTML='<option value="">All fuel types</option>'+fuels.map(b=>`<option>${b}</option>`).join("");
 $("#f-cond").innerHTML='<option value="">New & used</option>'+conds.map(b=>`<option ${p.get("cond")===b?"selected":""}>${b}</option>`).join("");
 if(p.get("q"))$("#f-q").value=p.get("q");
 if(p.get("max")){$("#f-max").value=p.get("max")}
 const run=()=>{
  const q=$("#f-q").value.toLowerCase(),body=$("#f-body").value,fuel=$("#f-fuel").value,cond=$("#f-cond").value,max=+$("#f-max").value,sort=$("#f-sort").value;
  $("#max-label").textContent=money(max);
  let list=VEHICLES.filter(v=>(!q||`${v.make} ${v.model} ${v.year} ${v.body} ${v.color}`.toLowerCase().includes(q))&&(!body||v.body===body)&&(!fuel||v.fuel===fuel)&&(!cond||v.cond===cond)&&v.price<=max);
  if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
  if(sort==="miles")list.sort((a,b)=>a.miles-b.miles);if(sort==="year")list.sort((a,b)=>b.year-a.year);
  $("#count").textContent=list.length+" car"+(list.length===1?"":"s")+" found";
  $("#results").innerHTML=list.length?list.map(carCard).join(""):`<div class="empty" style="grid-column:1/-1"><h3>No cars match those filters</h3><p>Try widening the budget or clearing a filter — new stock lands every week.</p><br><button class="btn" onclick="resetFilters()">Reset filters</button></div>`;
 };
 ["f-q","f-body","f-fuel","f-cond","f-max","f-sort"].forEach(id=>$("#"+id).addEventListener("input",run));
 window.resetFilters=()=>{$("#f-q").value="";$("#f-body").value="";$("#f-fuel").value="";$("#f-cond").value="";$("#f-max").value=260000;$("#f-sort").value="featured";run()};
 run();
}
function initVehicle(){
 const v=byId(new URLSearchParams(location.search).get("id"))||VEHICLES[0];
 document.title=`${v.year} ${v.make} ${v.model} — AutoVista Motors`;
 const gallery=[v.img,...VEHICLES.filter(x=>x.id!==v.id&&x.body===v.body).slice(0,3).map(x=>x.img)];
 const feats=FEATURES.filter((_,i)=>(i+v.id)%3!==0).slice(0,10);
 $("#detail").innerHTML=`
 <div class="gallery"><img class="main" id="g-main" src="images/${v.img}" alt="${v.year} ${v.make} ${v.model}">
  <div class="thumbs">${gallery.map((g,i)=>`<img src="images/${g}" class="${i===0?"on":""}" onclick="document.querySelector('#g-main').src=this.src;document.querySelectorAll('.thumbs img').forEach(t=>t.classList.remove('on'));this.classList.add('on')" alt="Photo ${i+1}">`).join("")}</div>
  <div class="panel" style="margin-top:1.4rem"><h3>About this car</h3><p style="color:var(--mut);margin:.6rem 0">${v.desc}</p>
  <p style="color:var(--mut)">Every AutoVista car passes a 172-point inspection, comes with a full history check, two keys and a minimum 12-month warranty. Reserve online with a fully refundable $250 deposit.</p>
  <h3 style="margin:1.2rem 0 .7rem">Features</h3><ul class="feat">${feats.map(f=>`<li>${f}</li>`).join("")}</ul></div>
 </div>
 <div>
  <span class="chip">${v.cond}</span> <span style="color:var(--mut)">Stock #AV-${String(v.id).padStart(4,"0")}</span>
  <h1 style="font-size:2.2rem;margin:.5rem 0">${v.year} ${v.make} ${v.model}</h1>
  <div class="price" style="font-size:2.2rem">${money(v.price)}</div>
  <p style="color:var(--mut)">or <b style="color:var(--ink)">${money(monthly(v.price))}/month</b> · 15% deposit · 60 months · 7.9% APR representative</p>
  <div class="panel" style="margin:1.3rem 0">
   ${[["Mileage",v.miles.toLocaleString()+" miles"],["Engine",v.engine+" · "+v.hp+" hp"],["Gearbox",v.trans],["Fuel / economy",v.fuel+" · "+v.mpg],["Body",v.body+" · "+v.seats+" seats"],["Colour",v.color],["Warranty",v.cond==="New"?"5 years / 100,000 mi":"12 months included"],["History","Clean title · no accidents"]].map(([k,val])=>`<div class="kv"><span>${k}</span><b>${val}</b></div>`).join("")}
  </div>
  <div style="display:grid;gap:.7rem">
   <button class="btn" style="justify-content:center" onclick="testDrive(${v.id})">Book a test drive</button>
   <button class="btn ghost" style="justify-content:center" onclick="reserveCar(${v.id})">Reserve for $250 (refundable)</button>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:.7rem">
    <button class="btn ghost" style="justify-content:center" onclick="toggleFav(${v.id});this.textContent=favs().includes(${v.id})?'♥ Saved':'♡ Save car'">${favs().includes(v.id)?"♥ Saved":"♡ Save car"}</button>
    <a class="btn ghost" style="justify-content:center" href="finance.html?price=${v.price}">Finance quote</a>
   </div>
   <a href="tel:+15125550184" style="text-align:center;font-weight:700;color:var(--acc)">Call sales: (512) 555-0184</a>
  </div>
  <form class="panel" id="enquiry" style="margin-top:1.4rem"><h3>Ask about this car</h3>
   <div class="field" style="margin-top:.9rem"><label>Your name</label><input name="name" required value="${esc(me()?.name||"")}"></div>
   <div class="field"><label>Email</label><input name="email" type="email" required value="${esc(me()?.email||"")}"></div>
   <div class="field"><label>Message</label><textarea name="msg" rows="3" required>Hi, is the ${v.year} ${v.make} ${v.model} still available? I'd like to know more about its history and warranty.</textarea></div>
   <button class="btn" style="width:100%;justify-content:center">Send enquiry</button>
   <p style="color:var(--mut);font-size:.85rem;margin-top:.6rem;text-align:center">We reply within one working hour, 7 days a week.</p>
  </form>
 </div>`;
 $("#enquiry").onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
  const list=store.get("enquiries",[]);list.unshift({id:Date.now(),car:`${v.year} ${v.make} ${v.model}`,...d,status:"Replied soon"});store.set("enquiries",list);
  e.target.reset();toast("Enquiry sent — a specialist will reply shortly.")};
 $("#similar").innerHTML=VEHICLES.filter(x=>x.id!==v.id&&(x.body===v.body||Math.abs(x.price-v.price)<15000)).slice(0,3).map(carCard).join("");
}
function reserveCar(id){const v=byId(id);if(!requireLogin("vehicle.html?id="+id))return;
 openModal(`<span class="chip">Reserve</span><h2 style="margin:.5rem 0">${v.year} ${v.make} ${v.model}</h2>
 <p style="color:var(--mut)">A refundable <b style="color:var(--ink)">$250</b> deposit takes this car off sale for 72 hours while you arrange finance, a part-exchange valuation or a viewing.</p>
 <div class="kv" style="margin-top:1rem"><span>Car price</span><b>${money(v.price)}</b></div>
 <div class="kv"><span>Deposit today</span><b>$250</b></div>
 <div class="kv"><span>Balance on collection</span><b>${money(v.price-250)}</b></div>
 <button class="btn" style="width:100%;justify-content:center;margin-top:1.2rem" onclick="confirmReserve(${v.id})">Confirm reservation</button>
 <p style="color:var(--mut);font-size:.85rem;text-align:center;margin-top:.6rem">No payment is taken in this step — our team confirms by phone first.</p>`)}
function confirmReserve(id){const v=byId(id);const list=store.get("bookings",[]);
 list.unshift({id:Date.now(),type:"Reservation",car:`${v.year} ${v.make} ${v.model}`,carId:v.id,date:new Date(Date.now()+72*3600e3).toISOString().slice(0,10),time:"72-hour hold",status:"Reserved"});
 store.set("bookings",list);closeModal();toast("Reserved! We'll call to confirm within the hour.")}
function initFinance(){
 const p=new URLSearchParams(location.search);if(p.get("price"))$("#c-price").value=p.get("price");
 const run=()=>{const price=+$("#c-price").value,dep=+$("#c-dep").value,apr=+$("#c-apr").value,mo=+$("#c-term").value;
  $("#c-price-l").textContent=money(price);$("#c-dep-l").textContent=money(dep);$("#c-apr-l").textContent=apr.toFixed(1)+"%";$("#c-term-l").textContent=mo+" months";
  const m=monthly(price,dep,apr,mo),total=dep+m*mo;
  $("#c-monthly").textContent=money(m);$("#c-loan").textContent=money(Math.max(price-dep,0));
  $("#c-interest").textContent=money(Math.max(total-price,0));$("#c-total").textContent=money(total);};
 ["c-price","c-dep","c-apr","c-term"].forEach(id=>$("#"+id).addEventListener("input",run));run();
 $("#prequal").onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
  const list=store.get("enquiries",[]);list.unshift({id:Date.now(),car:"Finance pre-qualification",...d,status:"In review"});store.set("enquiries",list);
  e.target.reset();toast("Pre-qualification received — no impact on your credit score.")};
}
function initTradein(){
 $("#ti-form").onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
  const age=2026-(+d.year),miles=+d.miles;
  let base={SUV:34000,Sedan:29000,Hatchback:21000,Coupe:38000,Wagon:27000,Convertible:42000,Classic:45000,Truck:36000}[d.body]||28000;
  let val=base*Math.pow(0.86,Math.max(age-1,0))-(miles>60000?(miles-60000)*0.06:0);
  val*= {Excellent:1.08,Good:1,Fair:0.88,Poor:0.72}[d.cond];
  val=Math.max(Math.round(val/50)*50,1200);
  const list=store.get("tradeins",[]);list.unshift({id:Date.now(),car:`${d.year} ${d.make} ${d.model}`,estimate:val,status:"Estimate sent"});store.set("tradeins",list);
  $("#ti-result").innerHTML=`<span class="chip">Your estimate</span><div class="big-num">${money(val-600)} – ${money(val+600)}</div>
   <p style="color:var(--mut)">For your ${d.year} ${esc(d.make)} ${esc(d.model)} (${(+d.miles).toLocaleString()} miles, ${d.cond.toLowerCase()} condition). Bring it in for a free 20-minute appraisal and we'll firm this up in writing — valid for 7 days, no obligation to buy from us.</p>
   <a class="btn" href="contact.html" style="margin-top:1rem">Book my appraisal</a>`;
  $("#ti-result").scrollIntoView({behavior:"smooth"});toast("Trade-in estimate ready.")};
}
function initService(){
 const today=new Date().toISOString().slice(0,10);$("#s-date").min=today;
 $("#service-form").onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
  const list=store.get("bookings",[]);list.unshift({id:Date.now(),type:"Service — "+d.service,car:d.car,date:d.date,time:d.time,status:"Confirmed"});store.set("bookings",list);
  e.target.reset();toast(`Service booked for ${d.date} at ${d.time}. Courtesy car reserved.`)};
}
function initContact(){$("#contact-form").onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
 const list=store.get("enquiries",[]);list.unshift({id:Date.now(),car:"General enquiry",...d,status:"Replied soon"});store.set("enquiries",list);
 e.target.reset();toast("Message sent — we'll get back to you today.")}}
function initFaq(){$$(".faq-q").forEach(q=>q.onclick=()=>q.parentElement.classList.toggle("open"))}

/* ---------- auth pages ---------- */
function initSignup(){$("#signup-form").onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
 if(d.password.length<8)return toast("Password must be at least 8 characters.",true);
 if(d.password!==d.confirm)return toast("Passwords don't match.",true);
 const list=users();if(list.some(u=>u.email===d.email.toLowerCase()))return toast("An account with that email already exists — try signing in.",true);
 const salt=Math.random().toString(36).slice(2,12);
 list.push({name:d.name,email:d.email.toLowerCase(),phone:d.phone,salt,hash:await hashPw(d.password,salt),joined:new Date().toISOString().slice(0,10)});
 store.set("users",list);store.set("session",d.email.toLowerCase());
 toast("Welcome to AutoVista, "+d.name.split(" ")[0]+"!");setTimeout(()=>location.href="dashboard.html",700)}}
function initLogin(){$("#login-form").onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
 const u=users().find(x=>x.email===d.email.toLowerCase());
 if(!u||await hashPw(d.password,u.salt)!==u.hash)return toast("Email or password doesn't match our records.",true);
 store.set("session",u.email);toast("Welcome back, "+u.name.split(" ")[0]+"!");
 const next=new URLSearchParams(location.search).get("next");setTimeout(()=>location.href=next||"dashboard.html",700)}}
function initForgot(){$("#forgot-form").onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
 const list=users(),u=list.find(x=>x.email===d.email.toLowerCase());
 if(!u)return toast("No account found for that email.",true);
 if(d.password.length<8)return toast("New password must be at least 8 characters.",true);
 u.salt=Math.random().toString(36).slice(2,12);u.hash=await hashPw(d.password,u.salt);store.set("users",list);
 toast("Password updated — sign in with your new password.");setTimeout(()=>location.href="login.html",900)}}

/* ---------- dashboard ---------- */
function initDashboard(){
 const u=me();if(!u){location.href="login.html?next=dashboard.html";return}
 $("#dash-name").textContent=u.name;$("#dash-meta").textContent=u.email+" · Member since "+u.joined;
 const favList=favs().map(byId).filter(Boolean);
 $("#dash-favs").innerHTML=favList.length?favList.map(carCard).join(""):`<div class="empty"><h3>No saved cars yet</h3><p>Tap the heart on any car and it will wait for you here.</p><br><a class="btn" href="inventory.html">Browse inventory</a></div>`;
 const bookings=store.get("bookings",[]);
 $("#dash-bookings").innerHTML=bookings.length?bookings.map(b=>`<div class="list-item"><div><b>${esc(b.type)}</b> — ${esc(b.car)}<small>${esc(b.date||"")} ${esc(b.time||"")} ${b.place?"· "+esc(b.place):""}</small></div><span style="display:flex;gap:.6rem;align-items:center"><span class="status">${esc(b.status)}</span><button class="btn ghost small" onclick="cancelBooking(${b.id})">Cancel</button></span></div>`).join(""):`<div class="empty">No bookings yet. <a href="inventory.html" style="color:var(--acc);font-weight:700">Find a car to test drive →</a></div>`;
 const enq=store.get("enquiries",[]);
 $("#dash-enquiries").innerHTML=enq.length?enq.map(x=>`<div class="list-item"><div><b>${esc(x.car)}</b><small>${esc(x.msg||x.subject||"")}</small></div><span class="status wait">${esc(x.status)}</span></div>`).join(""):`<div class="empty">No enquiries yet.</div>`;
 const ti=store.get("tradeins",[]);
 $("#dash-tradeins").innerHTML=ti.length?ti.map(x=>`<div class="list-item"><div><b>${esc(x.car)}</b><small>Estimated ${money(x.estimate-600)} – ${money(x.estimate+600)}</small></div><span class="status wait">${esc(x.status)}</span></div>`).join(""):`<div class="empty">No trade-in valuations yet. <a href="tradein.html" style="color:var(--acc);font-weight:700">Value your car →</a></div>`;
 $("#profile-form").name.value=u.name;$("#profile-form").phone.value=u.phone||"";
 $("#profile-form").onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
  const list=users(),me2=list.find(x=>x.email===u.email);me2.name=d.name;me2.phone=d.phone;store.set("users",list);
  toast("Profile updated.");chrome();initDashboard()};
 $("#logout").onclick=()=>{store.set("session",null);toast("Signed out. See you soon!");setTimeout(()=>location.href="index.html",600)};
}
function cancelBooking(id){store.set("bookings",store.get("bookings",[]).filter(b=>b.id!==id));toast("Booking cancelled.");initDashboard()}

document.addEventListener("DOMContentLoaded",()=>{
 chrome();
 const page=document.body.dataset.page;
 ({home:initHome,inventory:initInventory,vehicle:initVehicle,finance:initFinance,tradein:initTradein,service:initService,contact:initContact,faq:initFaq,signup:initSignup,login:initLogin,forgot:initForgot,dashboard:initDashboard}[page]||(()=>{}))();
 $("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal()});
});
