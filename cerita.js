/* Adegan yang menyambung kerja siang dengan belajar malam: bertemu calon klien di tempat kerja, pamit dari proyek,
   mengabari Ibu, dan membantu lamaran Galih. Semuanya berjalan di dunia 3D maupun di mode ringan. */
const Cerita=(()=>{ const C=()=>G.cerita, NM=['kuli','ojol']; let janji=null, main=false;

/* ---------- pemutar percakapan ---------- */
/* satu ucapan, satu atau beberapa pilihan jawaban. Di dunia 3D muncul di bawah layar, selain itu jadi satu halaman */
const tampak3=()=>Alur.ada3&&$('#pc').hidden&&!$('#gl').hidden&&$('#lembarh').hidden;
const kata=(k,t,ops=['Lanjut'],o={})=>new Promise(r=>{ const pilih=i=>{ Suara.main('klik'); r(i); };
  if (!o.lembar&&tampak3()) { Dunia.bicara(k,t,ops[0],()=>pilih(0),ops.slice(1).map((x,i)=>[x,()=>pilih(i+1)]),o.p); $('#ucap').dataset.tetap=1; return; }
  janji=pilih; Serab.lembar(`${o.judul?`<h1>${o.judul}</h1>`:''}${Kerja.orang(k,`<p>${esc(t)}</p>`,o.p)}${o.cat||''}<div class="baris${ops.length>1?' tumpuk':''}">${ops.map((x,i)=>`<button data-a="cpilih" data-v="${i}" class="${i||ops.length>1?'':'utama besar'}${i?'':' fokus'}">${esc(x)}</button>`).join('')}</div>`,'sempit'); });
const usai=()=>{ janji=null; if (!$('#ucap').hidden) Dunia.tutupUcap(); Serab.tutup(); };
/* tanya: [[jawabanmu, balasannya], ...]. Mengembalikan nomor jawaban yang dipilih */
const tanya=async(k,t,q,o={},lanjut='Lanjut')=>{ const i=await kata(k,t,q.map(x=>x[0]),o); await kata(k,q[i][1],[lanjut],o); return i; };
const catat=(xp,t)=>{ Main.beri(xp); Suara.main('benar'); Desk.kabar(`+${xp} XP. ${t}`); };

/* ---------- 1. calon klien muncul dulu di tempat kerja harian ---------- */
/* tiap jawaban: [ucapanmu, balasannya, 1 kalau itu pertanyaan yang menggali masalah]. lagi: pembuka misi kalau sudah pernah bertemu */
const TEMU={
tika:{ jalur:'gtm', misi:['e1'],
  ojol:'Maaf ya Kak, aku sambil balas chat. Aku Tika, bikin aplikasi kasir buat kafe kecil. Iklannya ramai banget, formulirnya ratusan. Yang jadi bayar? Tiga.',
  o:[['Yang isi formulir itu dihubungi kapan, Kak?','Hmm. Kalau sempat. Kadang dua hari, kadang tiga. Eh, itu masalahnya, ya?',1],['Tambah saja iklannya, Kak.','Itu juga saran agensiku. Yang pasti naik baru tagihannya.'],['Sabar ya, Kak. Orderku kadang juga cuma tiga.','Haha! Bedanya, Kakak langsung dibayar.']],
  lagi:{e1:'Eh, ternyata kamu! Yang mengantarku naik motor waktu itu, kan? Ini Tika. Yang bayar aplikasi kasirku masih tiga. Jadi aku mau beli 10.000 nomor WA pemilik kafe dan kirim pesan massal pakai AI. Kamu bisa bikinkan, kan?'} },
dita:{ jalur:'prod', misi:['p1'],
  kuli:'Makan siang datang! Yang karetnya merah tidak pedas. Aku Dita. Biasanya masak bekal anak SD, siang begini sekalian antar ke proyek.',
  ojol:'Pelan-pelan ya Kak, ini contoh bekal, jangan sampai tumpah. Aku Dita, masak bekal untuk anak SD. Enam puluh kotak tiap pagi.',
  o:[['Pesanannya dicatat di mana, Kak?','Di grup WA. Malam-malam kubaca ulang dari atas, takut ada yang kelewat. Kalau kelewat, aku yang tidak bisa tidur.',1],['Bikin aplikasi saja, Kak. Pasti laku.','Semua orang bilang begitu. Yang bikin siapa, coba?'],['Baunya enak sekali, Kak.','Itu ayam lengkuas. Resep ibuku, tapi garamnya sudah kukurangi.']],
  lagi:{p1:'Lho, jadi orang yang diceritakan Bu Yati itu kamu? Kita sudah pernah ketemu waktu kamu kerja! Aku Dita, yang bikin bekal SD itu. Aku mau aplikasi yang kayak aplikasi ojek itu lho, biar kelihatan keren. Kapan bisa mulai?'} },
wiryo:{ jalur:'fde', misi:['f1'],
  kuli:'Permisi. Saya Wiryo, ketua koperasi kopi. Darto ini teman lama, jadi kopi untuk tukang dari saya. Panennya bagus tahun ini. Yang bikin pusing itu catatannya.',
  ojol:'Pelan saja, Nak, saya bawa contoh kopi. Saya Wiryo, ketua koperasi. Panennya bagus tahun ini. Yang bikin pusing itu catatannya.',
  o:[['Catatannya kenapa, Pak?','Ditulis di buku, disalin ke komputer, dicocokkan lagi lewat foto. Kalau beda satu saja, mulai dari awal. Baru kamu yang menanyakan itu.',1],['Pakai AI saja, Pak. Sekarang semua bisa.','Nah! Koperasi sebelah juga bilang begitu. Canggih, katanya.'],['Kopinya wangi sekali, Pak.','Baru disangrai kemarin. Nanti saya titip sebungkus.']],
  lagi:{f1:'Wah, kamu yang waktu itu! Yang siangnya kerja keras dan masih sempat mendengarkan orang tua cerita soal kopi. Saya Wiryo. Kata Mbak Rani kamu bisa membantu. Kami mau AI yang canggih, yang bisa meramal harga kopi dunia. Koperasi sebelah katanya sudah punya.'} },
naya:{ jalur:'plat', misi:['g1','t3'],
  kuli:'Permisi, antar semen dua puluh zak! Aku Naya. Aslinya bukan kurir, aku yang bikin aplikasinya. Hari ini ikut keliling, mau lihat kenapa kurir kami sering marah-marah.',
  ojol:'Aku Naya, bikin aplikasi antar barang. Boleh tanya, Kak? Kalau aplikasi tiba-tiba mati di tengah jalan, kamu ngapain?',
  o:{ kuli:[['Ketemu penyebabnya, Kak?','Ketemu, tombol "sampai"-nya macet. Memperbaikinya cuma empat puluh menit. Menunggu izin memasangnya yang berhari-hari.',1],['Mungkin kurirnya belum terbiasa.','Bosku juga bilang begitu. Baru dua alamat, aku sudah ikut kesal.'],['Semennya taruh dekat terpal biru saja.','Siap. Kamu hafal tempatnya. Catatan di aplikasiku malah salah.']],
      ojol:[['Alamatnya kufoto dulu sebelum jalan. Sering matikah, Kak?','Difoto... Kami rapat dua minggu dan tidak ada yang terpikir itu. Sering. Memperbaikinya sebentar, menunggu izin memasangnya yang lama.',1],['Marah-marah sendiri, Kak.','Jujur sekali. Kurir kami juga begitu.'],['Kututup, kubuka lagi, sambil berdoa.','Itu juga prosedur resmi di kantorku.']] },
  lagi:{g1:'Halo! Ini Naya. Ingat, kan? Yang aplikasinya bikin kurir marah-marah. Bos kami baca soal "portal developer" dan mau beli yang paling lengkap, ada 200 plugin. Kata Mbak Rani kamu bisa memasangnya. Besok bisa?',t3:'Hai, ini Naya, yang waktu itu ngobrol soal aplikasi antar barang. Sekarang asisten AI-nya yang bertingkah: kadang irit bicara, kadang ceramah, dan kemarin menyetujui uang kembali untuk orang iseng. Prompt sistemnya sudah ditambal lima orang. Bisa kamu bedah?'} },
ratna:{ jalur:'arsi', misi:['r1'],
  ojol:'Pelan saja ya, saya sambil membalas mahasiswa. Saya Ratna, kepala layanan mahasiswa. Pagi ini saja sudah empat puluh pertanyaan, dan separuhnya sama.',
  o:[['Yang paling sering ditanyakan apa, Bu?','Jam buka perpustakaan. Padahal tertulis di pintunya. Yang benar-benar butuh bantuan malah menunggu paling lama.',1],['Diabaikan saja dulu, Bu.','Kalau saya abaikan, besok jadi delapan puluh.'],['Semangat, Bu. Saya juga lagi belajar komputer malam-malam.','Oh ya? Bagus itu. Simpan nomor saya, siapa tahu perlu.']],
  lagi:{r1:'Halo, saya Ratna, kepala layanan mahasiswa. Suaramu saya kenal. Kamu yang mengantar saya naik motor waktu itu, ya? Begini. Rektor minta "semua pakai AI" bulan depan. Ada empat pekerjaan yang menumpuk di meja saya. Vendor kemarin menawarkan model paling besar untuk semuanya. Menurutmu?'} }
};
/* siapa yang muncul hari ini. Klien jalur pilihanmu didahulukan, dan yang misinya sudah dibuka tidak muncul lagi */
function tamu(job) { const u=Object.keys(TEMU).filter(k=>TEMU[k][job]&&!C().temu[k]&&!TEMU[k].misi.some(id=>G.misi[id]||G.draf[id])); return u.find(k=>TEMU[k].jalur===G.jalur)||u[0]||''; }
async function temu(k,job,o={}) { const T=TEMU[k]; C().temu[k]=job; Main.simpan(); const q=Array.isArray(T.o)?T.o:T.o[job], i=await kata(k,T[job],q.map(x=>x[0]),o); if (q[i][2]) catat(10,'Kamu bertanya dulu, belum menawarkan apa-apa.'); await kata(k,q[i][1],[job==='kuli'?'Lanjut makan':'Lanjut'],o); usai(); }
/* pembuka misi: klien yang pernah kamu temui mengenalimu */
function buka(m) { if (m.id==='k1'&&C().galih>1) return 'Sebelum magangku mulai, aku mau menghitung dulu. '+m.cerita; for (const k in TEMU) if (C().temu[k]&&TEMU[k].lagi[m.id]) return TEMU[k].lagi[m.id]; return m.cerita; }

/* ---------- urutan adegan setelah diterima kerja ---------- */
const tugasKantor=()=>MISI.filter(m=>m.kerja&&G.misi[m.id]).length;
function pamitPilih() {
  const terakhir=k=>G.bon.findLastIndex(x=>x.kerja===k);
  return Object.keys(JOB).filter(k=>G.kali[k]>0)
    .sort((a,b)=>G.kali[b]-G.kali[a]||terakhir(b)-terakhir(a))[0]||'';
}
function antre() { if (!Object.keys(G.kerja).length||tugasKantor()||G.tempat==='kantor') return ''; return !C().pamit&&pamitPilih()?'pamit':C().ibu?'':'ibu'; }
const galihNanti=()=>C().galih<2&&Object.values(G.kerja).some(k=>k.tetap);
function tujuan() { const a=antre(); return a==='pamit'?{t:'Hari terakhir kerja harian. Pamit dulu',a}:a==='ibu'?{t:'Telepon Ibu, kabari kamu diterima kerja',a}:null; }
const tujuanAkhir=()=>galihNanti()?{t:G.tempat==='kantor'?'Pulang ke kos, Galih mencarimu':'Galih mengetuk pintu. Bukakan',a:'galih'}:null;
/* cap baru menunggu sampai adegannya selesai. Di 3D baru muncul saat duduk di depan laptop */
const kunci=f=>async()=>{ if (main) return; main=true; try { await f(); } finally { main=false; if (!$('#pc').hidden||!Alur.ada3||G.tempat==='kamar') Desk.capBaru(); } };

/* ---------- 2. pamit ---------- */
const HELM={kuli:{k:'darto',t:'Ini, bawa. Helmmu. Taruh di mejamu di kantor nanti. Kalau pusing, lihat ini: yang tinggi selalu dimulai dari baris pertama yang lurus.'},ojol:{k:'jaya',t:'Ini, bawa. Helm penumpangmu yang sering kamu pinjam dari aku. Taruh di mejamu di kantor. Kalau pusing, ingat: yang sampai itu yang jalannya tenang.'}};
async function pamitDarto(o) { await tanya('darto','Temboknya hampir jadi. Separuh batanya kamu yang antar. Kok mukamu begitu? Ada apa?',[['Saya diterima kerja di kantor, Pak. Ini hari terakhir saya.','Kantor yang pakai komputer itu? Syukurlah! Saya sudah curiga. Orang lain istirahat main gim, kamu baca-baca kode.'],['Saya mau pamit, Pak.','Pamit? Oh, komputermu itu berhasil, ya? Syukurlah! Pantas tiap istirahat kamu baca terus.']],o);
  await tanya('darto','Lalu kenapa kamu kelihatan takut?',[['Saya takut tidak bisa, Pak.','Hari pertama di sini kamu juga takut. Lihat temboknya sekarang. Takut itu wajar, yang penting besoknya datang lagi.'],['Kalau gagal di sana, boleh saya balik?','Boleh. Tapi jangan dijadikan rencana.'],['Terima kasih sudah memberi saya kerja, Pak.','Kamu yang kerja, saya cuma membayar. Ingat itu di kantor nanti. Jangan merasa ditolong terus.']],o);
  await kata('darto',HELM.kuli.t,['Terima kasih, Pak'],o); C().helm='kuli'; Main.simpan(); Suara.main('naik'); }
const pamitSlamet=o=>tanya('slamet','Kantor, ya? Hebat kamu. Anak saya yang di SMK itu, jurusan komputer. Boleh dia tanya-tanya ke kamu?',[['Boleh, Pak. Kapan saja.','Nanti saya suruh dia bawa pertanyaan yang jelas. Tidak boleh cuma bilang "tidak bisa".'],['Boleh, tapi saya juga masih belajar.','Justru itu. Yang masih belajar biasanya lebih sabar menjelaskan.']],o);
async function pamitUjang(o) { await kata('ujang','Jadi besok siapa yang antar adukan saya? Bercanda. Ini dari kami semua, patungan. Buat beli kemeja.',['Terima kasih, Kang'],o); Hari.catat('Patungan tukang, buat kemeja',50000); Main.simpan(); Suara.main('uang'); }
/* di 3D pemain berjalan sendiri menemui ketiganya, jadi urutannya bebas */
const pamit3=K=>new Promise(r=>{ const s={}, hud=()=>{ $('#kj').innerHTML=`<div class="hd"><div class="kj1"><p class="kjt"><small>16.30, hari terakhir di proyek</small><b>${!s.darto?'Pamit ke Pak Darto':s.t0&&s.t1?'Pulang: bicara lagi dengan Pak Darto':`Temui ${[!s.t0&&'Pak Slamet',!s.t1&&'Kang Ujang'].filter(Boolean).join(' dan ')}`}</b></p></div></div>`; $('#kj').hidden=false; }, lepas=()=>{ Dunia.tutupUcap(); hud(); };
  K.pamit={ arah:()=>!s.darto||s.t0&&s.t1?'darto':s.t0?'t1':'t0', async darto() { if (!s.darto) { await pamitDarto(); s.darto=1; if (!s.t0||!s.t1) { await kata('darto','Sebelum pulang, temui Slamet dan Ujang dulu. Dari tadi mereka pura-pura sibuk.',['Baik, Pak']); return lepas(); } } const p=await kata('darto',s.t0&&s.t1?'Sana, pulang. Bajumu untuk besok disetrika dari sekarang.':'Slamet dan Ujang masih menunggu, lho.',['Pulang ke kos','Sebentar lagi, Pak']); if (p) return lepas(); if (!s.t1) Hari.catat('Patungan tukang, buat kemeja',50000); usai(); $('#kj').hidden=true; $('#kj').innerHTML=''; r(); },
    async t0() { if (s.t0) { await kata('slamet','Sudah, jangan lama-lama. Nanti saya ikut sedih.',['Oke']); return lepas(); } await pamitSlamet(); s.t0=1; lepas(); }, async t1() { if (s.t1) { await kata('ujang','Kemejanya yang biru, ya. Biar kelihatan pintar.',['Oke']); return lepas(); } await pamitUjang(); s.t1=1; lepas(); } }; hud(); });
const pamit=kunci(async()=>{ if (antre()!=='pamit') return; const j=pamitPilih(), $d=$('#dlg'); $d.open&&$d.close(); Kerja.tinggal(); Main.tidur(); G.tempat='kamar'; G.jam=17; G.kerjaHari=G.hari; Main.simpan();
  if (j==='kuli') { const K=await Serab.lokasi(), tiga=!!K; await Alur.pudar('Hari terakhir di proyek',`Hari ${G.hari}, 16.30. Temboknya sudah lebih tinggi darimu.`,()=>{ if (tiga) { $('#pc').hidden=true; Dunia.masuk('kuli'); } },1400); if (tiga) await pamit3(K); else { const o={judul:'Pamit dari proyek'}; await pamitDarto(o); await pamitSlamet(o); await pamitUjang(o); } }
  else if(j==='ojol') { const o={lembar:1,judul:'Pamit dari pangkalan'}; await Alur.pudar('Hari terakhir narik',`Hari ${G.hari}, 16.30. Pangkalan dekat stasiun.`,()=>{},1400);
    await tanya('jaya','Tumben motormu dicuci. Mau ke mana?',[['Aku diterima kerja di kantor, Bang. Ini hari terakhirku narik.','Serius? Pantas! Tiap nunggu order, orang lain main gim, kamu baca-baca kode.'],['Mau pamit, Bang.','Pamit? Jangan bilang belajar komputermu itu berhasil. Berhasil?! Wah, traktir es teh!']],o);
    await tanya('jaya','Terus kenapa mukamu tegang begitu?',[['Takut tidak bisa, Bang.','Order pertamamu dulu juga nyasar dua kali. Sampai juga, kan? Jalan saja dulu.'],['Kalau gagal, aku balik ke sini ya.','Pangkalan ini tidak ke mana-mana. Tapi jangan dijadikan rencana.'],['Terima kasih sudah sering meminjamkan helm.','Ah, itu. Sebentar, aku ambilkan.']],o);
    await kata('jaya',HELM.ojol.t,['Terima kasih, Bang'],o); C().helm='ojol'; Suara.main('naik'); }
  else {
    const P={
      warung:['yati','Warung depan','Ini buku bon yang dulu kamu rapikan. Salonnya Bu Neni akhirnya bayar. Makasih, ya.','Di tempat baru, tetap cocokkan catatan dengan kenyataan. Kalau ada selisih, tanya dulu.'],
      gudang:['aris','Gudang ekspedisi','Rak B hari ini penuh. Tadi anak baru bingung soal label sobek. Aku ajari cara yang sama seperti kamu dulu.','Di kantor pun kerjaannya antre. Jangan malu bilang kalau ada yang tersendat.'],
      katering:['ijah','Dapur katering','Bak yang biru itu akhirnya kuganti. Ternyata memang kurang satu tempat rendam.','Kalau kerja bareng, lihat bagian mana yang bikin semua orang menunggu. Bantu dari sana.'],
      servis:['toni','Kios servis HP','HP yang kemarin dicas tiga jam ternyata kabelnya saja yang rusak. Untung belum beli suku cadang.','Di kantor juga begitu. Tulis apa yang sudah dites sebelum mengganti apa pun.']
    }[j];
    const o={lembar:1,judul:'Pamit · '+P[1]};
    await Alur.pudar('Mampir sebentar',P[1]+'. Belum ada giliran kerja hari ini.',()=>{},1000);
    await kata(P[0],P[2],['Saya ke sini mau pamit. Saya diterima kerja.'],o);
    await kata(P[0],P[3],['Terima kasih sudah mengajari saya'],o);
  }
  if(NM.includes(j)) Hari.catat('Upah hari terakhir',j==='kuli'?120000:90000); C().pamit=1; Main.capkan('pamit'); Main.simpan(); await telepon(true); });

/* ---------- 3. mengabari Ibu, lalu bayaran pertama ---------- */
const JELAS={gtm:'Membantu usaha kecil menemukan pembeli yang memang butuh barangnya, Bu.',prod:'Membuat aplikasi yang gampang dipakai orang, lalu memperbaikinya terus, Bu.',ai:'Mengajari komputer menjawab pertanyaan, lalu memastikan jawabannya tidak ngawur, Bu.',fde:'Datang ke tempat orang bekerja, melihat susahnya di mana, lalu membuatkan alatnya, Bu.',aman:'Mencari pintu aplikasi yang lupa dikunci sebelum maling menemukannya. Pakai izin, Bu.',plat:'Menyiapkan alat dan jalurnya, supaya teman-teman yang membuat aplikasi bisa kerja cepat, Bu.',arsi:'Menggambar rencananya sebelum orang membangun, Bu. Seperti arsitek rumah, tapi untuk AI.'};
async function telepon(dariPamit) { const o={p:'Telepon dari kampung',judul:'Telepon ke rumah'}, jk=G.kerja[G.jalur]?G.jalur:Object.keys(G.kerja)[0];
  await Alur.pudar('Malamnya, di kos',dariPamit?(C().helm?'Helm itu kamu taruh dekat pintu. Ada satu orang lagi yang harus dikabari.':'Kamu pulang. Ada satu orang lagi yang harus dikabari.'):'Ada satu orang yang harus dikabari lebih dulu.',()=>{ Serab.tutup(); Kerja.tinggal(); G.tempat='kamar'; G.jam=Math.max(19,Math.min(22,G.jam)); Main.simpan(); if (Alur.ada3) { $('#pc').hidden=true; Dunia.masuk('kamar'); Dunia.letak(.12,.55,-.2,.02); } else { $('#pc').hidden=false; Desk.buka('misi'); } },1500);
  await tanya('ibu','Halo, Nak? Kok malam-malam telepon. Sehat? Sudah makan?',[['Sehat, Bu. Aku mau kasih kabar. Aku diterima kerja.','Diterima? Sebentar, Ibu kecilkan televisinya dulu. Coba bilang sekali lagi.'],['Bu, duduk dulu. Ada kabar.','Jangan bikin Ibu takut. Diterima kerja? Betul, Nak?']],o);
  const i=await kata('ibu','Kerjanya apa, Nak? Besok pasti ditanya Bu RT, dan Ibu harus bisa jawab.',[JELAS[jk],`${JALUR[jk].nama}, Bu.`,'Pokoknya di depan komputer, Bu.'],o); if (!i) catat(15,'Menjelaskan pekerjaan tanpa istilah itu juga keahlian.');
  await kata('ibu',['Nah, kalau begitu Ibu bisa cerita. Bu RT pasti mengerti.','Apa? Pelan-pelan, Ibu tulis dulu. Pakai huruf apa itu?','Oh, seperti anak Pak RT yang jaga warnet itu, ya? Ya sudah, yang penting halal.'][i],['Lanjut'],o);
  await kata('ibu','Ijazah sama pas foto yang Ibu suruh rapikan itu akhirnya terpakai, kan? Ibu bilang juga apa. Sudah, tidur sana. Hari pertama jangan telat.',['Iya, Bu. Tidur dulu'],o); C().ibu=1; Main.simpan(); usai(); if (G.kerja[G.jalur]) { Main.tidur(); await Alur.berangkat(); } else await Alur.tidur(); }
const ibu=kunci(async()=>{ if (antre()==='ibu') await telepon(); });
/* setelah tugas kantor pertama: kabar kecil di layar penutup misi */
const gajiPertama=(m,r)=>m.kerja&&r.baru&&!C().gaji&&tugasKantor()===1?`<section class="lb gj"><div><h2>Bayaran pertamamu dari kantor</h2><p>${rupiah(r.uang)} sudah masuk. Ada yang mungkin senang mendengarnya.</p></div><button data-a="gaji">Telepon Ibu</button></section>`:'';
const gaji=kunci(async()=>{ if (C().gaji) return; const o={lembar:1,p:'Telepon dari kampung',judul:'Bayaran pertama'}; await kata('ibu','Halo, Nak. Bagaimana kantornya? Orang-orangnya baik?',['Baik, Bu. Bayaran pertamaku sudah masuk'],o);
  const K=[200000,100000,0], i=await kata('ibu','Syukurlah. Disimpan baik-baik ya, jangan langsung habis.',['Aku kirim Rp200.000 ya, Bu','Aku kirim Rp100.000 dulu ya, Bu','Bulan ini aku simpan dulu, Bu'],{...o,cat:`<p class="kecil">Dompetmu ${rupiah(G.uang)}. Tidak ada pilihan yang salah.</p>`}), n=Math.min(K[i],G.uang); if (n) { Hari.catat('Kirim ke Ibu',-n); Suara.main('uang'); } C().gaji=1; Main.simpan();
  await kata('ibu',['Banyak sekali, Nak. Ibu belikan beras dan bayar arisan. Sisanya Ibu simpan atas namamu.','Sudah masuk, Nak. Ibu belikan gula dan teh. Kalau kamu pulang, kita minum bareng.','Betul itu. Bayar kosmu dulu. Ditelepon begini saja Ibu sudah senang.'][i],['Tutup telepon'],o); usai(); $('.gj')?.remove(); Desk.segar(); });

/* ---------- 4. giliranmu membantu Galih ---------- */
const SURAT=[
  {n:'Kalimat pembuka',lama:'Saya orangnya cepat belajar, pekerja keras, dan siap ditempatkan di mana saja.',o:[['Dengan hormat, saya yang bertanda tangan di bawah ini bermaksud melamar.','Sopan, tapi bisa dikirim ke mana saja. Belum ada alasan untuk membaca lanjutannya.'],['Saya membuat skrip Python yang menghitung upah bersih per jam dari 30 hari kerja harian. Tautannya di bawah.','Satu bukti di kalimat pertama. Perekrut langsung punya sesuatu untuk dibuka.',1],['Saya menguasai Python, Linux, jaringan, AI, dan keamanan siber.','Kalau satu saja ditanya dan Galih tidak bisa menjawab, semuanya ikut diragukan.']]},
  {n:'Pengalaman',lama:'Belum ada.',o:[['1 tahun sebagai engineer.','Itu bohong. Satu telepon ke tempat kerjanya, dan lamarannya selesai di situ.'],['Bagian ini dihapus saja.','Tetap akan ditanyakan saat wawancara. Lebih baik Galih sendiri yang bercerita.'],['Delapan bulan jadi driver sambil belajar malam. Terbiasa menenangkan pelanggan yang kesal dan mencatat masalah dengan jelas.','Jujur dan relevan. Orang yang menelepon IT support biasanya memang sedang kesal.',1]]},
  {n:'Proyek',lama:'14 percobaan, sebagian tidak jalan, dibantu AI.',o:[['Satu yang jalan, lengkap dengan README. Tertulis bagian mana yang dibantu AI dan bagaimana saya memeriksanya.','Satu yang bisa dibuka lebih kuat daripada empat belas yang membingungkan. Cara memeriksa AI juga hampir selalu ditanyakan sekarang.',1],['14 percobaan, silakan dilihat semuanya.','Perekrut hanya punya beberapa menit. Yang pertama dibuka bisa jadi yang tidak jalan.'],['Tautan menyusul.','Yang menyusul biasanya tidak pernah dibuka.']]}
];
let S=null; function surat() { const i=S.i, x=SURAT[i]; Serab.lembar(`<header><h1>Lamaran Galih</h1><p class="besarp">${x?`Bagian ${i+1} dari ${SURAT.length}: ${x.n.toLowerCase()}. Mana perubahan yang paling membantu?`:'Tiga bagian sudah diperbaiki. Bandingkan dengan yang lama.'}</p></header><div class="sr2"><article class="srt" aria-label="Isi lamaran"><p class="kecil">Kepada: Antar Rapi. Lowongan IT Support junior</p>${SURAT.map((y,k)=>`<section class="${k===i?'kini':k<i?'baik':''}"><h2>${y.n}</h2>${k<i?`<s>${esc(y.lama)}</s><p>${esc(y.o.find(z=>z[2])[0])}</p>`:`<p>${esc(y.lama)}</p>`}</section>`).join('')}</article><div class="prl">${x?`<div class="ops">${x.o.map((z,k)=>`<button data-a="csurat" data-v="${k}"${k?'':' class="fokus"'}><span>${esc(z[0])}</span></button>`).join('')}</div>`:''}<div id="cfb" role="status"></div>${x?'':'<div class="baris"><button class="utama besar fokus" data-a="ckirim">Kirim lamarannya</button></div>'}</div></div>`); }
function pilihSurat(v,b) { const x=SURAT[S?.i]; if (!x||b.disabled) return; const [,k,ok]=x.o[v]; Suara.main(ok?'benar':'salah'); b.classList.add(ok?'benar':'salah'); if (ok) { $$('.ops button',$('#lembarh')).forEach(y=>y.disabled=true); const n=S.gagal?8:20; S.gagal=0; S.xp+=n; $('#cfb').innerHTML=`<p class="fok"><b>+${n} XP.</b> ${k}</p><button class="utama" data-a="clanjut">${S.i+1<SURAT.length?'Bagian berikutnya':'Lihat hasilnya'}</button>`; $('#cfb button').focus({preventScroll:true}); } else { b.disabled=true; S.gagal=1; $('#cfb').innerHTML=`<p class="fno"><b>Belum tepat.</b> ${k}</p>`; } $('#cfb').scrollIntoView({block:'nearest'}); }
const kePintu=()=>{ if (Alur.ada3) { if (!$('#pc').hidden) { Kerja.tinggal(); $('#pc').hidden=true; Dunia.berdiri(); } Suara.main('pintu'); Dunia.tamuKos(true); Dunia.letak(-.05,-.05,-2.72,-.06); } };
const galih=kunci(async()=>{ if (!galihNanti()) return; const d=$('#dlg'); d.open&&d.close(); if (G.tempat==='kantor') await Alur.pulang(); const o={judul:'Galih di depan pintu'};
  if (!C().galih) { await Alur.pudar('','',kePintu); await tanya('galih','Kamu ada waktu? Besok aku melamar lagi, yang keenam. Boleh lihat dulu sebelum kukirim?',[['Boleh. Mana, kita baca bareng.','Jangan ketawa, ya. Yang lima kemarin tidak ada yang balas.'],['Boleh. Dulu Mbak Rani juga begini ke aku.','Iya, kamu pernah cerita. Makanya aku berani mengetuk.']],o,'Buka lamarannya');
    usai(); S={i:0,xp:0,gagal:0}; surat(); await new Promise(r=>{ S.kirim=r; }); Main.beri(S.xp); S=null; Serab.tutup(); Suara.main('naik'); C().galih=1; Main.simpan(); await kata('galih','Baru kelihatan. Selama ini aku menulis yang kukira mau mereka dengar, bukan yang benar-benar kukerjakan. Sudah kukirim. Doakan.',['Pasti'],o); usai(); }
  await Alur.pudar('Tiga hari kemudian','Pagi-pagi, pintumu digedor.',()=>{ for (let i=0;i<3;i++) Main.tidur(); G.kerjaHari=G.hari; if (Alur.ada3&&$('#pc').hidden) Dunia.masuk('kamar'); kePintu(); },1500);
  await tanya('galih','DITERIMA! Magang tiga bulan, dibayar! Mereka tanya bagian mana yang dibantu AI dan bagaimana aku memeriksanya. Aku bisa jawab!',[['Kapan mulai?','Senin. Berarti Minggu hari terakhirku narik. Rasanya aneh, ya?'],['Yang kerja keras kan kamu.','Kita. Kamu juga dulu diketuk Mbak Rani duluan.']],o);
  await kata('galih','Di kamar nomor 5 ada anak baru. Siangnya angkat galon, malamnya kudengar menonton tutorial sampai jam dua. Kalau dia mengetuk, giliranku yang membukakan pintu.',['Aku ikut bantu'],o); C().galih=2; Main.capkan('gantian'); Main.simpan(); usai(); if (Alur.ada3) { Dunia.tamuKos(false); Dunia.segarHud(); } else { $('#pc').hidden=false; Desk.buka('misi'); } });

const A={ cpilih:v=>{ const f=janji; janji=null; f?.(+v); }, csurat:(v,b)=>pilihSurat(+v,b), clanjut:()=>{ S.i++; surat(); }, ckirim:()=>S?.kirim(), pamit, ibu, gaji, galih };
/* simpanan bisa berasal dari orang lain, jadi hanya bentuk yang dikenal yang diambil */
const rapi=o=>{ const g={temu:{},pamit:0,ibu:0,gaji:0,galih:0,helm:''}; if (!o||typeof o!=='object') return g; for (const k in TEMU) if (NM.includes(o.temu?.[k])) g.temu[k]=o.temu[k]; for (const k of ['pamit','ibu','gaji']) g[k]=o[k]?1:0; g.galih=Math.max(0,Math.min(2,Math.floor(+o.galih)||0)); if (NM.includes(o.helm)) g.helm=o.helm; return g; };
/* panah di kamar menunjuk pintu kalau adegan berikutnya ada di luar */ const diPintu=()=>galihNanti()||antre()==='pamit';
return {A,TEMU,tamu,temu,buka,pamitPilih,antre,tujuan,tujuanAkhir,galihNanti,diPintu,gajiPertama,tugasKantor,rapi,get main() { return main; }}; })();
