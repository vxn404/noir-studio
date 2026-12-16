const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const loader=$("#loader"),hideLoader=()=>loader?.classList.add("hide");
if(document.readyState==="complete")setTimeout(hideLoader,reduceMotion?0:500);
else window.addEventListener("load",()=>setTimeout(hideLoader,reduceMotion?0:750),{once:true});
setTimeout(hideLoader,3000);
const year=$("#year");if(year)year.textContent=new Date().getFullYear();

// Mobile navigation: opens as a full-width editorial panel.
const nav=$("#nav"),menu=$("#menuToggle");
function closeMenu(){nav?.classList.remove("open");menu?.classList.remove("active");menu?.setAttribute("aria-expanded","false");menu?.setAttribute("aria-label","Open menu")}
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.classList.toggle("active",open);menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close menu":"Open menu")});
$$("a",nav).forEach(link=>link.addEventListener("click",closeMenu));
window.addEventListener("keydown",event=>{if(event.key==="Escape")closeMenu()});
window.addEventListener("resize",()=>{if(innerWidth>680)closeMenu()},{passive:true});

// Scroll progress is calculated without doing layout work on every scroll event.
const progress=$("#progress");let scrollQueued=false;
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=(max>0?scrollY/max*100:0)+"%";scrollQueued=false}
window.addEventListener("scroll",()=>{if(!scrollQueued){requestAnimationFrame(updateProgress);scrollQueued=true}},{passive:true});updateProgress();

// Staggered reveals give each section a consistent motion rhythm.
const revealTargets=$$(".section-label,.signal-heading,.signal-copy,.signal-meta,.services-intro,.capability,.work-intro,.project,.project-disclaimer,.manifesto-top,.manifesto>p,.manifesto-bottom,.approach-layout>h2,.steps article,.contact-title,.contact-aside,#contactForm,.footer>*");
if(!reduceMotion&&"IntersectionObserver"in window){
 revealTargets.forEach((el,index)=>{el.classList.add("will-reveal");el.style.setProperty("--reveal-delay",Math.min(index%4,3)*75+"ms")});
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("revealed");revealObserver.unobserve(entry.target)}}),{threshold:.12,rootMargin:"0px 0px -35px 0px"});
 revealTargets.forEach(el=>revealObserver.observe(el));
}

// A quiet cursor light and a responsive sculpture: the object follows the pointer.
const glow=$("#cursorGlow"),object=$("#heroObject");
if(!reduceMotion&&matchMedia("(pointer:fine)").matches){
 let frame=0,mx=0,my=0;
 document.addEventListener("pointermove",event=>{
  mx=event.clientX;my=event.clientY;
  if(glow){glow.style.left=mx+"px";glow.style.top=my+"px";glow.style.opacity=".8"}
  if(object&&!frame)frame=requestAnimationFrame(()=>{
   const rect=object.getBoundingClientRect(),x=(mx-(rect.left+rect.width/2))/(rect.width/2),y=(my-(rect.top+rect.height/2))/(rect.height/2);
   object.style.transform="perspective(900px) rotateY("+x*4+"deg) rotateX("+(-y*4)+"deg) translate3d("+x*5+"px,"+y*5+"px,0)";
   frame=0;
  });
 });
 document.addEventListener("pointerleave",()=>{if(glow)glow.style.opacity="0";if(object)object.style.transform=""});
}

// Service rows preselect the corresponding enquiry type.
const serviceSelect=$("#projectType");
$$(".capability").forEach(link=>link.addEventListener("click",()=>{const wanted=link.dataset.service;if(serviceSelect){const option=[...serviceSelect.options].find(item=>item.text.trim().toLowerCase()===wanted.toLowerCase());if(option)serviceSelect.value=option.value}}));

// Contact form prepares an email; it does not send anything without the user's email app.
$("#contactForm")?.addEventListener("submit",event=>{
 event.preventDefault();const form=event.currentTarget;
 const name=form.elements.namedItem("name").value.trim(),email=form.elements.namedItem("email").value.trim(),type=form.elements.namedItem("type").value,message=form.elements.namedItem("message").value.trim(),note=$("#formNote");
 if(!name||!email||!type||!message){if(note)note.textContent="Please complete every field.";return}
 const subject=encodeURIComponent("Project enquiry — NOIR Studio");
 const body=encodeURIComponent("Name: "+name+"\nEmail: "+email+"\nProject: "+type+"\n\nThe idea:\n"+message);
 if(note)note.textContent="Opening your email app with the project brief…";
 window.location.href="mailto:hey.noirstudio@gmail.com?subject="+subject+"&body="+body;
});
