const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const year=$("#year");if(year)year.textContent=new Date().getFullYear();
const nav=$("#nav"),menu=$("#menuBtn");
function closeNav(){nav?.classList.remove("open");menu?.classList.remove("active");menu?.setAttribute("aria-expanded","false");menu?.setAttribute("aria-label","Open navigation")}
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.classList.toggle("active",open);menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
$$("a",nav).forEach(a=>a.addEventListener("click",closeNav));
addEventListener("keydown",e=>{if(e.key==="Escape")closeNav()});
addEventListener("resize",()=>{if(innerWidth>650)closeNav()},{passive:true});
const reveal=$$(".section-top,.intro-layout,.intro-bottom,.services-head,.service-card,.work-head,.work-item,.work-disclaimer,.process-layout,.contact-heading,#contactForm,footer>*");
if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver"in window){
 reveal.forEach((el,i)=>{el.classList.add("reveal");el.style.transitionDelay=(i%3)*80+"ms"});
 const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");io.unobserve(entry.target)}}),{threshold:.12});
 reveal.forEach(el=>io.observe(el));
}
const form=$("#contactForm");
form?.addEventListener("submit",e=>{
 e.preventDefault();const f=e.currentTarget;
 const name=f.elements.namedItem("name").value.trim(),email=f.elements.namedItem("email").value.trim(),type=f.elements.namedItem("type").value,message=f.elements.namedItem("message").value.trim(),note=$("#formNote");
 if(!name||!email||!type||!message){if(note)note.textContent="Please complete every field.";return}
 const subject=encodeURIComponent("Project enquiry — NOIR Studio");
 const body=encodeURIComponent("Name: "+name+"\nEmail: "+email+"\nProject: "+type+"\n\nThe idea:\n"+message);
 if(note)note.textContent="Opening your email app with the project details…";
 location.href="mailto:hey.noirstudio@gmail.com?subject="+subject+"&body="+body;
});
