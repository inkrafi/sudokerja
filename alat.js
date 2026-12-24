/* Dua alat untuk pekerjaan yang tidak berupa kode: rapat dengan klien, dan papan rancang sistem.
   Hitungannya ada di mesin.js (Mesin.rapat, Mesin.rancang). Berkas ini hanya tampilan dan tombolnya. */
const Alat=(()=>{
const gulirKe=e=>e?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
const PANAH='<svg viewBox="0 0 22 14" width="22" height="14" aria-hidden="true"><path d="M1 7h18M14 2l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

/* ---------- rapat ---------- */
function rapat(a,{m,D,W,simpan,periksa}) {
  const R=m.rapat, O=ORANG[R.lawan], nama=O.n; let S=D.rp=Mesin.rapatRapi(m,D.rp);
  const gelem=(k,t)=>`<div class="ob ${k}"><p>${t}</p></div>`, pandu=(baik,t)=>`<p class="ob pandu ${baik?'baik':'kurang'}"><b>${baik?'Tepat.':'Kurang pas.'}</b> ${t}</p>`;
  const obrolan=()=>{ let o=gelem('lawan',R.buka);
    if (R.babak) S.j.forEach((v,i)=>{ const x=R.babak[i].o[v]; if (i) o+=gelem('lawan',R.babak[i].k); o+=gelem('aku',x.t)+gelem('lawan',x.j)+pandu(x.y,x.k); });
    else S.t.forEach(i=>{ const x=R.tanya[i]; o+=gelem('aku',x.t)+gelem('lawan',x.j)+(x.c?`<p class="ob catat">${ik('ok',18)} <span><b>Dicatat:</b> ${x.c}</span></p>`:pandu(false,x.k)); });
    return o; };
  const simpulan=()=>{ const i=S.s.findIndex(x=>!x), sudah=R.simpul.map((x,n)=>S.s[n]?`<li><b>${x.n}:</b> ${x.o[x.b]}</li>`:'').join('');
    return `<section class="simpul"><h2>Catatan setelah rapat</h2>${sudah?`<ul>${sudah}</ul>`:''}${i<0?'<p>Catatannya lengkap. Orang yang tidak ikut rapat pun bisa memahaminya.</p>':`<fieldset class="tanya"><legend>${R.simpul[i].q}</legend>${R.simpul[i].o.map((t,x)=>`<button data-k="alat" data-v="simpul:${x}">${t}</button>`).join('')}<p id="alasan" role="status"></p></fieldset>`}</section>`; };
  function pilihan() { const st=Mesin.rapatStatus(m,S);
    if (st.selesai) return (R.tutup?`<div class="obrol">${gelem('lawan',R.tutup)}</div>`:'')+simpulan();
    if (st.gagal) return `<div class="galat"><b>${R.babak?'Rapatnya selesai, tetapi belum berhasil':'Waktunya habis'}</b><p>${st.gagal}</p></div><div class="baris"><button class="utama" data-k="alat" data-v="ulang">Ulangi rapatnya</button></div>`;
    if (R.babak) { const i=S.j.length; return `<fieldset class="tanya"><legend>Apa jawabanmu?</legend>${R.babak[i].o.map((x,n)=>`<button data-k="alat" data-v="jawab:${n}">${x.t}</button>`).join('')}</fieldset>`; }
    return `<fieldset class="tanya"><legend>Apa yang kamu tanyakan?</legend>${R.tanya.map((x,i)=>S.t.includes(i)||x.setelah!==undefined&&!S.t.includes(x.setelah)?'':`<button data-k="alat" data-v="tanya:${i}">${x.t}</button>`).join('')}</fieldset>`; }
  const meter=()=>{ if (!R.babak) { const n=R.jatah-S.t.length; return `<p class="sisa"><span aria-hidden="true">${Array.from({length:R.jatah},(_,i)=>`<i class="${i<n?'':'habis'}"></i>`).join('')}</span> ${n} pertanyaan lagi</p>`; }
    const u=Mesin.rapatUkur(m,S); return `<div class="ukr">${R.ukur.map(([n,,min],i)=>batang({n,v:u[i],t:String(u[i]),b:min,bt:`perlu ${min}`,maks:100,ok:u[i]>=min})).join('')}</div>`; };
  function lukis(gerak) { a.innerHTML=`<div class="bar"><span class="berkas teks">${R.tempat}</span><button data-k="awal">Ulangi dari awal</button></div><div class="rapat"><div class="tamu${R.babak?' lekat':''}"><div class="muka">${wajah(O.w,'#d8d8df')}</div><div><p class="siapa"><b>${nama}</b> ${O.p}</p>${meter()}</div></div>${R.babak&&S.j.length<R.babak.length&&S.j.length?`<div class="obrol" role="log">${obrolan()}${gelem('lawan',R.babak[S.j.length].k)}</div>`:`<div class="obrol" role="log">${obrolan()}</div>`}<div class="pilihan" tabindex="-1">${pilihan()}</div></div>`;
    periksa(Mesin.rapat(m,S)); if (gerak) { const l=a.querySelectorAll('.ob.aku'); gulirKe(gerak==='simpul'?a.querySelector('.simpul'):l[l.length-1]||a); a.querySelector('.pilihan')?.focus({preventScroll:true}); } }
  W.alat=v=>{ const [k,x]=v.split(':'), n=+x; W.pernah=1;
    if (k==='tanya'&&R.tanya[n]&&!S.t.includes(n)) { S.t.push(n); if (!R.tanya[n].c) { D.salah++; Suara.main('salah'); } else Suara.main('benar',S.t.length); lukis(1); }
    else if (k==='jawab') { const i=S.j.length, p=R.babak[i]?.o[n]; if (!p) return; S.j.push(n); if (!p.y) { D.salah++; Suara.main('salah'); } else Suara.main('benar',i); lukis(1); }
    else if (k==='simpul') { const i=S.s.findIndex(x=>!x), q=R.simpul[i]; if (!q) return; if (n===q.b) { S.s[i]=1; Suara.main('benar',i); lukis('simpul'); } else { D.salah++; Suara.main('salah'); const b=a.querySelector(`[data-v="simpul:${n}"]`); b.classList.add('salah'); b.disabled=true; a.querySelector('#alasan').textContent=q.k[n]; } }
    else if (k==='ulang') { D.salah++; S=D.rp=Mesin.rapatRapi(m,null); lukis(); a.scrollTop=0; } simpan(); };
  W.bebas=()=>{ D.rp=null; }; lukis(); }

/* ---------- papan rancang ---------- */
const batang=({n,v,t,b,bt,maks,ok,beda=''})=>`<div class="mt ${ok?'cukup':'kurang'}"><p><span>${n}</span><b>${t}</b>${beda}</p><div class="rel"><i style="width:${Math.max(1,Math.min(100,v/maks*100)).toFixed(1)}%"></i>${b===undefined?'':`<u style="left:${Math.min(100,b/maks*100).toFixed(1)}%"></u>`}</div><small>${ik(ok?'ok':'M6 6l12 12M18 6L6 18',14)} ${bt}</small></div>`;
function rancang(a,{m,D,W,simpan,periksa}) {
  const R=m.rancang; D.rc=Mesin.rancangRapi(m,D.rc); const F=Mesin.satuan; let lama=null;
  const kosong=()=>Mesin.rancang(m,D.rc.p).C.map(x=>({n:x.n,ok:false,k:''}));
  const peta=(macet=[])=>`<div class="peta">${R.peta(Mesin.rancang(m,D.rc.p).q).map(l=>`<div class="jalurp">${l.map((x,i)=>`<span class="lk">${i?PANAH:''}<span class="sm ${x.j||''}${macet.includes(x.i)?' macet':''}"><b>${x.n}</b>${x.s?`<small>${x.s}</small>`:''}</span></span>`).join('')}</div>`).join('')}</div>`;
  function hasil() { const e=a.querySelector('#rchasil'), pt=a.querySelector('#rcpeta'); if (!D.rc.h) { e.innerHTML=`<div class="siapj"><p>${lama?'Rancanganmu berubah. Jalankan lagi untuk melihat akibatnya.':'Pilih satu opsi di setiap bagian, lalu lihat akibatnya.'}</p><button class="utama" data-k="alat" data-v="jalan">${ik('jalan',18,1)} ${lama?'Jalankan lagi':'Jalankan simulasi'}</button></div>`; pt.innerHTML=peta(); periksa(kosong()); return; }
    const r=Mesin.rancang(m,D.rc.p), macet=r.H.flatMap(h=>h.macet||[]); pt.innerHTML=peta(macet);
    e.innerHTML=r.H.map((h,i)=>`<section class="sken"><h3>${R.skenario[i].n}</h3><p class="kecil">${R.skenario[i].d}</p><div class="ukr">${R.ukur.map(u=>{ const b=Array.isArray(u.batas)?u.batas[i]:u.batas; if (b===null) return ''; const v=h[u.id], d=lama?v-lama[i][u.id]:0, naik=u.min?d>0:d<0; return batang({n:u.n,v,t:F(u.sat,v),b,bt:`${u.min?'minimal':'paling banyak'} ${F(u.sat,b)}`,maks:u.maks||Math.max(b*1.6,1),ok:u.min?v>=b:v<=b,beda:Math.abs(d)>1e-9?`<em class="${naik?'naik':'turun'}">${naik?'membaik':'memburuk'} dari ${F(u.sat,lama[i][u.id])}</em>`:''}); }).join('')}</div>${h.kata?.length?`<ul class="kata">${h.kata.map(k=>`<li>${k}</li>`).join('')}</ul>`:''}</section>`).join('')+`<p class="kecil">${R.catatan||'Angkanya simulasi. Perbandingannya dibuat masuk akal, tetapi harga dan kecepatan sungguhan harus kamu ukur sendiri.'}</p>`;
    lama=r.H; periksa(r.C); }
  a.innerHTML=`<div class="bar"><span class="berkas teks">Papan rancang</span><button data-k="awal">Ulangi dari awal</button><button class="utama" data-k="alat" data-v="jalan">${ik('jalan',18,1)} Jalankan simulasi</button></div><div id="rcpeta"></div><div class="rc"><div class="slot">${R.slot.map((s,i)=>`<fieldset><legend>${s.n}</legend><p class="kecil">${s.d}</p>${s.o.map((o,x)=>`<label class="op"><input type="radio" name="rc-${s.id}" value="${i}:${x}"${D.rc.p[i]===x?' checked':''}><span><b>${o.n}</b><small>${o.t}</small></span></label>`).join('')}</fieldset>`).join('')}</div><div id="rchasil" aria-live="polite"></div></div>`;
  a.querySelector('.slot').onchange=e=>{ const [i,x]=e.target.value.split(':').map(Number); D.rc.p[i]=x; D.rc.h=0; Suara.main('klik'); hasil(); simpan(); };
  W.alat=v=>{ if (v!=='jalan') return; W.pernah=1; D.rc.h=1; Suara.main('klik'); hasil(); simpan(); if (a.clientWidth<760) gulirKe(a.querySelector('#rchasil')); };
  W.bebas=()=>{ D.rc=null; }; hasil(); }

/* ---------- hasil kerja untuk portofolio ---------- */
const polosT=t=>String(t).replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
function karya(m,D) {
  if (m.alat==='rapat') { const R=m.rapat, S=Mesin.rapatRapi(m,D.rp); return [['catatan-rapat.md',polosT(`# ${m.porto?.t||m.judul}\n\nRapat dengan ${ORANG[R.lawan].n}, ${ORANG[R.lawan].p.toLowerCase()} (tokoh simulasi).\n\n${R.babak?'## Yang disampaikan\n'+S.j.map((v,i)=>`- ${R.babak[i].o[v].t}`).join('\n'):'## Fakta dari wawancara\n'+S.t.filter(i=>R.tanya[i].c).map(i=>`- ${R.tanya[i].c}`).join('\n')}\n\n${R.simpul.map(x=>`## ${x.n}\n${x.o[x.b]}`).join('\n\n')}\n`)]]; }
  const R=m.rancang, r=Mesin.rancang(m,D.rc.p); return [['rancangan.md',polosT(`# ${m.porto?.t||m.judul}\n\n## Keputusan\n${R.slot.map((s,i)=>`- ${s.n}: ${s.o[D.rc.p[i]].n}`).join('\n')}\n\n## Alur\n${R.peta(r.q).map(l=>l.map(x=>x.n).join(' -> ')).join('\n')}\n\n## Hasil simulasi\n${r.H.map((h,i)=>`${R.skenario[i].n}: ${R.ukur.filter(u=>(Array.isArray(u.batas)?u.batas[i]:u.batas)!==null).map(u=>`${u.n.toLowerCase()} ${Mesin.satuan(u.sat,h[u.id])}`).join(', ')}`).join('\n')}\n\n## Alasan\n${R.alasan.map(x=>`- ${x}`).join('\n')}\n\nAngka berasal dari simulator, bukan pengukuran sistem sungguhan.\n`)]]; }
return {rapat,rancang,karya}; })();
