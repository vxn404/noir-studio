const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const year=$("#year");if(year)year.textContent=new Date().getFullYear();
const nav=$("#nav"),menu=$("#menuBtn");
function closeMenu(){nav?.classList.remove("open");menu?.classList.remove("active");menu?.setAttribute("aria-expanded","false");menu?.setAttribute("aria-label","Open menu")}
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.classList.toggle("active",open);menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close menu":"Open menu")});
$$("a",nav).forEach(a=>a.addEventListener("click",closeMenu));
addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
addEventListener("resize",()=>{if(innerWidth>760)closeMenu()},{passive:true});
if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver"in window){
 const items=$$(".section-head,.about-grid,.services-intro,.service-row,.work-intro,.work-card,.contact-grid");
 items.forEach((el,i)=>{el.classList.add("reveal");el.style.transitionDelay=(i%3)*65+"ms"});
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
 items.forEach(el=>observer.observe(el));
}
