/* Portofolio, ekspor, dan kartu untuk dibagikan. */
const TAUTAN=''; // isi dengan alamat situsmu saat menerbitkan sendiri, misalnya 'https://contoh.id'
const Porto=(()=>{ let el, blob=null, url='', jenis='tegak', capk=null, unduhan=null;
const tautan=()=>{ if (TAUTAN) return TAUTAN; try { return /^https?:$/.test(location.protocol)&&window.top===window&&!/^(localhost|127\.)/.test(location.host)?location.origin+location.pathname.replace(/index\.html$/,''):''; } catch { return ''; } };
const terbaik=()=>{ const J=Object.keys(JALUR), t=J.filter(j=>G.kerja[j]?.tetap), s=J.filter(j=>G.cap[j]); return t.includes(G.jalur)?G.jalur:t[0]||(s.includes(G.jalur)?G.jalur:s[0])||G.jalur; };
const peran=()=>{ const j=terbaik(); return !j?`Belajar IT dari nol. ${Main.gelar()}`:G.kerja[j]?.tetap?`Menyelesaikan jalur ${JALUR[j].nama}`:G.cap[j]?`Latihan jalur ${JALUR[j].nama} selesai`:`Belajar menjadi ${JALUR[j].nama}`; };
/* yang keluar dari permainan harus jujur: bintang 3 berarti tanpa petunjuk */
const sendiri=m=>G.misi[m.id]?.b===3;
const CATATAN='Karya di bawah adalah latihan di sudo kerja, simulator belajar kerja IT. Perusahaan dan datanya tiruan. Yang bertanda "tanpa petunjuk" diselesaikan tanpa membuka bantuan.';
const keahlian=()=>{ const o={}; for (const m of MISI) if (G.misi[m.id]) for (const s of m.skill) (o[s]=o[s]||[]).push(m); return Object.entries(o).sort((a,b)=>b[1].length-a[1].length); };
const urutCap=()=>Object.keys(G.cap).sort((a,b)=>{ const p=['tetap','critical','diterima','tujuh','enam','dua',...Object.keys(JALUR),'elang','teliti','mandiri']; const x=p.indexOf(a), y=p.indexOf(b); return (x<0?99:x)-(y<0?99:y); });
function halaman(e) { el=e; const K=Main.karyaku(), S=keahlian(), C=Object.keys(CAP); el.innerHTML=`<div class="lebar porto"><div class="pkepala"><div class="pf">${wajah(G.wajah,G.warna)}</div><div><h1>${esc(G.nama||'Tanpa nama')}</h1><p class="besarp">${esc(peran())}</p><dl><div><dt>Karya</dt><dd>${K.length}</dd></div><div><dt>Keterampilan dilatih</dt><dd>${S.length}</dd></div><div><dt>Cap</dt><dd>${Object.keys(G.cap).length}</dd></div></dl><div class="baris"><button class="utama besar" data-a="bagikan">${ik('buka',20)} Bagikan kartu</button><button data-a="ekspor">Pilih etalase publik</button><button data-a="pribadi">CV pribadi</button></div></div></div>
  <section><h2>Buku latihan pribadi</h2><p>Arsip ZIP menyimpan berkas latihan dan catatanmu. Untuk etalase publik, pilih ringkasan yang aman dibagikan.</p>${K.length?`<div class="karyas">${K.slice().reverse().map(m=>`<details><summary><b>${esc(m.porto.t)}</b><span>${esc(m.porto.d)}</span><small>${m.jalur==='dasar'?'Dasar':m.jalur==='kelas'?'Kelas':JALUR[m.jalur].nama}. ${m.skill.join(', ')}${sendiri(m)?'. Tanpa petunjuk':''}</small></summary>${(G.misi[m.id].karya||[]).map(([n,t])=>`<h3>${esc(n)}</h3><pre class="kode">${warnai(t,bahasa(n)||(/\.sql$/.test(n)?'sql':''))}</pre>`).join('')||'<p class="kecil">Kerjakan ulang misinya untuk menyimpan hasil kerjamu di sini.</p>'}<div class="baris"><button data-a="arsip" data-v="${m.id}">Arsip ZIP</button><button data-a="buku" data-v="${m.id}">Buku kerja</button><button data-a="linkedin" data-v="${m.id}">Salin cerita untuk LinkedIn</button><button data-a="mulai" data-v="${m.id}">Kerjakan ulang</button></div></details>`).join('')}</div>`:`<p>Karyamu akan terkumpul di sini, lengkap dengan kode aslinya. Yang pertama datang dari misi dasar.</p><button data-a="tuju">Kerjakan misi berikutnya</button>`}</section>
  ${S.length?`<section><h2>Keahlian dan buktinya</h2><ul class="ahli">${S.map(([s,l])=>`<li><b>${s}</b><span>${l.map(m=>esc(m.judul)).join(', ')}</span></li>`).join('')}</ul></section>`:''}
  <section><h2>Cap</h2><p>${Object.keys(G.cap).length} dari ${C.length} terkumpul. Tekan cap untuk membagikannya.</p><div class="caps"></div></section></div>`; const D=$('.caps',el); for (const id of C) { const b=document.createElement(G.cap[id]?'button':'div'); b.className='satucap'+(G.cap[id]?'':' belum'); if (G.cap[id]) { b.dataset.a='bagikan'; b.dataset.v=id; b.setAttribute('aria-label','Bagikan cap '+CAP[id][0]); b.append(cap(id,150)); } else b.innerHTML=`<i class="${CAP[id][2]}"></i>`; b.insertAdjacentHTML('beforeend',`<span>${CAP[id][4]}</span>`); D.append(b); } }
const kapsi=()=>{ const j=terbaik(), n=Main.karyaku().length, t=tautan(); return (capk?`Baru dapat cap "${CAP[capk][0]}" di sudo kerja: ${CAP[capk][4].toLowerCase()}.`:`Saya sedang belajar ${j?`menjadi ${JALUR[j].nama}`:'IT dari nol'} lewat sudo kerja, simulator belajar kerja IT.`)+` Sejauh ini ${n} karya selesai${n?`, yang terakhir "${Main.karyaku().slice(-1)[0].porto.t}"`:''}. Ada yang mau belajar bareng?${t?'\n'+t:''}`; };
async function bagikan(id) { capk=id&&G.cap[id]?id:null; const d=$('#dlg'); d.innerHTML=`<div class="bagi"><h2>Bagikan ${capk?'cap':'kartu'}</h2><div class="pilihb" role="group" aria-label="Bentuk gambar"><button data-a="bentuk" data-v="tegak" aria-pressed="${jenis==='tegak'}">Tegak, untuk Instagram</button><button data-a="bentuk" data-v="lebar" aria-pressed="${jenis==='lebar'}">Lebar, untuk LinkedIn</button></div><div id="kart" class="${jenis}">Menggambar kartu...</div><label for="kapsi">Teks</label><textarea id="kapsi" rows="4"></textarea><div class="baris" id="aksi"></div><p class="kecil" id="infob"></p><div class="baris"><button data-a="tutup">Tutup</button></div></div>`; $('#kapsi').value=kapsi(); if (!d.open) d.showModal(); await gambarKartu(); }
async function gambarKartu() { const C=urutCap(), c=await kartu({nama:G.nama||'Tanpa nama',warna:G.warna,wajah:G.wajah,peran:peran(),cap:capk?[capk,...C.filter(x=>x!==capk)]:C,angka:[[String(Main.karyaku().length),'karya'],[String(keahlian().length),'keahlian'],['Tkt '+Main.tingkat(),Main.gelar()]],tautan:tautan().replace(/^https?:\/\/|\/$/g,'')},jenis); blob=await new Promise(r=>c.toBlob(r,'image/png')); if (url) URL.revokeObjectURL(url); url=URL.createObjectURL(blob); const k=$('#kart'); if (!k) return; k.className=jenis; k.innerHTML=`<img alt="Kartu ${esc(G.nama)}: ${esc(peran())}" src="${c.toDataURL('image/png')}">`; await siapUnduh(); const f=new File([blob],'sudo-kerja.png',{type:'image/png'}); let bisa=false; try { bisa=!!navigator.canShare?.({files:[f]})&&window.top===window; } catch {} $('#aksi').innerHTML=`${bisa?'<button class="utama" data-a="kirimkartu">Bagikan</button>':''}${unduhan?`<button class="${bisa?'':'utama'}" data-a="simpankartu">Simpan gambar</button>`:''}<button data-a="salingambar">Salin gambar</button><button data-a="salinteks">Salin teks</button>`; $('#infob').textContent=unduhan?'':'Gambar juga bisa disimpan dengan menekan lama atau klik kanan.'; }
/* menyimpan berkas: di claude.ai lewat izin unduhan, di situs sendiri lewat tautan biasa */
async function siapUnduh() { if (unduhan!==null) return; if (window.claude?.use) { try { const d=await claude.use('downloads'); unduhan=d?(n,b)=>d.save({filename:n,data:b}):false; } catch { unduhan=false; } } else unduhan=(n,b)=>{ const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=n; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); }; }
const simpanB=async(n,b)=>{ try { await unduhan(n,b); Desk.kabar('Tersimpan: '+n); return true; } catch { Desk.kabar('Penyimpanan dibatalkan atau tidak diizinkan.'); return false; } };
const pamer=()=>{ if (Main.capkan('pamer')) { const d=$('#dlg'); d.open&&d.close(); Desk.segar(); Desk.capBaru(); } };
const CSSX=`:root{color-scheme:light dark;--a:${'${A}'}}body{font:17px/1.6 system-ui,sans-serif;margin:0;color:light-dark(#1b1a1f,#f1f0f3);background:light-dark(#fff,#1b1a1f)}main{max-width:860px;margin:auto;padding:32px 20px 64px}header{display:flex;flex-wrap:wrap;gap:28px;align-items:end;border-bottom:8px solid var(--a);padding-bottom:28px}header svg{width:150px;border:7px solid #fff;outline:1px solid #ccc}h1{font-size:clamp(34px,7vw,58px);line-height:1;margin:0 0 8px}h2{font-size:27px;margin:44px 0 12px}h3{font-size:20px;margin:0}article{border-top:1px solid #8886;padding:20px 0}article p{margin:6px 0}pre{overflow:auto;background:#8881;padding:14px;font:14px/1.5 ui-monospace,monospace}small{opacity:.75}li{margin:5px 0}`;
// Etalase publik hanya merangkum proyek yang dipilih. Jangan ikutkan isi kode atau catatan pribadi.
let pilihan=[];
const publik=()=>pilihan.filter(x=>G.misi[x.id]&&x.id!=='cv').slice(0,3);
const catatan='Proyek latihan dalam simulator sudo kerja. Perusahaan dan data bersifat fiktif.';
const keterangan=x=>[x.uraian,'Bantuan yang dicatat — '+(x.bantuan.trim()||'belum diisi')];
function htmlPorto(){
  return `<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Latihan ${esc(G.nama)}</title><style>${CSSX.replace('${A}',LATAR[G.warna])}</style><main><header>${wajah(G.wajah,G.warna)}<div><h1>${esc(G.nama)}</h1><p>${catatan}</p></div></header>${publik().map(x=>`<article><h2>${esc(Main.cari(x.id).porto.t)}</h2>${keterangan(x).map(t=>`<p>${esc(t)}</p>`).join('')}</article>`).join('')}</main></html>`;
}
const md=t=>esc(t.replace(/[\r\n]+/g,' ')).replace(/([\\`*_[\]()#!|~])/g,'\\$1');
const readme=()=>[`# ${md(G.nama)}`,catatan,...publik().flatMap(x=>[`## ${md(Main.cari(x.id).porto.t)}`,...keterangan(x).map(md)])].join('\n\n');
async function ekspor() {
  await siapUnduh();
  pilihan=[];
  const d=$('#dlg'), l=Main.karyaku().filter(m=>m.id!=='cv');
  d.innerHTML=`<div class="buku"><h2>Pilih 1–3 proyek latihan</h2>
    <p>Hanya nama profil, avatar di HTML dan ringkasan pilihanmu yang ikut. Edit teks dan hapus informasi pribadi sebelum membagikan.</p>
    ${l.length?l.map(m=>`<div><label><input type="checkbox" value="${m.id}"> ${esc(m.porto.t)}</label><div hidden>
      <label>Masalah, peran dan bukti<textarea rows="3" maxlength="1500">${esc(m.porto.d)}</textarea></label>
      <label>Bantuan yang dipakai<input type="text" maxlength="300" value="${esc(G.buku[m.id]?.bantuan||'')}"></label>
    </div></div>`).join(''):'<p>Selesaikan satu proyek selain CV dulu.</p>'}
    <p id="cekpilih" role="status"></p>
    <section hidden id="praporto"><h3>Pratinjau publik</h3><iframe sandbox="" title="Pratinjau portofolio"></iframe>
      <details><summary>Pratinjau README</summary><pre class="kode"></pre></details>
      <div class="baris">${unduhan?'<button data-a="unduhhtml">Unduh HTML</button><button data-a="unduhmd">Unduh README</button>':''}<button data-a="salinhtml">Salin HTML</button><button data-a="salinmd">Salin README</button></div></section>
    <textarea id="cad" hidden aria-label="Isi berkas"></textarea><button data-a="tutup">Tutup</button></div>`;
  $('.buku',d).oninput=e=>{
    const semua=$$('input:checked',d);
    if(semua.length>3){ e.target.checked=false; $('#cekpilih').textContent='Maksimal tiga. Lepas satu dulu.'; return; }
    $('#cekpilih').textContent=semua.length+' dipilih';
    for(const b of $$('input[type=checkbox]',d)) b.parentElement.nextElementSibling.hidden=!b.checked;
    pilihan=semua.map(b=>{
      const box=b.parentElement.nextElementSibling;
      return {id:b.value,uraian:$('textarea',box).value,bantuan:$('input',box).value};
    });
    $('#praporto').hidden=!pilihan.length;
    $('iframe',d).srcdoc=htmlPorto();
    $('pre',d).textContent=readme();
  };
  d.showModal();
}
function cvPribadi(nama,riwayat,proyek){
  const bagian=['# '+md(nama),'Draf CV pribadi'];
  if(riwayat.trim()) bagian.push('## Pengalaman kerja',riwayat.trim().split('\n').map(md).join('\n'));
  if(proyek.trim()) bagian.push('## Proyek latihan · simulasi sudo kerja',proyek.trim().split('\n').map(md).join('\n'));
  return bagian.join('\n\n');
}
async function pribadi(){
  await siapUnduh();
  const d=$('#dlg');
  d.innerHTML=`<div class="buku"><h2>CV pribadi</h2><p>Isi sendiri. Pengalaman karakter dan perusahaan fiktif tidak dimasukkan. Isian dihapus saat jendela ditutup.</p>
    <label>Nama<input id="asli" maxlength="90"></label>
    <label>Pengalaman nyata saja<textarea id="riwayat" rows="4" placeholder="Opsional. Peran, periode dan hasil yang bisa dibuktikan."></textarea></label>
    <label>Latihan yang ingin diceritakan<textarea id="proyekcv" rows="3" placeholder="Opsional. Apa yang kamu kerjakan dan uji?"></textarea></label>
    <h3>Pratinjau</h3><textarea id="cad" readonly rows="7"></textarea>
    <div class="baris"><button data-a="salinCV" disabled>Salin CV</button>${unduhan?'<button data-a="unduhCV" disabled>Unduh CV</button>':''}<button data-a="tutup">Tutup</button></div></div>`;
  const panel=$('.buku',d);
  panel.oninput=()=>{
    const nama=$('#asli').value.trim();
    for(const b of $$('[data-a=salinCV],[data-a=unduhCV]',panel)) b.disabled=!nama;
    $('#cad').value=cvPribadi(nama,$('#riwayat').value,$('#proyekcv').value);
  };
  d.addEventListener('close',()=>panel.remove(),{once:true});
  d.showModal();
}
async function arsip(id){
  const m=Main.cari(id), berkas=G.misi[id]?.karya||[];
  await siapUnduh();
  if(!unduhan) return Desk.kabar('Unduhan tidak tersedia di perangkat ini.');
  const cat=G.buku[id];
  const info=[m.judul,catatan,Catatan.baca(id).tugas,
    'Ini arsip pribadi. Tinjau isinya sebelum membagikan. Beberapa alat di dalam game berupa simulasi.',
    cat?.teks||'',cat?.bantuan||''].join('\n\n');
  try {
    await simpanB(id+'.zip',arsipKarya([['CATATAN-KOS.txt',info],...berkas.map(([n,t])=>['karya/'+n.replace(/^\/+/,''),t])]));
  } catch(e){ Desk.kabar(e.message); }
}
const salinAtau=async(t,p)=>{ if (await Desk.salin(t,p)) return true; const c=$('#cad')||$('#kapsi'); if (c) { c.hidden=false; c.value=t; c.focus(); c.select(); } Desk.kabar('Teks sudah dipilih, tekan Ctrl+C atau tekan lama untuk menyalin.'); return false; };
const A={ bagikan, ekspor, pribadi, arsip,
  salinCV:()=>salinAtau($('#cad').value,'Draf CV disalin'),
  unduhCV:()=>simpanB('cv-pribadi.md',new Blob([$('#cad').value],{type:'text/markdown'})), bentuk(v,b) { jenis=v; $$('.pilihb button').forEach(x=>x.setAttribute('aria-pressed',x===b)); gambarKartu(); }, async kirimkartu() { try { await navigator.share({files:[new File([blob],'sudo-kerja.png',{type:'image/png'})],text:$('#kapsi').value}); pamer(); } catch {} }, async simpankartu() { if (await simpanB('sudo-kerja.png',blob)) pamer(); }, async salingambar() { try { await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]); Desk.kabar('Gambar disalin, tinggal tempel'); pamer(); } catch { Desk.kabar('Browser ini belum mengizinkan. Tekan lama atau klik kanan gambarnya untuk menyimpan.'); } }, async salinteks() { if (await salinAtau($('#kapsi').value,'Teks disalin')) pamer(); },
  unduhhtml:()=>simpanB('portofolio.html',new Blob([htmlPorto()],{type:'text/html'})), salinhtml:()=>salinAtau(htmlPorto(),'Isi portofolio.html disalin'), unduhmd:()=>simpanB('README.md',new Blob([readme()],{type:'text/markdown'})), salinmd:()=>salinAtau(readme(),'Isi README disalin'),
  linkedin(v) { const m=Main.cari(v); Desk.salin(`${m.porto.t}\n\nMasalahnya: ${m.cerita.replace(/<[^>]+>/g,'').split(/(?<=[.!?])\s/).slice(0,2).join(' ')}\n\nYang saya kerjakan: ${m.porto.d}\n\nPelajaran terbesarnya: ${m.usai.inti}\n\nIni proyek latihan dari sudo kerja, simulator belajar kerja IT. ${sendiri(m)?'Saya menyelesaikannya tanpa petunjuk':'Saya masih belajar'} dan senang kalau ada yang mau memberi masukan.\n\n#${m.skill[0].replace(/\W/g,'')} #BelajarIT`,'Cerita disalin. Ubah dengan kata-katamu sendiri sebelum mengirim.').then(ok=>ok||Desk.kabar('Browser ini tidak mengizinkan menyalin.')); } };
return {halaman,bagikan,A,cvPribadi,htmlPorto,readme,peran}; })();
