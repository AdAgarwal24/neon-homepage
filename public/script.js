const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
// [id, title, intro, layout, items ("Name: detail"), [button, enquiry type]]
const S=[
['services','Our comprehensive services','Choose one mode or combine several for your route.','cards',['Sea freight: Full and part container loads for planned, high-volume cargo.','Air freight: Faster movement for urgent or high-value goods.','Land transportation: Road and rail links between factories, ports and buyers.','Warehouse & distribution: Storage, handling and onward dispatch.','Customs clearance: Document preparation and coordination at the border.']],
['products','Explore our global product portfolio','Select a category to start an enquiry about it.','tiles',['Agricultural products: Grains, spices, pulses and fresh produce.','Industrial machinery: Plant equipment, tools and spare parts.','Textiles & garments: Yarn, fabric, apparel and home textiles.','Electronics & electrical: Components, cables, appliances and fittings.','Raw materials: Metals, minerals, polymers and industrial inputs.','Consumer goods: Household, personal and retail products.','Chemicals: Industrial chemicals, subject to handling rules.','Building materials: Tiles, stone, hardware and sanitaryware.']],
['procurement','Procurement solutions','From finding a supplier to placing a bulk order.','list',['Global supplier sourcing: We search markets that fit your specification.','Product procurement: We organise buying against your requirement.','Supplier identification: We shortlist suitable manufacturers and traders.','Price negotiation support: We help compare offers and terms.','Purchase coordination: We track orders, samples and timelines.','Bulk order procurement: We plan quantity, packing and dispatch.']],
['why-network','Why choose our procurement network?','How we approach every sourcing request.','list',['Verified supplier information: We check supplier details before sharing them.','Competitive sourcing: Compare options from more than one source.','Multiple categories: One contact for varied requirements.','Professional coordination: Clear follow-up with each supplier.','Transparent communication: Costs, terms and open questions stated plainly.']],
['documents','Documentation & compliance','The papers a shipment commonly needs.','cards',['Commercial invoice: Records parties, goods, value and terms of sale.','Packing list: Itemises packages, weights and dimensions.','Certificate of origin: States where the goods were produced.','Bill of lading / airway bill: Carrier’s transport document for sea or air.','Export & import documentation: Filings required for the route.','Documentation guidance: Help identifying what applies to your product.']],
['customs','Customs & trade compliance','Rules differ by product and country, so confirm them before you ship.','list',['Clearance coordination: Working with customs brokers on filings.','Import / export regulations: Checking restrictions and licences.','HS code classification: Support in identifying the product code.','Duties and taxes: Information for estimating landed cost.','Compliance documentation: Keeping supporting records organised.']],
['quality','Quality assurance','Checks agreed with you before goods leave.','cards',['Product inspection: Reviewing goods against agreed criteria.','Supplier verification: Assessing a supplier’s quality practices.','Specification checks: Matching materials, sizes and grades.','Packaging standards: Packing suited to the product and route.','Pre-shipment inspection: Arranging inspection before dispatch.','Quality documentation: Collecting reports and certificates supplied.']],
['supply-chain','End-to-end supply chain operations','One connected chain from source to destination.','chain',['Product sourcing','Supplier coordination','Purchase management','Export documentation','Customs coordination','International shipping','Warehousing','Final delivery']],
['process','How Neon global trade works','Six steps from first message to follow-up.','steps',['Submit business enquiry: Tell us your goal.','Share product requirements: Specifications, quantity and destination.','Supplier / buyer coordination: We approach suitable parties.','Quotation & confirmation: Review terms and approve.','Documentation & shipment: Papers are prepared and cargo moves.','Delivery & follow-up: Confirm receipt and plan the next order.']],
['warehousing','Warehousing & distribution','Keeping cargo organised between arrival and delivery.','list',['Warehouse coordination: Arranging suitable space.','Inventory handling: Receiving, counting and record keeping.','Cargo storage: Storage matched to the goods.','Distribution management: Planning onward dispatch.','Shipment tracking coordination: Status updates from carriers.']],
['network','Global buyers & suppliers','Register your interest to buy, sell or partner with us.','cards',['International buyer network: Share what you want to import.','Global supplier network: Introduce your products and capacity.','Partnership opportunities: Agents, distributors and logistics partners.','Buyer & supplier enquiry: Ask about a product or market.'],['Register as a partner','Business partnership']],
['about','Why businesses choose Neon','Neon is an export and import business focused on careful coordination.','list',['Professional approach: Defined scope and next steps.','Global trade connectivity: Coordination across markets.','Quality-focused operations: Checks built into the process.','Transparent communication: You know what is pending.','Customer-oriented solutions: Plans shaped to your order.','Reliable coordination: One point of contact throughout.']],
['feedback','Building trust with businesses worldwide','We publish client testimonials, partner feedback and reviews only after they are verified and approved. None are published yet.','list',[],['Share your experience','Share feedback']]];
$('#sections').innerHTML=S.map(([id,t,p,l,items,btn],n)=>`<section id="${id}" class="${n%2?'tint':''}"><h2>${t}</h2><p>${p}</p><ul class="${l}">${items.map(x=>{const [a,b='']=x.split(': ');const c=`<h3>${a}</h3><p>${b}</p>`;return `<li>${l=='tiles'?`<a href="#contact" data-type="Import / Export enquiry" data-product="${a}">${c}</a>`:c}</li>`}).join('')}</ul>${btn?`<a class="btn" href="#contact" data-type="${btn[1]}">${btn[0]}</a>`:''}</section>`).join('');

const slides=[
 ['Move your business across borders','Sea routes for containers and bulk cargo.','sea'],
 ['When timing matters, go by air','Air freight coordination for urgent shipments.','air'],
 ['From port to doorstep','Road, rail and warehousing to finish the journey.','land'],
 ['One shipment, many routes','Sea, air and land combined to suit your cargo.','multi']
];

 let cur=0,timer;
function show(i){cur=i;const [t,p,img]=slides[i];$('#title').textContent=t;$('#intro').textContent=p;$('#home').dataset.slide=img;$$('#dots button').forEach((b,j)=>b.setAttribute('aria-pressed',j==i));}
slides.forEach((s,i)=>{const b=document.createElement('button');b.ariaLabel='Slide '+(i+1);b.onclick=()=>{clearInterval(timer);show(i)};$('#dots').append(b)});
show(0);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(()=>show((cur+1)%slides.length),6000);
$('#home form').onfocus=null;$('#home').addEventListener('focusin',()=>clearInterval(timer));

document.addEventListener('click',e=>{const a=e.target.closest('[data-type]');if(a){$('#type').value=a.dataset.type;if(a.dataset.product)$('[name=message]').value=`I am interested in ${a.dataset.product}. `}if(e.target.closest('nav a')){$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)}});
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$$('.enquiry').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const out=f.querySelector('output'),btn=f.querySelector('.btn');btn.disabled=true;out.textContent='Sending…';
try{const r=await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))});if(!r.ok)throw 0;f.reset();out.textContent='Enquiry sent. Reference: '+(await r.json()).ref}
catch{out.textContent='Your enquiry was not sent. Check your connection and try again.'}btn.disabled=false});
$('#year').textContent=new Date().getFullYear();

// Theme toggle
const root=document.documentElement,tb=$('#theme');
const label=()=>tb.textContent=root.dataset.theme=='dark'?'☀ Light':'☾ Dark';
tb.onclick=()=>{root.dataset.theme=root.dataset.theme=='dark'?'light':'dark';try{localStorage.theme=root.dataset.theme}catch{}label()};label();
// Product ticker
$('.ticker div').innerHTML=['Agriculture','Machinery','Textiles','Electronics','Raw materials','Consumer goods','Chemicals','Building materials'].map(x=>`<span>${x}</span>`).join('').repeat(2);
// Picking a transport mode changes the hero scene
$('#home form').addEventListener('change',e=>{const i={Sea:0,Air:1,Land:2,Multimodal:3}[e.target.value];if(i!==undefined){clearInterval(timer);show(i)}});
// Scroll progress, active menu link, staggered reveal
const links=[...$$('nav a')].sort((a,b)=>$(a.hash).compareDocumentPosition($(b.hash))&4?-1:1);
const onScroll=()=>{$('#bar').style.transform=`scaleX(${scrollY/(document.body.scrollHeight-innerHeight)})`;
 let on=links[0];links.forEach(a=>{if($(a.hash).getBoundingClientRect().top<innerHeight/3)on=a});links.forEach(a=>a.classList.toggle('on',a==on))};
addEventListener('scroll',onScroll,{passive:true});onScroll();
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!still){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('#sections li').forEach(li=>{li.classList.add('reveal');li.style.setProperty('--d',[...li.parentNode.children].indexOf(li)%4*90+'ms');io.observe(li)});
// 3D tilt and spotlight on cards
$$('.cards li,.tiles a').forEach(c=>{c.onpointermove=e=>{if(e.pointerType!='mouse')return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.transform=`perspective(700px) rotateX(${(.5-y)*8}deg) rotateY(${(x-.5)*8}deg)`;c.style.setProperty('--x',x*100+'%');c.style.setProperty('--y',y*100+'%')};c.onpointerleave=()=>c.style.transform=''})}

// Card icons
const addIcons=(selector,names)=>$$(selector).forEach((card,i)=>card.insertAdjacentHTML('afterbegin',`<i class="bi bi-${names[i]}" aria-hidden="true"></i>`));
addIcons('#services li',['water','airplane','truck','building','clipboard-check']);
addIcons('#products li a',['flower1','gear','bag','cpu','boxes','cart','droplet','bricks']);
