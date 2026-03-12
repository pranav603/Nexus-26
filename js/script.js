window.addEventListener('load', () => {
  setTimeout(() => { const l=document.getElementById('loader'); l.style.opacity='0'; setTimeout(()=>l.style.display='none',600); }, 1500);
});
function showPage(id) {
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a=>a.classList.remove('active-link'));
  const el=document.getElementById('nav-'+id); if(el) el.classList.add('active-link');
  window.scrollTo({top:0,behavior:'smooth'}); setTimeout(initReveal,120);
}
function toggleDD(){document.getElementById('profileDD').classList.toggle('show');}
function closeDD(){document.getElementById('profileDD').classList.remove('show');}
document.addEventListener('click',e=>{if(!e.target.closest('.profile-btn')&&!e.target.closest('.profile-dropdown'))closeDD();});
function toggleMob(){document.getElementById('mobileNav').classList.toggle('show');}
function switchTab(day,btn){
  document.querySelectorAll('.schedule-day').forEach(d=>d.classList.remove('active'));
  document.getElementById('sched-'+day).classList.add('active');
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active')); btn.classList.add('active');
  setTimeout(initReveal,120);
}
function filterEvents(cat,btn){
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active')); btn.classList.add('active');
  document.querySelectorAll('.event-card').forEach(c=>{c.style.display=(cat==='all'||c.dataset.cat===cat)?'block':'none';});
}
function switchAuth(type){
  const login=type==='login';
  document.getElementById('loginForm').classList.toggle('active',login); document.getElementById('signupForm').classList.toggle('active',!login);
  document.getElementById('loginTab').classList.toggle('active',login); document.getElementById('signupTab').classList.toggle('active',!login);
}
function handleLogin(){showToast('⚡ Logged in successfully! Welcome back.');}
function handleSignup(){showToast('🎉 Account created! Welcome to NEXUS\'26.');}
function showToast(msg){const t=document.getElementById('toast');t.textContent=msg;t.style.transform='translateY(0)';t.style.opacity='1';setTimeout(()=>{t.style.transform='translateY(100px)';t.style.opacity='0';},3200);}
function openBrochure(){showToast('📄 Opening brochure...');window.open('https://www.w3.org/WAI/WCAG21/Techniques/pdf/pdf-sample.pdf','_blank');}
function initReveal(){
  const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}});},{threshold:0.08});
  document.querySelectorAll('.reveal:not(.visible)').forEach(el=>obs.observe(el));
}
initReveal();
window.addEventListener('scroll',()=>{
  document.getElementById('navbar').style.boxShadow=window.scrollY>10?'0 4px 30px rgba(106,17,203,0.12)':'0 2px 20px rgba(106,17,203,0.07)';
});
function openPDF(event){

  if(event === "hexahack"){
    window.open("assets/events/hexahack-details.pdf","_blank")
  }

  if(event === "robowars"){
    window.open("assets/events/robowars-details.pdf","_blank")
  }

}