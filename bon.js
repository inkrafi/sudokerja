/* Satu baris per giliran di dalam permainan. kotor sudah termasuk tip/bonus. */
const Bon=(()=>{
  const mulai={kuli:7,ojol:6.5,warung:8,gudang:6,katering:10,servis:9};
  function durasi(j,h,penuh) {
    if (penuh&&j==='ojol') return 630; // Sisa order diproyeksikan sampai 17.00
    const menit=Math.round((h.jam()-mulai[j])*60);
    return menit>0?menit:null;
  }
  function catat(h) {
    let kotor=0,biaya=0,bonus=0;
    for (const [nama,n] of h.baris) {
      if(n<0) biaya-=n;
      else { kotor+=n; if(/^(Bonus|Tip|Komisi)\b/.test(nama)) bonus+=n; }
    }
    const cepat={kuli:Hari.cuaca()===2?300:540,ojol:630,warung:540,gudang:240,katering:300,servis:480};
    const menit=h.kilat?cepat[h.job]:h.durasi;
    const bon={hari:G.hari,kerja:h.job,kotor,biaya,bonus,bersih:kotor-biaya,
      capek:h.capek,menit:menit>0?menit:null,taksir:!!(h.kilat||h.sisa)};
    G.bon.push(bon);
    return bon.bersih;
  }
  function rapi(l) {
    if(!Array.isArray(l)) return [];
    return l.filter(x=>x&&Object.hasOwn(JOB,x.kerja)&&[x.hari,x.kotor,x.biaya].every(n=>Number.isSafeInteger(n)&&n>=0))
      .map(({hari,kerja,kotor,biaya,bonus,capek,menit,taksir})=>({
        hari,kerja,kotor,biaya,bersih:kotor-biaya,bonus:Number.isFinite(bonus)?Math.max(0,Math.min(kotor,bonus)):0,
        menit:Number.isInteger(menit)&&menit>0&&menit<=1440?menit:null,
        capek:Number.isFinite(capek)?Math.max(0,Math.min(capek,100)):0,taksir:!!taksir
      }));
  }
  function data(l=G.bon) {
    return l.filter(x=>x.menit).map(x=>({kerja:x.kerja,kotor:x.kotor,biaya:x.biaya,jam:x.menit/60}));
  }
  function rata(l) {
    const r={};
    for(const x of l) {
      if(!x.menit) continue;
      const p=r[x.kerja]??={n:0,total:0,menit:0,capek:0,taksir:0};
      p.n++; p.menit+=x.menit; p.total+=x.bersih; p.capek+=x.capek; p.taksir+=Number(x.taksir);
      p.tarif=Math.round(60*p.total/p.menit);
    }
    return r;
  }
  function info(id) {
    const p=rata(G.bon)[id];
    return p?`<p class="tarif">${rupiah(p.tarif)}/jam bersih · ${p.n} giliran${p.taksir?' termasuk estimasi':''} · rata-rata −${Math.round(p.capek/p.n)} tenaga</p>`:'';
  }
  function panel() {
    const baris=G.bon.slice().reverse().map(x=>`<tr><td>${x.hari} · ${JOB[x.kerja].n}</td><td>${x.menit||'—'}${x.taksir?'*':''}</td><td>${rupiah(x.kotor)}</td><td>${rupiah(x.biaya)}</td><td>${rupiah(x.bersih)}</td></tr>`).join('');
    return `<details class="bekal"><summary>Struk Kos 07 · ${G.bon.length} giliran</summary>
      <p>Galih dapat Rp120.000 selama 8 jam dan Rp60.000 selama 6 jam. Bagi Rp180.000 dengan 14 jam untuk mendapat sekitar Rp12.857/jam. Dua hari yang durasinya berbeda punya bobot berbeda.</p>
      ${baris?`<div class="gulir"><table class="tb"><tr><th>Hari · kerja</th><th>Menit</th><th>Kotor</th><th>Biaya</th><th>Bersih</th></tr>${baris}</table></div>
        ${Object.keys(JOB).map(info).join('')}
        <small>* Durasi estimasi. Bonus sudah masuk kotor. Struk tanpa jam tidak ikut perhitungan. Ini riwayat pemain, bukan jaminan upah esok.</small>`:'<p>Belum ada struk. Kamu tetap bisa berlatih dengan contoh Galih.</p>'}
    </details>`;
  }
  function struk(){
    const b=G.bon.at(-1);
    return `<details class="bekal"><summary>Galih · “Yang bayarannya gede pasti lebih untung, ya?”</summary>
      <p>Coba tebak dulu. Berapa yang tersisa setelah ongkos, dan berapa lama kamu bekerja?</p>
      <p>${rupiah(b.kotor)} termasuk bonus ${rupiah(b.bonus)} − ${rupiah(b.biaya)} = ${rupiah(b.bersih)}. ${b.menit?`${b.taksir?'Estimasi ':''}${b.menit} menit · ${rupiah(Math.round(b.bersih*60/b.menit))}/jam.`:'Durasi belum diketahui.'}</p>
      <p>Esok cek papan kerja. Bandingkan upah per jam dan tenaga yang terpakai.</p></details>`;
  }
  function coba(p) {
    const l=data().slice(-30);
    if(!l.length) return '';
    try {
      const r=p.kode('uji_bon = per_jam('+JSON.stringify(l)+')','uji_bon');
      return `<p>Strukmu · ${l.length} giliran terakhir dengan durasi. ${[...new Set(l.map(x=>x.kerja))].map(k=>`${JOB[k].n} ${Number.isFinite(r?.[k])?rupiah(r[k])+'/jam':'belum terhitung'}`).join(' · ')}</p>`;
    } catch { return '<p>Periksa kembali per_jam pada data strukmu.</p>'; }
  }
  return {catat,durasi,rapi,rata,info,panel,struk,data,coba};
})();
