(()=> {
 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const cardSelector=[
  ".service",".card",".plan",".portfolio-card",".review-card",".faq-item",".stat-card",
  ".step",".sample-card",".order-nudge-card",".mini-promo-card",".greeting-promo-card",
  ".founder-card",".contact-panel",".integrations-frame",".ai-copy-card",".work-card",
  ".sample-preview",".linkme-preview",".lumi-preview",".greeting-demo-card",".mini-card",
  ".theme-browser",".theme-stage",".sitex-intro-shell",".notice",".order-callout",
  ".billing",".filters .filter",".tools",".services-shortcut",".services-shortcut-icon",
  ".contact",".order-nudge",".bottom"
 ].join(",");
 const sectionSelector=".hero-content,.hero-art,.section-head,.stats-grid,.services-grid,.portfolio-grid,.reviews-grid,.process,.samples,.pricing,.faq-wrap,.integrations-section,.theme-showcase,.sitex-intro-section,.order-nudge,.contact,.contact-panel,footer.arcade-footer";
 const all=[...new Set([...document.querySelectorAll(cardSelector),...document.querySelectorAll(sectionSelector)])];
 all.forEach((el,index)=>{
  if(el.dataset.sitexMotion==="1")return;
  el.dataset.sitexMotion="1";
  el.classList.add("sitex-enter");
  const siblings=el.parentElement?[...el.parentElement.children].filter(x=>x.matches(cardSelector)):[];
  const pos=Math.max(0,siblings.indexOf(el));
  el.style.setProperty("--sitex-delay",Math.min(pos,7)*65+"ms");
  if(!siblings.length)el.style.setProperty("--sitex-delay",Math.min(index%4,3)*45+"ms");
 });
 if(reduce||!("IntersectionObserver" in window)){
  all.forEach(el=>el.classList.add("sitex-entered"));
 }else{
  const io=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("sitex-entered");io.unobserve(entry.target)}
   });
  },{threshold:.08,rootMargin:"0px 0px -28px 0px"});
  all.forEach(el=>io.observe(el));
 }
 const footer=document.querySelector("footer.arcade-footer");
 if(footer&&window.matchMedia("(pointer:fine)").matches&&!reduce){
  footer.addEventListener("pointermove",e=>{
   const r=footer.getBoundingClientRect();
   footer.style.setProperty("--mx",(e.clientX-r.left)+"px");
   footer.style.setProperty("--my",(e.clientY-r.top)+"px");
  });
 }
})();