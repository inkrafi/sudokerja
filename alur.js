/* Alur cerita: judul → kamar → laptop → kantor. Menyambungkan dunia 3D dengan laptop, dan tetap berjalan tanpa 3D. */
const Alur=(()=>{ const jd=$('#judul'), pc=$('#pc'), pu=$('#pudar'); let ada3=false, siap3=null;
const pudar=async(j,t,f,lama=900)=>{ pu.innerHTML=j?`<b>${j}</b>${t?`<p>${t}</p>`:''}`:''; pu.classList.add('on'); await tunggu(430); await f?.(); await tunggu(j?lama:120); pu.classList.remove('on'); }, tunggu=ms=>new Promise(r=>setTimeout(r,ms));
const kanal=[['musik','Musik'],['latar','Suasana'],['efek','Efek suara']];
const ikonAudio=()=>ik(G.atur.senyap||kanal.every(([k])=>!G.atur[k])?'bisu':'suara',22);
function terapkan() {
  document.documentElement.dataset.warna=G.warna;
  Suara.atur(G.atur);
  for (const b of $$('[data-ikon-suara]')) b.innerHTML=ikonAudio();
}
function audio() {
  const d=$('#dlg'), a=G.atur;
  Suara.siap();
  d.innerHTML=`<div class="mixer">
    <h2 id="nama-mixer">Suara</h2>
    <label class="hening"><input type="checkbox" data-atur="senyap" ${a.senyap?'checked':''}> Bisukan semua</label>
    ${kanal.map(([k,n])=>`<div class="kanal">
      <label for="vol-${k}">${n}</label>
      <output for="vol-${k}">${a[k]?a.volume[k]:0}%</output>
      <input id="vol-${k}" data-volume="${k}" type="range" min="0" max="100" value="${a[k]?a.volume[k]:0}">
    </div>`).join('')}
    <p class="kecil">Suasana mengikuti tempat dan cuaca. Saat laptop dibuka, suara di sekitarmu mereda.</p>
    <button class="utama" data-a="tutup" autofocus>Selesai</button>
  </div>`;
  $('.mixer',d).oninput=e=>{
    const k=e.target.dataset.volume;
    if (!k) return;
    const v=e.target.valueAsNumber;
    a[k]=v>0;
    if (v) a.volume[k]=v;
    e.target.previousElementSibling.textContent=v+'%';
    terapkan();
    Main.simpan();
  };
  $('#vol-efek',d).onchange=()=>Suara.main('klik');
  d.setAttribute('aria-labelledby','nama-mixer');
  d.addEventListener('close',()=>d.removeAttribute('aria-labelledby'),{once:true});
  d.showModal();
}
const bisaWebgl=()=>{ try { const c=document.createElement('canvas'); return !!(c.getContext('webgl2')||c.getContext('webgl')); } catch { return false; } };
const muat3=()=>siap3||(siap3=(async()=>{
  if (!bisaWebgl()) return false;
  try {
    await Mesin.skrip('three.min.js');
    await Mesin.skrip('dunia.js');
    return !!(await Dunia.siapkan());
  } catch (e) {
    console.warn('Kamar 3D tidak bisa dimuat, memakai mode ringan.',e);
    return false;
  }
})());
function awal() {
  Kerja.tinggal();
  pc.hidden=true;
  if (typeof Dunia!=='undefined') Dunia.jeda(true);
  Suara.ruang('judul');
  terapkan();
  const lanjut=!!G.nama, ringan=G.atur.ringan;
  const mulai=lanjut?'Lanjutkan':'Mulai dari nol';
  jd.hidden=false;
  jd.innerHTML=`
    <img class="senja" src="assets/senja.webp" alt="" fetchpriority="high">
    <button class="bunyi" data-a="audio" data-ikon-suara aria-label="Atur suara" aria-haspopup="dialog">${ikonAudio()}</button>
    <div class="jt">
      <h1 aria-label="sudo kerja">sudo<br>kerja<i aria-hidden="true"></i></h1>
      ${lanjut?`<div class="simpanan"><div class="foto-kecil">${wajah(G.wajah,G.warna)}</div>
        <div><b>${esc(G.nama)}</b><span>Hari ${G.hari} · ${Object.keys(G.misi).length} misi selesai</span></div></div>`:
        '<p>Siang kerja serabutan.<br>Malam belajar IT di kos.</p>'}
      <div class="pilih-main">
        <button class="mainkan" data-a="${ringan?'mainringan':'main'}">
          <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M4 3Q4 1 6 2L18 9Q19 10 18 11L6 18Q4 19 4 17Z"/></svg>
          ${mulai}${ringan?' tanpa 3D':''}
        </button>
        <button class="mode-lain" data-a="${ringan?'main':'mainringan'}">${ringan?'Main dengan 3D':'Main tanpa 3D'}</button>
      </div>
      <small>${G.lama?`${G.lama} situs dari Pemburu Bug sudah dipindahkan.`:'Progres tersimpan di browser ini.'}</small>
    </div>`;
}
async function main(ringan) {
  Suara.siap();
  Suara.main('klik');
  G.atur.ringan=ringan;
  Main.simpan();
  if (!G.nama) return Pasang.profil();
  return masuk();
}
async function masuk() { await pudar(`Hari ${G.hari}`,G.siap?'':'Kos lantai dua, kamar nomor 7. Badan pegal sehabis angkut barang, uang di dompet '+rupiah(G.uang)+'.',async()=>{ ada3=!G.atur.ringan && await muat3(); document.body.classList.toggle('tiga',ada3); jd.hidden=true; if (ada3) Dunia.masuk(G.tempat); else duduk(); },1300); Serab.kos(); }
/* duduk: laptop muncul. Tanpa 3D, laptop selalu terbuka */
function duduk() { Suara.ruang(G.tempat,true); pc.hidden=false; terapkan(); if (!G.siap) { Desk.segar(); Pasang.mulai(); } else { const t=Main.tujuan(); G.draf[t.id]?.f&&t.a==='misi'?Desk.tuju():Desk.buka('misi'); } Desk.capBaru(); }
function berdiri() { if (ada3) { if (!G.siap) Desk.segar(); Kerja.tinggal(); pc.hidden=true; Dunia.berdiri(); return; } const d=$('#dlg'), k=G.kerja[G.jalur]; d.innerHTML=`<h2>Menu hari ini</h2><p>Hari ${G.hari}. ${G.tempat==='kantor'?'Kamu di kantor.':'Oyen sedang tidur di dekat kipas.'}</p><div class="baris">${Hari.pagi()?'<button class="utama" data-a="harian">Cari kerja harian</button>':''}<button class="${Hari.pagi()?'':'utama'}" data-a="tidur">Tidur sampai besok</button>${G.tempat==='kantor'?'':'<button data-a="elus">Elus Oyen</button>'}${k?`<button data-a="${G.tempat==='kantor'?'pulang':'berangkat'}">${G.tempat==='kantor'?'Pulang ke kos':'Berangkat ke kantor'}</button>`:''}<button data-a="tutup">Kembali</button></div>`; d.showModal(); }
const tutupD=()=>{ const d=$('#dlg'); d.open&&d.close(); };
async function berangkat() { tutupD(); const a=Cerita.antre(); if (a) return Cerita.A[a](); if (!G.kerja[G.jalur]) return; const J=JALUR[G.jalur]; Kerja.tinggal(); await pudar(J.pt,G.kerja[G.jalur].tetap?'Selamat pagi. Mejamu masih sama.':'Hari pertama. Mejamu di dekat jendela, Mas Bram sudah menunggu.',()=>{ G.tempat='kantor'; G.jam=9; Main.simpan(); pc.hidden=true; Suara.main('pintu'); if (ada3) Dunia.masuk('kantor'); else duduk(); },1500); }
async function pulang() { tutupD(); await pudar('Pulang','Angkot sore, lalu tangga kos yang sudah hafal.',()=>{ G.tempat='kamar'; G.jam=18; Main.simpan(); pc.hidden=true; Suara.main('pintu'); if (ada3) Dunia.masuk('kamar'); else duduk(); },1100); }
const MIMPI=['Badan pegal, tapi kemarin kamu paham satu hal baru.','Istirahat membantu otak menyimpan pelajaran.','Yang kemarin terasa sulit, pagi ini terasa lebih masuk akal.','Oyen tidur di atas laptopmu lagi.','Kamu bermimpi titik koma. Itu normal.'];
async function tidur() { tutupD(); const w=G.hari+1; await pudar(`Hari ${w}`,MIMPI[w%MIMPI.length],()=>{ Main.tidur(); Kerja.tinggal(); if (ada3) { pc.hidden=true; Dunia.pagi?.(); } else { Suara.ruang(G.tempat,true); pc.hidden=false; Desk.buka(Hari.wajib()?'harian':'misi'); } },1500); Serab.kos(); }
function elus() { G.elus++; Main.simpan(); Suara.main(G.elus%3?'dengkur':'meong'); if (G.elus>=5) Main.capkan('oyen'); if (!ada3) { tutupD(); Desk.kabar(G.elus%3?'Oyen mendengkur.':'Oyen pura-pura tidak peduli.'); } Desk.capBaru(); }
Object.assign(Pasang.A,{audio,main:()=>main(false),mainringan:()=>main(true),tidur,elus,pulang});
const hot=window.claude?.hot; hot?.snapshot?.(()=>({G})); const mulai=d=>{ Main.muat(d); terapkan(); awal(); if (d?.G?.nama) masuk(); }; if (hot?.ready) hot.ready(mulai); else mulai(hot?.data);
return {awal,ikonAudio,masuk,duduk,berdiri,berangkat,pulang,tidur,elus,terapkan,pudar,get ada3() { return ada3; }}; })();
