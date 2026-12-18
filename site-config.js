window.AV_CONFIG = window.AV_CONFIG || {};
window.loadAVConfig = async function(){
  try { const r=await fetch('/api/config',{cache:'no-store'}); if(!r.ok) throw new Error(); window.AV_CONFIG=await r.json(); }
  catch(e){ window.AV_CONFIG={siteName:'AV Kids Education',tagline:'Fun to Watch, Easy to Learn!',welcomeMessage:'Welcome to AV Kids Education',heroText:'Playful learning for every child.',islEnabled:true,voiceEnabled:true,adsEnabled:false,appearance:'light',videoUrl:'',worksheetsUrl:'worksheets.html',featuredLesson:'A — Apple'}; }
  document.querySelectorAll('[data-av-site]').forEach(e=>e.textContent=window.AV_CONFIG.siteName||'AV Kids Education');
  document.querySelectorAll('[data-av-tagline]').forEach(e=>e.textContent=window.AV_CONFIG.tagline||'Fun to Watch, Easy to Learn!');
  document.querySelectorAll('[data-av-welcome]').forEach(e=>e.textContent=window.AV_CONFIG.welcomeMessage||'Welcome to AV Kids Education');
  document.querySelectorAll('[data-av-hero]').forEach(e=>e.textContent=window.AV_CONFIG.heroText||'');
  if(window.AV_CONFIG.appearance==='dark') document.documentElement.classList.add('av-dark'); else document.documentElement.classList.remove('av-dark');
  document.querySelectorAll('[data-av-isl]').forEach(e=>e.hidden=!window.AV_CONFIG.islEnabled);
  document.querySelectorAll('[data-av-ads]').forEach(e=>e.hidden=!window.AV_CONFIG.adsEnabled);
  return window.AV_CONFIG;
};
window.avSpeak=function(t){ if(!window.AV_CONFIG.voiceEnabled || !('speechSynthesis' in window)) return; speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(t); u.lang='en-US'; u.rate=.8; speechSynthesis.speak(u); };
document.addEventListener('DOMContentLoaded',()=>window.loadAVConfig());
