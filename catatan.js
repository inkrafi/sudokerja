/* Buku kerja pribadi. Penilaian kasus terpisah dari progres dan bintang cerita. */
const Catatan=(()=>{
  const jeda=3*86400000;
  const baca=(id,i=0)=>{
    const [ref,inti,q,a,b,alasan,q2,a2,b2,tugas]=KASUS_KERJA[id];
    return {ref,inti,tugas,alasan,q:i?q2:q,a:i?a2:a,b:i?b2:b};
  };
  const alat={
    py:'Python 3 dalam simulator. Modul khusus dan keluaran AI adalah tiruan.',
    sh:'Terminal latihan. Berkas dan layanan hanya ada di game.',
    sql:'SQLite di browser. Fitur PostgreSQL disimulasikan. Ulangi di PostgreSQL sebelum memakai skema.',
    web:'Pratinjau HTML, CSS dan JavaScript. API dan pengujian di dalam game memakai tiruan.',
    rapat:'Percakapan bercabang. Rekan kerja sungguhan bisa punya kebutuhan berbeda.',
    rancang:'Biaya, volume dan waktu adalah asumsi untuk latihan.',
    tinjau:'Cuplikan fiktif. Uji kembali perubahan di proyek latihan.',
    lab:'Skenario fiktif. Laporan defensif cukup memakai data contoh yang disamarkan.'
  };
  const tautan=k=>{
    const [nama,url]=RUJUKAN_KERJA[k];
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${esc(nama)}</a>`;
  };
  function awal(m) {
    const {inti,ref,tugas}=baca(m.id);
    const kelas=Main.kelasDari(m);
    const daftar=kelas?kelas.tahap?.map(Main.cari)||[m]:Main.daftar(m.jalur);
    const lalu=daftar[daftar.indexOf(m)-1];
    const bekal=lalu?.judul||(m.jalur==='dasar'?'Pemasangan Ubuntu di game':'Enam misi dasar');
    return `<aside class="bekal"><b>${m.id.startsWith('cs')?'Proyek simulasi · ':''}${esc(inti)}</b>
      <details><summary>Bekal, hasil kerja dan bacaan</summary>
        <p>Bekal yang disarankan · ${esc(bekal)}</p><p>${esc(tugas)}</p>
        <p>${alat[m.alat]}</p>${tautan(ref)}
        ${m.id.startsWith('cs')?'<p><a href="https://github.com/inkrafi/sudokerja/tree/main/proyek" target="_blank" rel="noopener noreferrer">Papan kerja nyata · panduan menjalankan kode di laptop sendiri</a></p>':''}
        <small>Materi v2 · ditinjau 28 Desember 2026 · pengelola sudo kerja</small>
      </details></aside>${m.id==='k1'?Bon.panel():''}`;
  }
  function rapi(raw) {
    const buku={};
    for(const m of MISI) {
      const x=raw?.[m.id];
      if(!x||typeof x!=='object') continue;
      const t=Number.isFinite(x.t)&&x.t>0?Math.min(x.t,Date.now()):0;
      buku[m.id]={t,ulang:t&&x.ulang===true,teks:typeof x.teks==='string'?x.teks.slice(0,2400):'',
        bantuan:typeof x.bantuan==='string'?x.bantuan.slice(0,300):'',panduan:!!x.panduan,cek:!!x.cek};
    }
    return buku;
  }
  const entri=id=>G.buku[id]??={teks:'',bantuan:''};
  const jatuh=(x,now=Date.now())=>!!x?.t&&!x.ulang&&now-x.t>=jeda;
  function daftar() {
    const l=MISI.filter(m=>G.misi[m.id]);
    if (!l.length) return '';
    const perlu=l.filter(m=>jatuh(G.buku[m.id]));
    const tombol=m=>`<button data-a="buku" data-v="${m.id}">${esc(m.judul)}${G.buku[m.id]?.ulang?' · 2/2':G.buku[m.id]?.t?' · 1/2':''}</button>`;
    return `<details class="bekal" ${perlu.length?'open':''}><summary>Buku kerja · ${perlu.length} kasus baru untuk diulang</summary>
      <p>Setelah tiga hari nyata, coba situasi berbeda tanpa urutan langkah. Progres utama tetap aman.</p>
      <div class="baris">${perlu.map(tombol).join('')}${l.filter(m=>!perlu.includes(m)).reverse().map(tombol).join('')}</div></details>`;
  }
  function cocok(c,v) {
    const s=String(v).trim();
    return c.b==='#'?/^\d+$/.test(s)&&Number(s)===Number(c.a):s===c.a;
  }
  function buka(id) {
    if (!G.misi[id]) return;
    const m=Main.cari(id), x=entri(id), kedua=jatuh(x)||x.ulang;
    const c=baca(id,kedua), d=$('#dlg'), selesai=kedua?x.ulang:x.t;
    const pilihan=Math.random()<.5?[c.a,c.b]:[c.b,c.a];
    const jawab=c.b==='#'?'<input type="text" inputmode="numeric" aria-label="Jawaban angka" placeholder="Angka tanpa titik atau satuan" required>':
      pilihan.map(v=>`<label><input type="radio" name="pilih" value="${esc(v)}" required> ${esc(v)}</label>`).join('');
    d.innerHTML=`<article class="buku">
      <header class="baris"><button data-a="tutup">Tutup</button><small>Kasus ${kedua?2:1} dari 2 · ${esc(m.judul)}</small></header>
      <h2>${esc(c.q)}</h2><form>${jawab}<button class="utama">Periksa jawaban</button></form>
      <p class="hasil-kasus" role="status"></p>
      <details><summary>Petunjuk dan sumber</summary><p>${esc(c.inti)}</p>${tautan(c.ref)}</details>
      <h3>Serahkan ke rekan satu tim</h3><p>${esc(c.tugas)}</p>
      <p class="kecil">${alat[m.alat]} Jawaban teks disimpan pribadi. Cek bersama rekan, game hanya menilai soal di atas.</p>
      <label>Catatan keputusan dan bukti uji<textarea rows="5" maxlength="2400" data-cat="teks" placeholder="Hasil, bukti, kendala, langkah berikutnya…">${esc(x.teks)}</textarea></label>
      <label>Bantuan yang dipakai<input data-cat="bantuan" maxlength="300" placeholder="Dokumentasi, rekan, AI, atau tanpa bantuan" value="${esc(x.bantuan)}"></label>
      <details><summary>Format remote dan tatap muka</summary>
        <p>Remote · tulis hasil beserta bukti, penghambat, pemilik tindakan dan waktu pembaruan. Contoh singkat dalam bahasa Inggris.</p>
        <blockquote>I reproduced the missing order with sample 04. The fix passes locally, but staging is offline. I’ll check with Rani by 09:00 UTC.</blockquote>
        <p>Kantor · demo satu contoh normal dan satu kegagalan. Minta rekan mengulang tanpa dibantu. Catat revisi yang diminta.</p>${tautan('async')}</details>
      <div class="baris"><button data-a="salinBuku" data-v="${id}">Salin untuk ditinjau</button><button data-a="tutup">Selesai</button></div>
    </article>`;
    const out=$('.hasil-kasus',d), f=$('form',d);
    const hasil=()=>{
      f.hidden=true;
      out.textContent='Tepat. '+c.a+'. '+(kedua?c.inti:c.alasan)+(kedua?'':' Kasus kedua terbuka '+new Date(x.t+jeda).toLocaleDateString('id-ID',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})+'.');
    };
    if (selesai) hasil();
    f.onsubmit=e=>{
      e.preventDefault();
      const v=$('input:checked,input[type=text]',f)?.value;
      if(!cocok(c,v)) {
        out.textContent='Coba lagi. '+(kedua?c.inti:c.alasan);
        x.panduan=true; Main.simpan(); Suara.main('salah'); return;
      }
      if(kedua) x.ulang=true; else x.t=Date.now();
      Main.simpan(); Suara.main('benar'); hasil();
    };
    $('.buku details',d).ontoggle=e=>{if(e.target.open&&!f.hidden){x.panduan=true; Main.simpan();}};
    for(const input of $$('[data-cat]',d)) input.oninput=()=>{ x[input.dataset.cat]=input.value; Main.simpan(); };
    d.addEventListener('close',()=>{ if($('#isi').classList.contains('app-misi')) Desk.buka('misi'); },{once:true});
    d.showModal();
  }
  const A={buku:buka,salinBuku:id=>{
    const x=entri(id);
    if(!x.teks.trim()) return;
    Desk.salin(`Latihan simulasi sudo kerja · ${Main.cari(id).judul}\n${x.teks}\nBantuan: ${x.bantuan||'belum dicatat'}`,'Catatan disalin');
  }};
  return {awal,daftar,A,rapi,cocok,baca,jatuh,entri};
})();
