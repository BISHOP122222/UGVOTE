// Uganda Votes 2026 — Shared JS
(function(){
  const drawer = document.getElementById('drawer');
  const btn = document.querySelector('.hamburger');
  window.toggleMenu = function(){ if(!drawer) return; const hidden = drawer.hasAttribute('hidden'); if(hidden){drawer.removeAttribute('hidden');} else {drawer.setAttribute('hidden','');} };
  if(drawer){ drawer.addEventListener('click', (e)=>{ if(e.target.matches('a')) drawer.setAttribute('hidden',''); }); }
  if(btn){ document.addEventListener('keydown', (e)=>{ if(e.key==='Escape' && drawer && !drawer.hasAttribute('hidden')) drawer.setAttribute('hidden',''); }); }
  // Focus target for in-page navigation
  if(location.hash){ const el = document.querySelector(location.hash); if(el) el.setAttribute('tabindex','-1'); }
})();
