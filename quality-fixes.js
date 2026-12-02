document.addEventListener('DOMContentLoaded',()=>{
  // Keep the experience counter, but update it without replacing existing page nodes.
  const updateExperience=()=>{
    const now=new Date();
    const months=Math.max(0,(now.getFullYear()-2025)*12+now.getMonth()-7);
    const years=Math.floor(months/12), remainder=months%12;
    const value=(years?years+' year'+(years!==1?'s':''):'')+(years&&remainder?' ':'')+(remainder?remainder+' month'+(remainder!==1?'s':''):'')||'Less than a month';
    document.querySelectorAll('[data-experience]').forEach(el=>{el.textContent=value;});
  };
  updateExperience();
  // Escape closes the existing menu through its own button handler so all states stay in sync.
  document.addEventListener('keydown',event=>{
    if(event.key!=='Escape') return;
    const menu=document.getElementById('mobileMenu');
    const button=document.getElementById('menuBtn');
    if(menu?.classList.contains('open')) button?.click();
  });
  // Keep keyboard activation for project cards with explicit demo destinations.
  document.querySelectorAll('[data-demo-url]').forEach(card=>{
    card.addEventListener('keydown',event=>{
      if(event.key==='Enter'){
        event.preventDefault();
        window.location.href=card.dataset.demoUrl;
      }
    });
  });
});
