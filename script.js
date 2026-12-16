const $=(s,p=document)=>p.querySelector(s);
const $$=(s,p=document)=>[...p.querySelectorAll(s)];
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const loader=$("#loader");
const hideLoader=()=>loader?.classList.add("hide");
if(document.readyState==="complete")setTimeout(hideLoader,reduceMotion?0:450);
else window.addEventListener("load",()=>setTimeout(hideLoader,reduceMotion?0:650),{once:true});
window.setTimeout(hideLoader,2600);
const year=$("#year");if(year)year.textContent=new Date().getFullYear();

const nav=$("#mainNav"),toggle=$("#menuToggle");
function closeMenu(){nav?.classList.remove("open");toggle?.classList.remove("active");toggle?.setAttribute("aria-expanded","false");toggle?.setAttribute("aria-label","Open menu")}
toggle?.addEventListener("click",()=>{
 const open=nav.classList.toggle("open");
 toggle.classList.toggle("active",open);
 toggle.setAttribute("aria-expanded",String(open));
 toggle.setAttribute("aria-label",open?"Close menu":"Open menu");
});
$$("a",nav).forEach(a=>a.addEventListener("click",closeMenu));
window.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
window.addEventListener("resize",()=>{if(innerWidth>650)closeMenu()},{passive:true});

const progress=$("#progress");
let scrollTick=false;
function updateScroll(){
 const max=document.documentElement.scrollHeight-window.innerHeight;
 if(progress)progress.style.width=(max>0?window.scrollY/max*100:0)+"%";
 scrollTick=false;
}
window.addEventListener("scroll",()=>{if(!scrollTick){requestAnimationFrame(updateScroll);scrollTick=true}},{passive:true});
updateScroll();

// One consistent motion language animates every meaningful page element as it enters view.
const motionItems=$$("[data-motion]");
document.body.classList.add("motion-ready");
if(reduceMotion||!("IntersectionObserver"in window)){
 motionItems.forEach(el=>el.classList.add("is-visible"));
}else{
 const motionObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    entry.target.classList.add("is-visible");
    motionObserver.unobserve(entry.target);
   }
  });
 },{threshold:.12,rootMargin:"0px 0px -35px 0px"});
 motionItems.forEach(el=>motionObserver.observe(el));
}

// Active navigation follows the section currently in view.
const navLinks=$$(".main-nav a");
const sections=navLinks.map(a=>$(a.getAttribute("href"))).filter(Boolean);
if("IntersectionObserver"in window){
 const sectionObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id));
   }
  });
 },{rootMargin:"-35% 0px -55% 0px"});
 sections.forEach(section=>sectionObserver.observe(section));
}

// Choosing a service preselects it in the enquiry form.
const serviceSelect=$("#projectType");
$$(".service-row").forEach(link=>{
 link.addEventListener("click",()=>{
  const wanted=link.dataset.service;
  if(serviceSelect){
   const option=[...serviceSelect.options].find(item=>item.text.trim().toLowerCase()===wanted.toLowerCase());
   if(option)serviceSelect.value=option.value;
  }
 });
});

$("#contactForm")?.addEventListener("submit",event=>{
 event.preventDefault();
 const form=event.currentTarget;
 const name=form.elements.namedItem("name").value.trim();
 const email=form.elements.namedItem("email").value.trim();
 const type=form.elements.namedItem("type").value;
 const message=form.elements.namedItem("message").value.trim();
 const note=$("#formNote");
 if(!name||!email||!type||!message){if(note)note.textContent="Please complete every field.";return}
 const subject=encodeURIComponent("Project enquiry — NOIR");
 const body=encodeURIComponent("Name: "+name+"\nEmail: "+email+"\nService: "+type+"\n\nProject details:\n"+message);
 if(note)note.textContent="Opening your email app with the project brief…";
 window.location.href="mailto:hey.noirstudio@gmail.com?subject="+subject+"&body="+body;
});

// Subtle pointer parallax gives the NOIR signature sculpture a tactile response.
const heroVisual=$("#heroVisual");
if(heroVisual&&!reduceMotion&&window.matchMedia("(pointer:fine)").matches){
 const heroSection=$(".hero-signature");
 let pointerFrame=0,px=0,py=0;
 heroSection?.addEventListener("pointermove",event=>{
  const rect=heroSection.getBoundingClientRect();
  px=((event.clientX-rect.left)/rect.width-.5)*2;
  py=((event.clientY-rect.top)/rect.height-.5)*2;
  if(!pointerFrame)pointerFrame=requestAnimationFrame(()=>{
   heroVisual.style.transform="translate3d("+(-50+py*1.5)+"px,"+(-50+py*1.5)+"px,0) rotateX("+(-py*3)+"deg) rotateY("+(px*4)+"deg)";
   heroVisual.style.translate=(px*7)+"px "+(py*7)+"px";
   pointerFrame=0;
  });
 });
 heroSection?.addEventListener("pointerleave",()=>{
  heroVisual.style.transform="translateY(-50%)";
  heroVisual.style.translate="0 0";
 });
}
