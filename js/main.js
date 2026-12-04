const TAKMIR_WHATSAPP = ""; // Isi nomor resmi format 628xxxxxxxxxx sebelum mengaktifkan WhatsApp.
const prayerLabels=[["Fajr","Subuh"],["Sunrise","Terbit"],["Dhuhr","Zuhur"],["Asr","Asar"],["Maghrib","Magrib"],["Isha","Isya"]];
function updateDate(){const n=document.getElementById('todayDate');if(n)n.textContent=new Intl.DateTimeFormat('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Jakarta'}).format(new Date());document.querySelectorAll('#year').forEach(x=>x.textContent=new Date().getFullYear())}
async function loadPrayerTimes(){const status=document.getElementById('prayerStatus'),foot=document.getElementById('prayerFootnote'),box=document.getElementById('prayerTimes');if(!box)return;try{const r=await fetch('https://api.aladhan.com/v1/timingsByCity?city=Yogyakarta&country=Indonesia&method=20');if(!r.ok)throw Error();const j=await r.json();if(j.code!==200)throw Error();box.innerHTML=prayerLabels.map(([k,l])=>`<div class="prayer-time"><span>${l}</span><strong>${(j.data.timings[k]||'--:--').split(' ')[0]}</strong></div>`).join('');if(status)status.textContent='Jadwal salat hari ini';if(foot)foot.textContent='Sumber: Aladhan, wilayah Yogyakarta. Cocokkan dengan jadwal resmi takmir.'}catch(e){if(status)status.textContent='Jadwal belum dapat dimuat';if(foot)foot.textContent='Periksa koneksi internet. Jadwal perlu dicocokkan dengan ketetapan takmir.'}}
document.querySelectorAll('[data-slideshow]').forEach(slide=>{const imgs=[...slide.querySelectorAll('img')],dots=slide.querySelector('.slide-dots');let index=0,timer;function show(i){index=(i+imgs.length)%imgs.length;imgs.forEach((im,n)=>im.classList.toggle('is-active',n===index));if(dots)[...dots.children].forEach((b,n)=>b.setAttribute('aria-current',String(n===index)))}if(dots)imgs.forEach((_,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Tampilkan foto ${i+1}`);b.addEventListener('click',()=>{show(i);restart()});dots.append(b)});slide.querySelector('.prev')?.addEventListener('click',()=>{show(index-1);restart()});slide.querySelector('.next')?.addEventListener('click',()=>{show(index+1);restart()});function restart(){clearInterval(timer);timer=setInterval(()=>show(index+1),Number(slide.dataset.interval)||4500)}show(0);restart();slide.addEventListener('mouseenter',()=>clearInterval(timer));slide.addEventListener('mouseleave',restart);document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInterval(timer);else restart()})});
// Navigation state: active item follows both click/hash and the section in view.
const toggle=document.getElementById('menuToggle'),nav=document.getElementById('mainNav');
function setActiveLink(link){
 if(!nav)return;
 nav.querySelectorAll('.nav-link').forEach(a=>{
  a.classList.remove('active');
  a.removeAttribute('aria-current');
 });
 if(link){
  link.classList.add('active');
  link.setAttribute('aria-current','page');
 }
}
if(nav){
 const links=[...nav.querySelectorAll('.nav-link')];
 const hrefOf=a=>a.getAttribute('href')||'';
 const page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
 const hash=decodeURIComponent(location.hash||'');
 const findHref=href=>links.find(a=>hrefOf(a)===href);
 const pageActive={
  'layanan.html':()=>findHref('layanan.html'),
  'artikel.html':()=>findHref('artikel.html'),
  'galeri.html':()=>findHref('galeri.html'),
  'zikir.html':()=>findHref('artikel.html')
 };
 if(pageActive[page]) setActiveLink(pageActive[page]());
 else if(page==='index.html' && hash) setActiveLink(findHref(hash));
 else if(page==='index.html') setActiveLink(findHref('index.html'));

 if(page==='index.html'){
  const sectionIds=['jadwal','profil','sejarah','kegiatan','dakwah','kontak'];
  const sections=sectionIds.map(id=>document.getElementById(id)).filter(Boolean);
  let clickLockUntil=0;
  // Immediately reflect a click; scrolling then takes over and tracks the visible section.
  links.forEach(link=>{
   const href=hrefOf(link);
   if(href.startsWith('#')){
    link.addEventListener('click',()=>{
     setActiveLink(link);
     clickLockUntil=Date.now()+650;
    });
   }
  });
  function updateActiveFromScroll(){
   if(Date.now()<clickLockUntil)return;
   const activationLine=Math.min(window.innerHeight*0.34,220);
   let current=null;
   for(const section of sections){
    const rect=section.getBoundingClientRect();
    if(rect.top<=activationLine) current=section;
    else break;
   }
   if(!current){
    setActiveLink(findHref('index.html'));
    return;
   }
   const target=current.id;
   const href=target==='dakwah'?'artikel.html':'#'+target;
   const link=findHref(href);
   if(link)setActiveLink(link);
  }
  let scrollQueued=false;
  window.addEventListener('scroll',()=>{
   if(scrollQueued)return;
   scrollQueued=true;
   requestAnimationFrame(()=>{
    updateActiveFromScroll();
    scrollQueued=false;
   });
  },{passive:true});
  window.addEventListener('resize',updateActiveFromScroll);
  window.addEventListener('hashchange',()=>{
   const link=findHref(location.hash);
   if(link){setActiveLink(link);clickLockUntil=Date.now()+650;}
   else updateActiveFromScroll();
  });
  // Correct state on initial load, including direct links to an anchored section.
  if(hash&&findHref(hash)) setActiveLink(findHref(hash));
  else updateActiveFromScroll();
 }
}
if(toggle&&nav){toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(nav.classList.contains('open')))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!toggle.contains(e.target)){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}})}
const form=document.getElementById('contactForm');if(form)form.addEventListener('submit',e=>{e.preventDefault();if(!TAKMIR_WHATSAPP){alert('Nomor WhatsApp resmi takmir belum diatur.');return}const name=document.getElementById('visitorName').value.trim(),topic=document.getElementById('visitorTopic').value,msg=document.getElementById('visitorMessage').value.trim();window.open(`https://wa.me/${TAKMIR_WHATSAPP}?text=${encodeURIComponent(`Assalamu'alaikum, saya ${name}.\nTopik: ${topic}\nPesan: ${msg}`)}`,'_blank','noopener')});updateDate();loadPrayerTimes();
