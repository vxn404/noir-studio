const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const year=$("#year");if(year)year.textContent=new Date().getFullYear();
const nav=$("#nav"),menu=$("#menuBtn");
function closeMenu(){nav?.classList.remove("open");menu?.classList.remove("active");menu?.setAttribute("aria-expanded","false");menu?.setAttribute("aria-label","Open menu")}
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.classList.toggle("active",open);menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close menu":"Open menu")});
$$("a",nav).forEach(a=>a.addEventListener("click",closeMenu));
addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
addEventListener("resize",()=>{if(innerWidth>650)closeMenu()},{passive:true});
const glow=$(".cursor-glow");
if(glow&&matchMedia("(pointer:fine)").matches){let raf=0;addEventListener("pointermove",e=>{if(raf)return;raf=requestAnimationFrame(()=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px";raf=0})},{passive:true})}
const reveals=$$(".section-tag,.about-grid,.about-foot,.services-intro,.service-row,.work-intro,.project,.work-note,.manifesto-top,.manifesto>p,.manifesto-bottom,.approach-grid,.contact-top,#contactForm,.footer>*");
if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver"in window){
 reveals.forEach((el,i)=>{el.classList.add("reveal");el.style.transitionDelay=(i%3)*75+"ms"});
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:"0px 0px -25px 0px"});
 reveals.forEach(el=>observer.observe(el));
}
const form=$("#contactForm");
form?.addEventListener("submit",e=>{
 e.preventDefault();const f=e.currentTarget;
 const name=f.elements.namedItem("name").value.trim(),email=f.elements.namedItem("email").value.trim(),type=f.elements.namedItem("type").value,message=f.elements.namedItem("message").value.trim(),note=$("#formNote");
 if(!name||!email||!type){if(note)note.textContent="Please complete your name, email and project type.";return}
 const subject=encodeURIComponent("Project enquiry — NOIR Studio");
 const body=encodeURIComponent("Name: "+name+"\nEmail: "+email+"\nProject: "+type+"\n\nThe idea:\n"+message);
 if(note)note.textContent="Opening your email app with the project details…";
 location.href="mailto:hey.noirstudio@gmail.com?subject="+subject+"&body="+body;
});
