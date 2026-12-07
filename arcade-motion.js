(()=> {
 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const fine=window.matchMedia("(pointer:fine)").matches;
 const targets=[
  "section h1","section h2","section h3","section p",
  ".service",".plan",".portfolio-card",".review-card",".faq-item",
  ".stat-card",".step",".sample-card",".card",".theme-browser",
  ".contact-panel",".founder-card",".mini-promo-card",".greeting-promo-card"
 ];
 const nodes=[...new Set(targets.flatMap(s=>Array.from(document.querySelectorAll(s))))];
 nodes.forEach((el,i)=>{
  if(el.closest("footer")||el.dataset.arcadeReveal==="done")return;
  el.dataset.arcadeReveal="done";
  el.classList.add("arcade-reveal");
  if(el.matches(".service,.plan,.portfolio-card,.review-card,.faq-item,.stat-card,.step,.sample-card,.card,.mini-promo-card,.greeting-promo-card")) {
   const siblings=[...el.parentElement.children].filter(x=>x.matches(targets.slice(1).join(",")));
   el.style.setProperty("--arcade-delay",Math.min(siblings.indexOf(el),7)*65+"ms");
  } else el.style.setProperty("--arcade-delay",Math.min(i%5,4)*45+"ms");
 });
 if("IntersectionObserver" in window&&!reduce){
  const io=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("arcade-visible");io.unobserve(entry.target)}
   });
  },{threshold:.12,rootMargin:"0px 0px -35px 0px"});
  nodes.forEach(el=>{if(!el.closest("footer"))io.observe(el)});
 }else nodes.forEach(el=>el.classList.add("arcade-visible"));
 const footer=document.querySelector("footer.arcade-footer");
 if(footer&&fine&&!reduce){
  footer.addEventListener("pointermove",e=>{
   const r=footer.getBoundingClientRect();
   footer.style.setProperty("--mx",(e.clientX-r.left)+"px");
   footer.style.setProperty("--my",(e.clientY-r.top)+"px");
   footer.classList.add("is-lit");
  });
  footer.addEventListener("pointerleave",()=>footer.classList.remove("is-lit"));
 }
})();