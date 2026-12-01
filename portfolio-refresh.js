// Lightweight progressive enhancement for the portfolio homepage.
const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
if(menuButton&&nav){
 const closeMenu=()=>{
   nav.classList.remove("open");
   menuButton.setAttribute("aria-expanded","false");
   menuButton.setAttribute("aria-label","Open navigation");
 };
 menuButton.addEventListener("click",()=>{
   const open=nav.classList.toggle("open");
   menuButton.setAttribute("aria-expanded",String(open));
   menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation");
 });
 nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));
 document.addEventListener("keydown",event=>{if(event.key==="Escape")closeMenu()});
 document.addEventListener("click",event=>{
   if(!nav.contains(event.target)&&!menuButton.contains(event.target))closeMenu();
 });
}
const year=document.getElementById("year");
if(year)year.textContent=String(new Date().getFullYear());
const motionOK=!window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems=document.querySelectorAll(".service-card,.approach-card,.project-card,.skill-card,.qualification,.timeline-row,.section-head");
if(motionOK&&"IntersectionObserver" in window){
 const obs=new IntersectionObserver((entries,observer)=>{
   entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("is-visible");observer.unobserve(e.target)}});
 },{threshold:.08,rootMargin:"0px 0px -15px 0px"});
 revealItems.forEach((item,index)=>{
   item.classList.add("reveal");
   item.style.setProperty("--reveal-delay",String((index%3)*60)+"ms");
   obs.observe(item);
 });
}else revealItems.forEach(x=>x.classList.add("is-visible"));
if("IntersectionObserver" in window&&nav){
 const links=[...nav.querySelectorAll('a[href^="#"]')];
 const sections=links.map(link=>document.querySelector(link.getAttribute("href"))).filter(Boolean);
 const active=new IntersectionObserver(entries=>{
   entries.forEach(e=>{
     if(e.isIntersecting){
       links.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+e.target.id));
     }
   });
 },{rootMargin:"-35% 0px -55% 0px"});
 sections.forEach(s=>active.observe(s));
}


// Header follows reading direction without flickering on small scroll changes.
(() => {
 const header=document.querySelector(".site-header");
 if(!header)return;
 let previous=window.scrollY,anchor=previous,scheduled=false;
 const update=()=>{
  const now=window.scrollY,delta=now-previous;
  const expanded=header.querySelector(".nav.open");
  if(now<90 || expanded){header.classList.remove("header-hidden");anchor=now}
  else if(delta>0 && now-anchor>12){header.classList.add("header-hidden");anchor=now}
  else if(delta<0 && anchor-now>12){header.classList.remove("header-hidden");anchor=now}
  if(delta>0 && now<anchor)anchor=now;
  if(delta<0 && now>anchor)anchor=now;
  header.classList.toggle("header-scrolled",now>20);
  previous=now;scheduled=false;
 };
 window.addEventListener("scroll",()=>{if(!scheduled){requestAnimationFrame(update);scheduled=true}},{passive:true});
 header.addEventListener("focusin",()=>header.classList.remove("header-hidden"));
 document.querySelector(".menu-toggle")?.addEventListener("click",()=>header.classList.remove("header-hidden"));
})();
