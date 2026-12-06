const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
const loader=$("#loader");
function hideLoader(){loader?.classList.add("hide")}
if(document.readyState==="complete") setTimeout(hideLoader,reduceMotion?0:250);
else addEventListener("load",()=>setTimeout(hideLoader,reduceMotion?0:450),{once:true});
setTimeout(hideLoader,3500);
$("#year").textContent=new Date().getFullYear();

const nav=$("#mainNav"),toggle=$("#menuToggle");
function closeMenu(){nav?.classList.remove("open");toggle?.classList.remove("active");toggle?.setAttribute("aria-expanded","false")}
toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.classList.toggle("active",open);toggle.setAttribute("aria-expanded",String(open))});
$$("a",nav).forEach(a=>a.addEventListener("click",closeMenu));
addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
addEventListener("resize",()=>{if(innerWidth>650)closeMenu()},{passive:true});

const progress=$("#progress");
function scrollProgress(){const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=(max>0?scrollY/max*100:0)+"%"}
addEventListener("scroll",scrollProgress,{passive:true});scrollProgress();

const revealTargets=$$("[data-reveal]");
if("IntersectionObserver" in window&&!reduceMotion){
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");revealObserver.unobserve(e.target)}}),{threshold:.1,rootMargin:"0px 0px -35px 0px"});
  revealTargets.forEach(el=>revealObserver.observe(el));
}else revealTargets.forEach(el=>el.classList.add("visible"));

const glow=$("#pointerGlow");
if(glow&&matchMedia("(pointer:fine)").matches&&!reduceMotion){
  let raf=0,lastX=0,lastY=0;
  addEventListener("pointermove",e=>{lastX=e.clientX;lastY=e.clientY;if(!raf)raf=requestAnimationFrame(()=>{glow.style.left=lastX+"px";glow.style.top=lastY+"px";raf=0})},{passive:true});
}

$("#contactForm")?.addEventListener("submit",e=>{
  e.preventDefault();
  const f=e.currentTarget;
  const name=f.elements.namedItem("name").value.trim();
  const email=f.elements.namedItem("email").value.trim();
  const type=f.elements.namedItem("type").value;
  const message=f.elements.namedItem("message").value.trim();
  if(!name||!email||!type||!message){$("#formNote").textContent="Please complete every field before sending.";return}
  const subject=encodeURIComponent("Project enquiry — NOIR");
  const body=encodeURIComponent("Name: "+name+"\nEmail: "+email+"\nService: "+type+"\n\nProject details:\n"+message);
  $("#formNote").textContent="Opening your email app with your project brief…";
  location.href="mailto:hey.noirstudio@gmail.com?subject="+subject+"&body="+body;
});

$$(".faq-list details").forEach(d=>d.addEventListener("toggle",()=>{
  if(d.open)$$(".faq-list details").filter(x=>x!==d).forEach(x=>x.open=false);
}));

 
// Make each service card an actionable shortcut to the contact form.
const serviceRows=$$(".service-row");
const projectTypeSelect=$("#projectType");
function openServiceEnquiry(row){
  const service=row.dataset.service;
  if(projectTypeSelect){
    const option=[...projectTypeSelect.options].find(o=>o.text.trim().toLowerCase()===service.toLowerCase());
    if(option)projectTypeSelect.value=option.value;
  }
  const contact=$("#contact");
  if(contact){
    contact.scrollIntoView({behavior:reduceMotion?"auto":"smooth",block:"start"});
    history.replaceState(null,"","#contact");
  }
}
serviceRows.forEach(row=>{
  row.addEventListener("click",()=>openServiceEnquiry(row));
  row.addEventListener("keydown",e=>{
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      openServiceEnquiry(row);
    }
  });
});
