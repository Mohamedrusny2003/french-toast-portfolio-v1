/* French Toast interactions: content, navigation, gallery and WhatsApp form. */
const phone = "94766179532";
const products = [
  {name:"Custom Cakes",image:"images/cake-1.jpg",emoji:"🎂",desc:"Personalised centrepieces for birthdays and memorable milestones.",price:"From LKR 1,500–3,500 (based on size)"},
  {name:"Brownies",image:"images/brownie-1.jpg",emoji:"🍫",desc:"Rich, fudgy squares made for chocolate-loving moments.",price:"From LKR 300–1,500"},
  {name:"Cookies",image:"images/cookies-1.jpg",emoji:"🍪",desc:"Golden, comforting bites—perfect for sharing or gifting.",price:"From LKR 300–1,500"},
  {name:"Cupcakes",image:"images/cupcake-1.jpg",emoji:"🧁",desc:"Fluffy little cakes finished with charming swirls and details.",price:"From LKR 1,000 (based on quantity)"},
  {name:"Dessert Boxes",image:"images/dessert-box-1.jpg",emoji:"🎁",desc:"A happy assortment of handmade sweets in one lovely box.",price:"From LKR 500–1,000"},
  {name:"Celebration Treats",image:"images/cake-2.jpg",emoji:"✨",desc:"Colourful custom treats to make every gathering sweeter.",price:"From LKR 1,500–3,000"}
];
const waFor = name => `https://wa.me/${phone}?text=${encodeURIComponent(`Hello French Toast, I would like to order ${name}. Please send me more details.`)}`;

document.querySelector("#product-grid").innerHTML = products.map((p,i)=>`<article class="product-card reveal"><div class="product-image"><span class="fallback" aria-hidden="true">${p.emoji}</span><img src="${p.image}" alt="${p.name} by French Toast" loading="lazy" onerror="this.style.display='none'"></div><div class="product-body"><h3>${p.name}</h3><p>${p.desc}</p><span class="price">${p.price}</span><a class="button primary" href="${waFor(p.name)}" target="_blank" rel="noopener">Order ${p.name}</a></div></article>`).join("");
document.querySelector("#menu-list").innerHTML = products.map(p=>`<div class="menu-item"><span aria-hidden="true">${p.emoji}</span><strong>${p.name}</strong><em>${p.price}</em></div>`).join("");
document.querySelector("#gallery-grid").innerHTML = products.map(p=>`<button class="gallery-item reveal" type="button" data-src="${p.image}" data-alt="${p.name} handmade by French Toast" aria-label="View ${p.name} in gallery"><img src="${p.image}" alt="${p.name} handmade by French Toast" loading="lazy" onerror="this.parentElement.classList.add('image-missing');this.style.display='none'"><span>${p.name}</span></button>`).join("");

// Mobile navigation
const toggle=document.querySelector(".nav-toggle"), links=document.querySelector(".nav-links");
function closeMenu(){toggle.classList.remove("open");links.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation menu");document.body.classList.remove("menu-open")}
toggle.addEventListener("click",()=>{const open=!links.classList.contains("open");links.classList.toggle("open",open);toggle.classList.toggle("open",open);toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation menu":"Open navigation menu");document.body.classList.toggle("menu-open",open)});
links.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
window.addEventListener("resize",()=>{if(innerWidth>900)closeMenu()});

// Gentle reveal animation and active menu state
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));
const navObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){document.querySelectorAll(".nav-links a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")===`#${e.target.id}`))}}),{rootMargin:"-35% 0px -60%"});
document.querySelectorAll("main section[id]").forEach(s=>navObserver.observe(s));

// Accessible lightbox
const lightbox=document.querySelector("#lightbox"), lightImg=lightbox.querySelector("img"), lightCaption=lightbox.querySelector("p"), lightClose=lightbox.querySelector(".lightbox-close");let lastTrigger;
function closeLightbox(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");document.body.style.overflow="";lastTrigger?.focus()}
document.querySelectorAll(".gallery-item").forEach(item=>item.addEventListener("click",()=>{const img=item.querySelector("img");if(img.style.display==="none")return;lastTrigger=item;lightImg.src=item.dataset.src;lightImg.alt=item.dataset.alt;lightCaption.textContent=item.dataset.alt;lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";lightClose.focus()}));
lightClose.addEventListener("click",closeLightbox);lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox()});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&lightbox.classList.contains("open"))closeLightbox()});

// Build a complete WhatsApp enquiry from the validated form
const form=document.querySelector("#order-form"), error=document.querySelector("#form-error"), dateInput=form.elements.date;dateInput.min=new Date().toISOString().split("T")[0];
form.addEventListener("submit",e=>{e.preventDefault();const required=[...form.querySelectorAll("[required]")];required.forEach(field=>field.setAttribute("aria-invalid",String(!field.value.trim())));const invalid=required.find(field=>!field.value.trim());if(invalid){error.textContent="Please complete all required fields before continuing.";invalid.focus();return}error.textContent="";const d=new FormData(form);const message=["Hello French Toast, I would like to make an order enquiry.","",`Customer name: ${d.get("name")}`,`Phone number: ${d.get("phone")}`,`Product: ${d.get("product")}`,`Flavour: ${d.get("flavour")||"Not specified"}`,`Quantity: ${d.get("quantity")}`,`Required date: ${d.get("date")}`,`Additional message: ${d.get("message")||"None"}`,"","Please send me availability and a personalised quotation."].join("\n");window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,"_blank","noopener")});
form.querySelectorAll("[required]").forEach(field=>field.addEventListener("input",()=>field.removeAttribute("aria-invalid")));

// Placeholder social links stay on the page until real URLs are added.
document.querySelectorAll('.socials a[href="#"]').forEach(a=>a.addEventListener("click",e=>e.preventDefault()));
document.querySelector("#year").textContent=new Date().getFullYear();
