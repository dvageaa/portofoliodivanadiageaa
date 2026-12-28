

const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const img=(src,alt)=>`<img src="${src}" alt="${alt}" loading="lazy" decoding="async" onerror="this.remove()">`;
$$('.foto').forEach(f=>{f.onerror=()=>f.remove();f.src=f.closest('.idcard')?FOTO_BADGE:FOTO});
let n=0;$('#nama').innerHTML=$('#nama').textContent.split(' ').map(w=>'<span style="display:block">'+[...w].map(h=>`<span aria-hidden="true" style="animation-delay:${n++*.06}s">${h}</span>`).join('')+'</span>').join('');
$('#identitas').innerHTML=IDENTITAS.map(t=>`<p>${t}</p>`).join('');
$('#bio').innerHTML=BIO.map(([a,b])=>`<div class="kartu${b.length>60||a==='Motto'||a==='Domisili'?' lebar':''}"><h3>${a}</h3><p>${b}</p></div>`).join('');
$('#time').innerHTML+=PENDIDIKAN.map(p=>`<article class="ev"><p class="mono">${[p.jenjang,p.tahun].filter(Boolean).join(', ')}</p><h3>${p.nama}</h3><p>${p.info}</p></article>`).join('');
$('#org').innerHTML=KEGIATAN.map((k,i)=>`<button class="org" data-i="${i}"><p class="jenis">${k.jenis}</p><h3>${k.nama}</h3>${k.peran?`<p><b>${k.peran}</b></p>`:''}${k.periode?`<p>${k.periode}</p>`:''}</button>`).join('');
const asli=[...$('#org').children];
if(!still)for(let n=0;n<2;n++)asli.forEach(c=>{const d=c.cloneNode(true);d.tabIndex=-1;d.setAttribute('aria-hidden','true');$('#org').append(d)});
$('#skill').innerHTML=['Yang aku suka','Teknis','Alat dan teknologi','Desain dan kreativitas','Komunikasi','Kolaborasi','Sedang dipelajari'].map(k=>`<div><h3>${k}</h3>${KEAHLIAN[k].map(x=>`<span>${x}</span>`).join('')}</div>`).join('');
$('#sosial').innerHTML=SOSIAL.filter(s=>s[1]).map(([a,u])=>`<a class="btn mag" href="${u}" target="_blank" rel="noopener">${a}</a>`).join('');

let lenis;
function buka(html,full){const m=$('#modal');$('#mc').innerHTML=html;m.classList.toggle('full',!!full);m.showModal();lenis&&lenis.stop()}
function tutup(){const m=$('#modal');if(still)return m.close();m.classList.add('out');setTimeout(()=>m.close(),230)}
$('#x').onclick=tutup;$('#modal').oncancel=e=>{e.preventDefault();tutup()};
$('#modal').onclose=()=>{$('#modal').classList.remove('out');$('#mc').innerHTML='';lenis&&lenis.start()};
$('#modal').onclick=e=>{if(e.target.id==='modal')tutup()};
$$('.org').forEach(el=>el.onclick=e=>{if(e.detail)el.blur();const k=KEGIATAN[el.dataset.i];buka(`<h3 id="mt">${k.nama}</h3><p class="mono">${k.jenis}</p>${k.peran?`<p><b>Posisi:</b> ${k.peran}</p>`:''}${k.periode?`<p><b>Periode:</b> ${k.periode}</p>`:''}${k.deskripsi?`<p>${k.deskripsi}</p>`:''}<p><b>Kontribusi:</b> ${k.kontribusi}</p>${k.foto?img(k.foto,k.nama):''}`)});
(()=>{const t=$('#org');if(still)return;
let id=0,lalu=0,pos=0,tampak=false,fokus=false,ditekan=false,sampai=0;
function gerak(w){id=requestAnimationFrame(gerak);const dt=Math.min(w-lalu,50);lalu=w;
if(fokus||ditekan||w<sampai||$('#modal').open){pos=t.scrollLeft;return}
const panjang=t.children[asli.length].offsetLeft-t.children[0].offsetLeft;pos=(pos+dt*.04)%panjang;t.scrollLeft=pos}
new IntersectionObserver(e=>{tampak=e[0].isIntersecting;if(tampak&&!id){lalu=performance.now();id=requestAnimationFrame(gerak)}if(!tampak&&id){cancelAnimationFrame(id);id=0}}).observe(t);
const tunda=()=>sampai=performance.now()+1500;
t.addEventListener('focusin',e=>fokus=e.target.matches(':focus-visible'));t.addEventListener('focusout',()=>fokus=false);
t.addEventListener('pointerdown',()=>ditekan=true);
['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>{if(ditekan){ditekan=false;tunda()}}));
['touchstart','touchmove','touchend','wheel'].forEach(n=>t.addEventListener(n,tunda,{passive:true}));
})();

const layar=(p,besar)=>p.tur?`<div class="hidup"><video src="${p.tur}" poster="${p.gambar}" muted loop playsinline ${besar?'autoplay controls':'data-auto'}></video></div>`
:`<div class="laptop"><div class="kaca"><img src="${p.panjang}" alt="Seluruh halaman ${p.judul}" loading="lazy" decoding="async"></div><i></i></div>`;
$('#proj').innerHTML=PROYEK.filter(p=>!p.video).map((p,i)=>`<button class="work" data-i="${i}">${layar(p)}<p class="mono">${p.kategori}</p><h3>${p.judul}</h3><p>${p.deskripsi}</p></button>`).join('');
$$('.work').forEach(el=>{const p=PROYEK[el.dataset.i],bg=()=>$('#karya').style.background=p.warna;el.onmouseenter=el.onfocus=bg;
el.onclick=()=>buka(`<h3 id="mt">${p.judul}</h3><p class="mono">${[p.kategori,p.tahun,p.peran].filter(Boolean).join(', ')}</p><p>${p.deskripsi}</p>${p.teknologi?`<p><b>Teknologi:</b> ${p.teknologi}</p>`:''}${p.tur||p.panjang?layar(p,true):p.video?`<video src="${p.video}" controls playsinline preload="none" style="width:100%"></video>`:(p.galeri||[p.gambar]).map(g=>img(g,p.judul)).join('')}<div class="row">${p.demo?`<a class="btn fill" href="${p.demo}" target="_blank" rel="noopener">Lihat Demo</a>`:''}${p.repo?`<a class="btn" href="${p.repo}" target="_blank" rel="noopener">Buka GitHub</a>`:''}</div>`)});

let kategori='Semua',aktif=[],kini=0;
function lihat(i){kini=(i+aktif.length)%aktif.length;const c=aktif[kini];buka(`${img(c.gambar,c.judul)}<h3 id="mt">${c.judul}</h3><p>${[c.penerbit,c.tanggal,c.kategori].filter(Boolean).join(', ')}</p><p class="mono">${kini+1} dari ${aktif.length}. Pakai tombol panah untuk berpindah.</p>`,true)}
function sertif(){const q=$('#cari').value.toLowerCase();aktif=SERTIFIKAT.filter(c=>(kategori==='Semua'||c.kategori===kategori)&&`${c.judul} ${c.penerbit||''}`.toLowerCase().includes(q));
$('#certs').innerHTML=aktif.map((c,i)=>`<button class="cert" data-i="${i}">${img(c.gambar,c.judul)}<h3>${c.judul}</h3><p class="mono">${c.kategori||''}</p></button>`).join('')||'<p>Tidak ada sertifikat yang cocok.</p>';
$$('.cert').forEach(el=>{el.onclick=()=>{if($('#modal').open)return;lihat(+el.dataset.i)};
el.onpointermove=e=>{if(still||e.pointerType!=='mouse')return;const r=el.getBoundingClientRect();el.style.transform=`perspective(700px) rotateY(${(e.clientX-r.left)/r.width*14-7}deg) rotateX(${7-(e.clientY-r.top)/r.height*14}deg)`};
el.onpointerleave=()=>el.style.transform=''})}
const sebar=()=>{if(window.gsap&&!still)gsap.from('.cert',{x:i=>-i*260,z:-500,rotationY:-45,transformPerspective:900,opacity:0,stagger:.13,duration:1,ease:'power3.out',clearProps:'all'})};
const awal=SERTIFIKAT[0];
$('#certStart').innerHTML=awal?`<div style="max-width:520px;margin:auto;text-align:center"><div id="utama">${img(awal.gambar,awal.judul).replace('<img','<img style="width:100%"')}</div><button class="fill mag">Buka Arsip</button></div>`:'<div class="kipas"><i></i><i></i><i></i><p><b>Arsipnya masih disusun</b><br>Sertifikat asli akan tampil di sini.</p></div>';
if(awal){const buku=()=>{$('#certStart').hidden=true;$('#certWrap').hidden=false;sertif();sebar()};
$('#certStart button').onclick=()=>window.gsap&&!still?gsap.timeline({onComplete:buku}).to('#utama',{scale:1.18,duration:.45}).to('#utama',{x:-innerWidth*.3,scale:.7,opacity:0,duration:.45}):buku();
['Semua','Akademik','Kompetisi','Organisasi','Kursus','Pengembangan Profesional'].forEach(k=>{const b=document.createElement('button');b.textContent=k;b.setAttribute('aria-pressed',k===kategori);b.onclick=()=>{kategori=k;$$('#filter button').forEach(x=>x.setAttribute('aria-pressed',x===b));sertif();sebar()};$('#filter').append(b)});
$('#cari').oninput=sertif}
addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(!d)return;if($('#modal').open&&$('#modal').classList.contains('full'))lihat(kini+d);else if(e.target.closest&&e.target.closest('.track'))e.target.closest('.track').scrollBy({left:d*300,behavior:'smooth'})});
addEventListener('dragstart',e=>{if(e.target.closest&&e.target.closest('.track'))e.preventDefault()});
addEventListener('pointermove',e=>{if(!still&&e.pointerType==='mouse'&&scrollY<innerHeight)requestAnimationFrame(()=>$$('[data-depth]').forEach(el=>el.style.translate=`${(.5-e.clientX/innerWidth)*el.dataset.depth}px ${(.5-e.clientY/innerHeight)*el.dataset.depth}px`))});
$$('a,button').forEach(a=>{a.addEventListener('pointerenter',()=>$('#cur').style.scale=1.8);a.addEventListener('pointerleave',()=>$('#cur').style.scale=1)});
$$('[data-go]').forEach(b=>b.onclick=()=>{const[id,d]=b.dataset.go.split(','),t=$('#'+id);t.scrollBy({left:d*t.clientWidth*.7,behavior:still?'auto':'smooth'})});
$$('.track').forEach(t=>{let x=null,moved=0;
t.onpointerdown=e=>{if(e.pointerType==='mouse'){x=e.clientX;moved=0}};
addEventListener('pointermove',e=>{if(x===null)return;const d=x-e.clientX;moved+=Math.abs(d);if(moved>5)t.style.scrollSnapType='none';t.scrollLeft+=d;x=e.clientX});
addEventListener('pointerup',()=>{x=null;t.style.scrollSnapType=''});
t.addEventListener('click',e=>{if(moved>5){e.stopPropagation();e.preventDefault();moved=0}},true)});

let antre=false;
addEventListener('scroll',()=>{if(antre)return;antre=true;requestAnimationFrame(()=>{$('#bar').style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight)||0})`;antre=false})},{passive:true});
const halus=matchMedia('(pointer:fine)').matches;
if(halus)addEventListener('pointermove',e=>$('#cur').style.translate=`${e.clientX-14}px ${e.clientY-14}px`,{passive:true});
// menu aktif mengikuti section yang sedang dibaca
const pantau=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('nav a').forEach(a=>a.classList.toggle('aktif',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('section[id]').forEach(el=>pantau.observe(el));
// sorot cahaya mengikuti kursor di card
addEventListener('pointermove',e=>{const k=e.target.closest&&e.target.closest('.kartu,.skills>div,.ev,.org');if(!k)return;const r=k.getBoundingClientRect();k.style.setProperty('--x',e.clientX-r.left+'px');k.style.setProperty('--y',e.clientY-r.top+'px')},{passive:true});
// percikan bintang saat diklik
addEventListener('click',e=>{if(still||!e.detail||$('#modal').open)return;for(let i=0;i<6;i++){const b=document.createElement('i');b.className='percik';b.textContent='✦';b.style.left=e.clientX-6+'px';b.style.top=e.clientY-10+'px';document.body.append(b);const t=i*Math.PI/3;b.animate([{opacity:1},{transform:`translate(${Math.cos(t)*40}px,${Math.sin(t)*40}px) scale(.4)`,opacity:0}],{duration:500,easing:'ease-out'}).onfinish=()=>b.remove()}});
// kartu identitas miring halus mengikuti kursor
const id=$('.idcard');if(!still){id.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=id.getBoundingClientRect();id.style.transform=`perspective(800px) rotateY(${(e.clientX-r.left)/r.width*12-6}deg) rotateX(${6-(e.clientY-r.top)/r.height*12}deg)`};id.onpointerleave=()=>id.style.transform=''}
// lensa sinar-X di hero
(()=>{const h=$('#hero'),x=$('#xray');
if(!still){h.addEventListener('pointermove',e=>{const r=h.getBoundingClientRect();x.style.setProperty('--lx',e.clientX-r.left+'px');x.style.setProperty('--ly',e.clientY-r.top+'px');x.style.setProperty('--r',e.target.closest('a,button')?'0px':'130px')});
['pointerleave','pointercancel','pointerup'].forEach(n=>h.addEventListener(n,e=>{if(n==='pointerleave'||e.pointerType!=='mouse')x.style.setProperty('--r','0px')}))}
})();
// partikel yang membentuk tulisan
(()=>{const cv=$('#sihir canvas'),c=cv.getContext('2d'),kataList=['DIVA','HALO!','NGODING','DESAIN','♥'],warna=['#FFFFFF','#F28CB8','#E5253A'];
let W,H,titik=[],ke=0,mx=-999,my=-999,id=0,tampak=false,ganti=0,khusus='';
function bentuk(){const o=document.createElement('canvas');o.width=W;o.height=H;const g=o.getContext('2d'),t=khusus||kataList[ke];
g.font='800 100px Syne,sans-serif';const u=Math.min(W*.86/g.measureText(t).width*100,H*(t==='♥'?.85:.5));
g.font=`800 ${u}px Syne,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(t,W/2,H/2);
const d=g.getImageData(0,0,W,H).data,maks=W<700?900:1700;let target,jarak=W<700?3:4;
do{jarak++;target=[];for(let y=0;y<H;y+=jarak)for(let x=0;x<W;x+=jarak)if(d[(y*W+x)*4+3]>128)target.push([x,y])}while(target.length>maks);
for(let i=target.length-1;i>0;i--){const k=Math.random()*(i+1)|0;[target[i],target[k]]=[target[k],target[i]]}
const n=target.length;
while(titik.length<n)titik.push({x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,w:warna[titik.length%3]});titik.length=n;
titik.forEach((p,i)=>{p.tx=target[i][0];p.ty=target[i][1]})}
function gambar(){c.clearRect(0,0,W,H);for(const w of warna){c.fillStyle=w;for(const p of titik)if(p.w===w)c.fillRect(p.x,p.y,3,3)}}
function jalan(t){id=requestAnimationFrame(jalan);if(t>ganti){if(ganti&&!khusus){ke=(ke+1)%kataList.length;bentuk()}ganti=t+4500}
for(const p of titik){const dx=p.x-mx,dy=p.y-my,q=dx*dx+dy*dy;if(q<9000){const f=(9000-q)/9000*5/(Math.sqrt(q)||1);p.vx+=dx*f;p.vy+=dy*f}
if(q>=9000&&Math.abs(p.tx-p.x)<.2&&Math.abs(p.ty-p.y)<.2&&Math.abs(p.vx)+Math.abs(p.vy)<.1)continue;p.vx=(p.vx+(p.tx-p.x)*.012)*.88;p.vy=(p.vy+(p.ty-p.y)*.012)*.88;p.x+=p.vx;p.y+=p.vy}gambar()}
function ukur(){W=cv.width=cv.clientWidth;H=cv.height=cv.clientHeight;bentuk();if(still){titik.forEach(p=>{p.x=p.tx;p.y=p.ty});gambar()}}
document.fonts.ready.then(()=>{ukur();let lebar=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lebar){lebar=innerWidth;ukur()}});
new IntersectionObserver(e=>{tampak=e[0].isIntersecting;if(still)return;if(tampak&&!id){ganti=0;id=requestAnimationFrame(jalan)}if(!tampak){cancelAnimationFrame(id);id=0}}).observe(cv)});
cv.onpointermove=cv.onpointerdown=e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top};
cv.onpointerleave=cv.onpointercancel=()=>mx=my=-999;
cv.onclick=e=>{if(!khusus)ke=(ke+1)%kataList.length;bentuk();ganti=performance.now()+4500;if(still){titik.forEach(p=>{p.x=p.tx;p.y=p.ty});gambar();return}
for(const p of titik){p.vx+=(Math.random()-.5)*40;p.vy+=(Math.random()-.5)*40}};
})();
// taman gravitasi: skill bisa dijatuhkan, diseret, dan dilempar
(()=>{const a=$('#arena');if(still)return;a.hidden=false;
let benda=[],id=0,diam=0,pegang=null,px=0,py=0;
function langkah(){const W=a.clientWidth,H=a.clientHeight;let gerak=0;
for(const o of benda){if(o===pegang)continue;o.vy+=.45;o.vx*=.99;o.x+=o.vx;o.y+=o.vy}
for(let n=0;n<3;n++){for(let i=0;i<benda.length;i++)for(let j=i+1;j<benda.length;j++){const p=benda[i],q=benda[j],ox=Math.min(p.x+p.w,q.x+q.w)-Math.max(p.x,q.x),oy=Math.min(p.y+p.h,q.y+q.h)-Math.max(p.y,q.y);if(ox<=0||oy<=0)continue;
const k=ox<oy?'x':'y',v='v'+k,arah=p[k]<q[k]?-1:1,d=Math.min(ox,oy)/2;if(p!==pegang)p[k]+=arah*d;if(q!==pegang)q[k]-=arah*d;const r=(p[v]+q[v])/2;p[v]=q[v]=r*.9}
for(const o of benda){if(o.x<0){o.x=0;o.vx*=-.5}if(o.x>W-o.w){o.x=W-o.w;o.vx*=-.5}if(o.y>H-o.h){o.y=H-o.h;o.vy=o.vy>2?-o.vy*.35:0;o.vx*=.85}}}
for(const o of benda){o.el.style.transform=`translate(${o.x}px,${o.y}px)`;gerak=Math.max(gerak,Math.abs(o.x-o.lx)+Math.abs(o.y-o.ly));o.lx=o.x;o.ly=o.y}
diam=gerak<.3&&!pegang?diam+1:0;id=diam<40?requestAnimationFrame(langkah):0}
const bangun=()=>{diam=0;if(!id)id=requestAnimationFrame(langkah)};
const jatuh=()=>{a.innerHTML='';benda=[];
const W=a.clientWidth;Object.values(KEAHLIAN).flat().forEach((t,i)=>{const el=document.createElement('span');el.textContent=t;el.className='bola w'+i%3;a.append(el);const o={el,w:el.offsetWidth,h:el.offsetHeight,x:Math.random()*Math.max(0,W-el.offsetWidth),y:-i*34,vx:Math.random()*4-2,vy:0,lx:0,ly:0};benda.push(o);
el.onpointerdown=e=>{pegang=o;px=e.clientX;py=e.clientY;el.setPointerCapture(e.pointerId);bangun()};
el.onpointermove=e=>{if(pegang!==o)return;o.vx=e.clientX-px;o.vy=e.clientY-py;o.x+=o.vx;o.y+=o.vy;px=e.clientX;py=e.clientY};
el.onpointerup=el.onpointercancel=()=>{pegang=null;o.vx=Math.max(-25,Math.min(25,o.vx));o.vy=Math.max(-25,Math.min(25,o.vy));bangun()}});bangun()};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();jatuh()}},{threshold:.5}).observe(a)})();
const jeda=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)));$$('section,.marq').forEach(el=>jeda.observe(el));
if(!still)$$('.mag').forEach(m=>{m.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=m.getBoundingClientRect();m.style.translate=`${(e.clientX-r.left-r.width/2)*.25}px ${(e.clientY-r.top-r.height/2)*.4}px`};m.onpointerleave=()=>m.style.translate=''});

if(window.gsap&&!still){gsap.registerPlugin(ScrollTrigger);
$$('.kin p').forEach((p,i)=>gsap.fromTo(p,{color:'#FFFFFF40',x:i%2?40:-10,y:24},{color:'#FFFFFF',x:0,y:0,scrollTrigger:{trigger:p,start:'top 85%',end:'top 45%',scrub:true}}));
gsap.from('#prog',{scaleY:0,ease:'none',scrollTrigger:{trigger:'#time',start:'top 70%',end:'bottom 70%',scrub:true}});
$$('h2').forEach(h=>{h.setAttribute('aria-label',h.textContent);h.innerHTML=h.textContent.split(' ').map(k=>`<span class="kata" aria-hidden="true">${[...k].map(x=>`<span class="huruf">${x}</span>`).join('')}</span>`).join(' ');
gsap.from(h.querySelectorAll('.huruf'),{opacity:0,y:50,duration:.6,stagger:.025,ease:'back.out(2)',clearProps:'all',scrollTrigger:{trigger:h,start:'top 88%'}})});
gsap.from('.skills>div',{opacity:0,y:80,rotationX:-70,transformPerspective:700,duration:.8,stagger:.1,clearProps:'all',scrollTrigger:{trigger:'#skill',start:'top 80%'}});
gsap.from('#proj>.work',{opacity:0,x:120,duration:.8,stagger:.15,clearProps:'all',scrollTrigger:{trigger:'#proj',start:'top 80%'}});
const komet=document.createElement('i');komet.id='komet';komet.textContent='✦';komet.setAttribute('aria-hidden','true');$('#time').append(komet);
gsap.to(komet,{y:()=>$('#time').offsetHeight,ease:'none',scrollTrigger:{trigger:'#time',start:'top 70%',end:'bottom 70%',scrub:true,invalidateOnRefresh:true}});
$$('.work').forEach(w=>{w.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=w.getBoundingClientRect();w.style.transform=`perspective(900px) rotateY(${(e.clientX-r.left)/r.width*8-4}deg) rotateX(${4-(e.clientY-r.top)/r.height*8}deg)`};w.addEventListener('pointerleave',()=>w.style.transform='')});
$$('.ev').forEach(e=>gsap.from(e,{opacity:0,y:36,duration:.8,clearProps:'all',scrollTrigger:{trigger:e,start:'top 88%'}}));
gsap.from('.photo',{clipPath:'inset(0 0 100% 0)',duration:1.1,scrollTrigger:{trigger:'.photo',start:'top 75%'}});
gsap.from('#tentang p,.kartu',{opacity:0,y:28,duration:.7,stagger:.09,clearProps:'all',scrollTrigger:{trigger:'#tentang h2',start:'top 75%'}});
gsap.from('.org',{opacity:0,x:60,duration:.6,stagger:.12,clearProps:'all',scrollTrigger:{trigger:'#org',start:'top 85%'}});
gsap.to('.marq div',{xPercent:-35,ease:'none',scrollTrigger:{trigger:'.marq',scrub:true}});
gsap.from('#kontak h2',{scale:.6,scrollTrigger:{trigger:'#kontak',start:'top 90%',end:'top 20%',scrub:true}});
halus&&$$('.shot').forEach(el=>{el.parentNode.addEventListener('pointerenter',()=>{el.style.filter='url(#warp)';gsap.fromTo('#disp',{attr:{scale:45}},{attr:{scale:0},duration:.8,overwrite:true,onComplete:()=>el.style.filter=''})})});
if(window.Lenis&&halus){lenis=new Lenis();document.documentElement.style.scrollBehavior='auto';lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));
$$('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();lenis.scrollTo(a.getAttribute('href'))})}
gsap.to('#foto',{scale:1.12,scrollTrigger:{trigger:'#tentang',scrub:true}})}


// lubang hitam: tahan di area kosong, lepaskan untuk mengembalikan
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
let waktu=0,lubang=null,anim=[],x0=0,y0=0;
const lepas=()=>{clearTimeout(waktu);if(!lubang)return;const l=lubang;lubang=null;document.body.classList.remove('tersedot');
anim.forEach((a,i)=>{a.updatePlaybackRate(-2.5);a.play();a.onfinish=()=>a.cancel()});anim=[];
l.animate([{scale:1,opacity:1},{scale:30,opacity:0}],{duration:600,easing:'ease-out'}).onfinish=()=>l.remove()};
function sedot(){document.body.classList.add('tersedot');lubang=document.createElement('i');lubang.className='lubang';lubang.style.left=x0+'px';lubang.style.top=y0+'px';document.body.append(lubang);
lubang.animate([{scale:0},{scale:1}],{duration:500,fill:'forwards'});
const semua=[...document.querySelectorAll('.kartu,.org,.ev,.skills>div,.work,.idcard,.tag,.photo,h1,h2,.kin p,.row>*,#hero>div>p,nav a,#sihir canvas,.marq')];
anim=semua.filter(el=>{const r=el.getBoundingClientRect();return r.width&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth&&!semua.some(o=>o!==el&&o.contains(el))}).map((el,i)=>{const r=el.getBoundingClientRect();
return el.animate([{translate:'0px 0px',scale:1,rotate:'0deg',opacity:1},{translate:`${x0-r.left-r.width/2}px ${y0-r.top-r.height/2}px`,scale:.03,rotate:(i%2?120:-120)+'deg',opacity:.2}],{duration:1100,delay:i*25,easing:'cubic-bezier(.6,0,.9,.4)',fill:'both'})})}
addEventListener('pointerdown',e=>{if(e.button||e.target.closest('a,button,input,video,dialog,.track,.bola,#arena,canvas,.idcard'))return;x0=e.clientX;y0=e.clientY;waktu=setTimeout(sedot,550)});
addEventListener('pointermove',e=>{if(!lubang&&Math.hypot(e.clientX-x0,e.clientY-y0)>12)clearTimeout(waktu)},{passive:true});
['pointerup','pointercancel','blur'].forEach(n=>addEventListener(n,lepas));
addEventListener('contextmenu',e=>{if(lubang)e.preventDefault()});
})();

// pilihan Project / Video Editing
(()=>{const panel=$('#panel-video');
panel.innerHTML=PROYEK.filter(p=>p.video).map(p=>`<figure><video src="${p.video}" poster="${p.gambar}" controls playsinline preload="metadata"></video><figcaption><h3>${p.judul}</h3><p>${p.kategori}</p></figcaption></figure>`).join('');
const semua=[...panel.querySelectorAll('video')];
semua.forEach(v=>v.addEventListener('play',()=>semua.forEach(o=>o!==v&&o.pause())));
new IntersectionObserver(e=>{if(!e[0].isIntersecting&&!document.fullscreenElement)semua.forEach(v=>v.pause())}).observe($('#karya'));
$$('[data-tab]').forEach(b=>b.onclick=()=>{const video=b.dataset.tab==='video';
$$('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',x===b));
$('#panel-proj').hidden=video;panel.hidden=!video;if(!video)semua.forEach(v=>v.pause());
const p=video?panel:$('#panel-proj');if(!still)p.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:500,easing:'ease-out'});
window.ScrollTrigger&&ScrollTrigger.refresh()})})();

// tur museum berputar hanya saat terlihat
const lihatTur=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting&&!still)v.play().catch(()=>{});else v.pause()}),{threshold:.3});
$$('video[data-auto]').forEach(v=>{v.muted=true;lihatTur.observe(v)});
