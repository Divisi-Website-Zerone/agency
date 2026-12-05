/* Verbatim client scripts from the Agency Creative preview export.
   Lenis itself is loaded from CDN in app/layout.tsx (beforeInteractive). */

/* Lenis — smooth scrolling. Anchor diarahkan lewat lenis.scrollTo dengan
   offset header sticky; kalau CDN gagal dimuat atau pengguna memilih
   reduced motion, halaman kembali ke scroll bawaan browser. */
(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce||typeof Lenis==='undefined'){
    if(!reduce) document.documentElement.style.scrollBehavior='smooth';
    return;
  }
  var lenis=new Lenis({duration:1.15,smoothWheel:true});
  function raf(time){ lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href');
      if(id.length>1){
        var target=document.querySelector(id);
        if(target){ e.preventDefault(); lenis.scrollTo(target,{offset:-96,duration:1.2}); }
      }else{ e.preventDefault(); lenis.scrollTo(0,{duration:1.2}); }
    });
  });
})();

var check='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';
var icWeb='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M3 9h18"/><path d="M6.3 6.8h.01M9.1 6.8h.01"/></svg>';
var icBiz='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 20.5h18"/><path d="M6 20.5v-5.5M11 20.5V6M16 20.5V10M21 20.5V3.5" stroke-linejoin="round"/></svg>';
var icApp='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.6 18.6h2.8"/></svg>';
var plans=[
 {name:"Website",icon:icWeb,desc:"Untuk company profile & landing page bisnis.",price:"Mulai 5",unit:" jt /proyek",pro:false,
  feats:["Desain UI custom, bukan template pasaran","CMS — update konten sendiri","Responsif & SEO dasar","Form kontak & WhatsApp","Garansi revisi minor 30 hari"]},
 {name:"Bisnis Digital",icon:icBiz,desc:"Website + sistem untuk operasional harian.",price:"Mulai 15",unit:" jt /proyek",pro:true,
  feats:["Semua fitur paket Website","CRM / sistem informasi custom","Integrasi payment gateway & API","Dashboard laporan real-time","Pelatihan tim & garansi 60 hari"]},
 {name:"Aplikasi",icon:icApp,desc:"Aplikasi web & mobile sesuai proses bisnis.",price:"Custom",unit:" /proyek",pro:false,
  feats:["Riset & desain UI/UX lengkap","Aplikasi web, Android, dan/atau iOS","Backend & database terstruktur","Pengujian & rilis bertahap","Maintenance & pengembangan lanjutan"]}
];
document.getElementById('priceGrid').innerHTML=plans.map(function(p){
  return '<article class="plan'+(p.pro?' pro':'')+'">'
    +(p.pro?'<span class="badge">Paling banyak dipilih</span>':'')
    +'<span class="plan-ic">'+p.icon+'</span>'
    +'<h3>'+p.name+'</h3><p class="desc">'+p.desc+'</p>'
    +'<div class="price">'+(p.price.indexOf('Mulai')===0?'<small style="font-size:17px">Mulai </small><sup>Rp</sup>'+p.price.replace('Mulai ','')+'<small>'+p.unit+'</small>':p.price+'<small>'+p.unit+'</small>')+'</div>'
    +'<ul>'+p.feats.map(function(f){return '<li><span class="ck">'+check+'</span><span>'+f+'</span></li>';}).join('')+'</ul>'
    +'<a class="btn '+(p.pro?'':'alt')+'" href="#konsultasi">Diskusikan paket ini</a></article>';
}).join('');

/* mobile menu */
var burger=document.getElementById('burger'), mnav=document.getElementById('mobileNav');
burger.addEventListener('click',function(){
  var open=mnav.classList.toggle('open');
  burger.setAttribute('aria-expanded',open?'true':'false');
});
mnav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){mnav.classList.remove('open');});});

/* dashboard timer — sesi fokus tim berjalan */
var secs=24*60+58, running=true, tEl=document.getElementById('timer');
function fmt(s){function p(n){return (n<10?'0':'')+n;} return p(Math.floor(s/3600))+':'+p(Math.floor(s%3600/60))+':'+p(s%60);}
setInterval(function(){ if(running){secs++; tEl.textContent=fmt(secs);} },1000);
document.getElementById('pauseBtn').addEventListener('click',function(){ running=!running; this.textContent=running?'Ⅱ':'▶'; });

/* form konsultasi — konfirmasi di halaman saja */
document.getElementById('ctaForm').addEventListener('submit',function(e){
  e.preventDefault();
  var v=document.getElementById('email').value.trim(), msg=document.getElementById('formMsg');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){ msg.style.color='#ff9d94'; msg.textContent='Masukkan alamat email yang valid dulu ya.'; return; }
  msg.style.color='#7ee3f7'; msg.textContent='Terima kasih! Permintaan konsultasi untuk '+v+' sudah kami terima — tim Agency Creative akan menghubungi maksimal 1×24 jam kerja.';
  this.reset();
});

/* marquee teknologi — baris atas berjalan ke kanan, baris bawah ke kiri.
   Kecepatan dasar konstan; scroll ke atas/bawah menambah kecepatan sesaat,
   lalu meluruh halus kembali ke kecepatan dasar. */
(function(){
  var rows=[].slice.call(document.querySelectorAll('.marquee-row'));
  if(!rows.length) return;
  var states=rows.map(function(row){
    return {track:row.querySelector('.marquee-track'),set:row.querySelector('.marquee-set'),
      dir:parseInt(row.getAttribute('data-dir'),10)||-1,offset:0,width:0};
  });
  function measure(){ states.forEach(function(st){ st.width=st.set?st.set.offsetWidth:0; }); }
  measure();
  window.addEventListener('resize',measure);
  states.forEach(function(st){ if(st.dir===1) st.offset=-st.width; st.track.style.transform='translate3d('+st.offset+'px,0,0)'; });

  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; /* hormati reduced motion: tampil statis */

  var boost=0,lastY=window.scrollY||window.pageYOffset;
  window.addEventListener('scroll',function(){
    var y=window.scrollY||window.pageYOffset;
    boost=Math.min(boost+Math.abs(y-lastY)*.28,150);
    lastY=y;
  },{passive:true});

  var inView=true,sec=document.getElementById('teknologi');
  if(sec&&'IntersectionObserver' in window){
    new IntersectionObserver(function(en){ inView=en[0].isIntersecting; },{rootMargin:'240px'}).observe(sec);
  }
  var BASE=42,prev=performance.now();
  function frame(now){
    var dt=Math.min((now-prev)/1000,.05); prev=now;
    boost*=Math.pow(.22,dt); if(boost<.5) boost=0;
    if(inView&&dt>0){
      var speed=BASE+boost;
      states.forEach(function(st){
        if(!st.width){ measure(); if(!st.width) return; }
        st.offset+=st.dir*speed*dt;
        if(st.dir===1){ if(st.offset>=0) st.offset-=st.width; }
        else if(st.offset<=-st.width){ st.offset+=st.width; }
        st.track.style.transform='translate3d('+st.offset.toFixed(2)+'px,0,0)';
      });
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* parallax hero — saat halaman di-scroll, keempat ornamen bergerak keluar
   menuju sudut masing-masing (kiri/kanan atas & bawah), sejauh progres
   scroll melewati hero. Animasi masuk ornamen memakai fill backwards,
   jadi transform inline ini mengambil alih begitu animasi masuk selesai;
   animasi mengambang (properti translate) tetap berjalan di atasnya. */
(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var hero=document.querySelector('.hero');
  if(!hero) return;
  var items=[
    {el:document.querySelector('.note-wrap'),x:-1,y:-1},
    {el:document.querySelector('.remind-wrap'),x:1,y:-1},
    {el:document.querySelector('.tasks-folder'),x:-1,y:1},
    {el:document.querySelector('.int-folder'),x:1,y:1}
  ].filter(function(i){ return i.el; });
  if(!items.length) return;
  var ticking=false;
  function update(){
    ticking=false;
    var rect=hero.getBoundingClientRect();
    var p=Math.min(Math.max(-rect.top/Math.max(rect.height,1),0),1);
    var small=window.innerWidth<=900;
    var dx=p*(small?44:120), dy=p*(small?30:84);
    items.forEach(function(i){
      i.el.style.transform='translate('+(i.x*dx).toFixed(1)+'px,'+(i.y*dy).toFixed(1)+'px)';
    });
  }
  window.addEventListener('scroll',function(){
    if(!ticking){ ticking=true; requestAnimationFrame(update); }
  },{passive:true});
  window.addEventListener('resize',update);
  update();
})();

/* parallax card besar keunggulan — saat di-scroll ke bawah, frame dashboard
   mulai dari zoom in (lebih besar) lalu zoom out halus
   sampai ukuran & posisi aslinya; scroll ke atas membalikkannya. */
(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var frame=document.querySelector('.dash-frame');
  if(!frame) return;
  var ticking=false;
  function update(){
    ticking=false;
    var rect=frame.getBoundingClientRect();
    var vh=window.innerHeight||document.documentElement.clientHeight;
    /* progres 0 saat tepi atas frame baru menyentuh bawah layar,
       1 saat frame hampir penuh terlihat (posisi akhirnya sekarang) */
    var p=(vh-rect.top)/(vh*.82);
    p=Math.min(Math.max(p,0),1);
    var eased=1-Math.pow(1-p,3);
    var scale=1.14-.14*eased;
    var ty=(1-eased)*-46;
    frame.style.transform='translate3d(0,'+ty.toFixed(1)+'px,0) scale('+scale.toFixed(4)+')';
  }
  window.addEventListener('scroll',function(){
    if(!ticking){ ticking=true; requestAnimationFrame(update); }
  },{passive:true});
  window.addEventListener('resize',update);
  update();
})();

/* menu melayang — hanya menu (tanpa logo / tombol header) yang muncul
   melayang di tengah atas setelah halaman di-scroll melewati header.
   Di posisi paling atas menu melayang sembunyi; header biasa yang tampil.
   Item aktif mengikuti section yang sedang terlihat. */
(function(){
  var nav=document.getElementById('floatNav');
  if(!nav) return;
  var links=[].slice.call(nav.querySelectorAll('a'));
  var sections=links.map(function(a){
    var id=a.getAttribute('href');
    return {link:a,el:id&&id.length>1?document.querySelector(id):null};
  }).filter(function(s){ return s.el; });
  /* urutkan mengikuti posisi di halaman (Keunggulan tampil sebelum Layanan) */
  var y0=window.scrollY||window.pageYOffset;
  sections.forEach(function(s){ s.top=s.el.getBoundingClientRect().top+y0; });
  sections.sort(function(a,b){ return a.top-b.top; });
  var ticking=false;
  function update(){
    ticking=false;
    var y=window.scrollY||window.pageYOffset;
    nav.classList.toggle('show',y>140);
    var current=null;
    sections.forEach(function(s){
      var r=s.el.getBoundingClientRect();
      if(r.top<=window.innerHeight*.45) current=s;
    });
    links.forEach(function(a){ a.classList.remove('active'); });
    if(current&&y>140) current.link.classList.add('active');
  }
  window.addEventListener('scroll',function(){
    if(!ticking){ ticking=true; requestAnimationFrame(update); }
  },{passive:true});
  window.addEventListener('resize',update);
  update();
})();

export {};
