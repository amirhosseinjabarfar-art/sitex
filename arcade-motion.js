(()=> {
 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const fine=window.matchMedia("(pointer:fine)").matches;
 const cardSelector=[
  ".service",".card",".plan",".portfolio-card",".review-card",".faq-item",".stat-card",
  ".step",".sample-card",".order-nudge-card",".mini-promo-card",".greeting-promo-card",
  ".founder-card",".contact-panel",".integrations-frame",".ai-copy-card",".work-card",
  ".sample-preview",".linkme-preview",".lumi-preview",".greeting-demo-card",".mini-card",
  ".theme-browser",".theme-stage",".sitex-intro-shell",".notice",".order-callout",
  ".billing",".filters .filter",".tools",".services-shortcut",".services-shortcut-icon",
  ".contact",".order-nudge",".bottom"
 ].join(",");
 const contentSelector=".hero-content,.hero-art,.section-head,.stats-grid,.services-grid,.plans-grid,.portfolio-grid,.reviews-grid,.process,.samples,.pricing,.faq-wrap,.integrations-section,.theme-showcase,.sitex-intro-section,.order-nudge,.contact,.contact-panel,footer.arcade-footer";
 const cards=[...document.querySelectorAll(cardSelector)];
 const content=[...document.querySelectorAll(contentSelector)];
 const all=[...new Set([...cards,...content])].filter(el=>!el.closest("footer")||el.matches("footer.arcade-footer"));
 all.forEach((el,index)=>{
  if(el.dataset.nxReveal==="1")return;
  el.dataset.nxReveal="1";
  el.classList.add("nx-reveal");
  const parent=el.parentElement;
  const siblings=parent?[...parent.children].filter(x=>x.matches(cardSelector)):[]; 
  const pos=Math.max(0,siblings.indexOf(el));
  el.style.setProperty("--nx-delay",Math.min(pos,8)*75+"ms");
  if(!siblings.length)el.style.setProperty("--nx-delay",Math.min(index%4,3)*55+"ms");
 });
 if(reduce||!("IntersectionObserver" in window)){
  all.forEach(el=>el.classList.add("nx-visible"));
 }else{
  const io=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("nx-visible");io.unobserve(entry.target)}
   });
  },{threshold:.1,rootMargin:"0px 0px -35px 0px"});
  all.forEach(el=>io.observe(el));
 }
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