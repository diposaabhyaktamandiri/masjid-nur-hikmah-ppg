const TAKMIR_WHATSAPP = ""; // Isi nomor resmi format 628xxxxxxxxxx sebelum mengaktifkan WhatsApp.
const prayerLabels=[["Fajr","Subuh"],["Sunrise","Terbit"],["Dhuhr","Zuhur"],["Asr","Asar"],["Maghrib","Magrib"],["Isha","Isya"]];
function updateDate(){const n=document.getElementById('todayDate');if(n)n.textContent=new Intl.DateTimeFormat('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Jakarta'}).format(new Date());document.querySelectorAll('#year').forEach(x=>x.textContent=new Date().getFullYear())}
async function loadPrayerTimes(){const status=document.getElementById('prayerStatus'),foot=document.getElementById('prayerFootnote'),box=document.getElementById('prayerTimes');if(!box)return;try{const r=await fetch('https://api.aladhan.com/v1/timingsByCity?city=Yogyakarta&country=Indonesia&method=20');if(!r.ok)throw Error();const j=await r.json();if(j.code!==200)throw Error();box.innerHTML=prayerLabels.map(([k,l])=>`<div class="prayer-time"><span>${l}</span><strong>${(j.data.timings[k]||'--:--').split(' ')[0]}</strong></div>`).join('');if(status)status.textContent='Jadwal salat hari ini';if(foot)foot.textContent='Sumber: Aladhan, wilayah Yogyakarta. Cocokkan dengan jadwal resmi takmir.'}catch(e){if(status)status.textContent='Jadwal belum dapat dimuat';if(foot)foot.textContent='Periksa koneksi internet. Jadwal perlu dicocokkan dengan ketetapan takmir.'}}
document.querySelectorAll('[data-slideshow]').forEach(slide=>{const imgs=[...slide.querySelectorAll('img')],dots=slide.querySelector('.slide-dots');let index=0,timer;function show(i){index=(i+imgs.length)%imgs.length;imgs.forEach((im,n)=>im.classList.toggle('is-active',n===index));if(dots)[...dots.children].forEach((b,n)=>b.setAttribute('aria-current',String(n===index)))}if(dots)imgs.forEach((_,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Tampilkan foto ${i+1}`);b.addEventListener('click',()=>{show(i);restart()});dots.append(b)});slide.querySelector('.prev')?.addEventListener('click',()=>{show(index-1);restart()});slide.querySelector('.next')?.addEventListener('click',()=>{show(index+1);restart()});function restart(){clearInterval(timer);timer=setInterval(()=>show(index+1),Number(slide.dataset.interval)||4500)}show(0);restart();slide.addEventListener('mouseenter',()=>clearInterval(timer));slide.addEventListener('mouseleave',restart);document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInterval(timer);else restart()})});
// Navigation state: exactly one menu item is active on every page.
const toggle=document.getElementById('menuToggle'),nav=document.getElementById('mainNav');
function setActiveLink(link){if(!nav)return;nav.querySelectorAll('.nav-link').forEach(a=>{a.classList.remove('active');a.removeAttribute('aria-current')});if(link){link.classList.add('active');link.setAttribute('aria-current','page')}}
if(nav){
 const links=[...nav.querySelectorAll('.nav-link')];
 const path=location.pathname.split('/').pop()||'index.html';
 const hash=decodeURIComponent(location.hash||'');
 const pageTargets={
  'layanan.html':a=>a.getAttribute('href')==='layanan.html',
  'artikel.html':a=>a.getAttribute('href')==='artikel.html',
  'zikir.html':a=>a.getAttribute('href')==='artikel.html',
  'galeri.html':a=>a.getAttribute('href')==='galeri.html'
 };
 if(pageTargets[path]) setActiveLink(links.find(pageTargets[path]));
 else if(path==='index.html' && hash){setActiveLink(links.find(a=>a.getAttribute('href')===hash));}
 else if(path==='index.html') setActiveLink(links.find(a=>a.getAttribute('href')==='index.html'));
 if(path==='index.html'){
  const sections=['profil','sejarah','jadwal','kegiatan','dakwah','kontak'].map(id=>document.getElementById(id)).filter(Boolean);
  if('IntersectionObserver' in window){
   const observer=new IntersectionObserver(entries=>{
    const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
    if(visible){const target=visible.target.id;const link=links.find(a=>a.getAttribute('href')==='#'+target || (target==='dakwah'&&a.getAttribute('href')==='artikel.html'));if(link)setActiveLink(link)}
   },{rootMargin:'-25% 0px -60% 0px',threshold:[0,.1,.25,.5]});
   sections.forEach(section=>observer.observe(section));
  }
  links.filter(a=>a.hash && a.pathname===location.pathname).forEach(a=>a.addEventListener('click',()=>setActiveLink(a)));
  window.addEventListener('hashchange',()=>{const link=links.find(a=>a.getAttribute('href')===location.hash);if(link)setActiveLink(link)});
 }
}
if(toggle&&nav){toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(nav.classList.contains('open')))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!toggle.contains(e.target)){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}})}
const form=document.getElementById('contactForm');if(form)form.addEventListener('submit',e=>{e.preventDefault();if(!TAKMIR_WHATSAPP){alert('Nomor WhatsApp resmi takmir belum diatur.');return}const name=document.getElementById('visitorName').value.trim(),topic=document.getElementById('visitorTopic').value,msg=document.getElementById('visitorMessage').value.trim();window.open(`https://wa.me/${TAKMIR_WHATSAPP}?text=${encodeURIComponent(`Assalamu'alaikum, saya ${name}.\nTopik: ${topic}\nPesan: ${msg}`)}`,'_blank','noopener')});updateDate();loadPrayerTimes();
