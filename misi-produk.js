/* Jalur Product Engineer. Fungsi "cek" pada misi web berjalan di dalam bingkai pratinjau, jadi hanya boleh memakai t (alat bantu) dan halaman pemain. */
/* kode awal sampai fungsi pertama, disambung jawaban lengkap di petunjuk ketiga */
const isiSolusi=j=>{ for (const m of MISI) if (m.jalur===j&&m.solusi===null) { const i=m.awal.search(/^def /m), isi=m.bantu[2], f=/^def (\w+)/.exec(isi)[1], k=m.awal.search(new RegExp('^def '+f+'\\b','m')); m.solusi=m.awal.slice(0,k<0?i:k)+isi+'\n'; } };
{
let GR=null; const grafikModul=()=>P=>{ GR=null; const mk=j=>P.B(j,([l,v],kw)=>{ const L=P.toJs(l), W=P.toJs(v); if (!Array.isArray(L)||!Array.isArray(W)||L.length!==W.length) throw P.err('ValueError','label dan nilai harus list dengan panjang yang sama'); GR={j,l:L.map(String),v:W,judul:kw.judul?String(kw.judul):'',satuan:kw.satuan?String(kw.satuan):''}; return null; }); return {grafik:{batang:mk('batang'),garis:mk('garis'),lingkaran:mk('lingkaran')}}; };
/* jejak 60 orang tua: ada yang membuka dua kali, dan satu akun uji yang meloncat langsung ke kirim */
const KEJADIAN=(()=>{ const L=['siapa,langkah'], n=[60,52,21,19]; ['buka halaman','pilih menu','isi kelas','kirim'].forEach((l,x)=>{ for (let i=0;i<n[x];i++) { L.push(`ortu${i+1},${l}`); if (x===0&&i%4===1||x===1&&i%9===2) L.push(`ortu${i+1},${l}`); } }); L.push('akun-uji,kirim'); return L.join('\n')+'\n'; })();
tambah('prod',[
{ id:'p1', judul:'Dengarkan dulu, baru bikin', alat:'rapat', xp:140, uang:150000, menit:8, dari:'dita',
  cerita:'Halo! Aku Dita, bikin katering bekal untuk satu SD. Kata Bu Yati kamu bisa bikin aplikasi. Aku mau aplikasi yang kayak aplikasi ojek itu lho, biar kelihatan keren. Kapan bisa mulai?',
  ajar:[
    {j:'Apa kerja Product Engineer?',t:'Product Engineer tetap menulis kode, tetapi tanggung jawabnya lebih lebar: <b>masalah penggunanya harus benar-benar selesai</b>. Ia bicara dengan pengguna, memutuskan apa yang dibuat lebih dulu, membuatnya, lalu mengukur hasilnya.<br><br>Peran ini makin dicari sejak AI bisa mengetik sebagian besar kode. Yang langka sekarang adalah orang yang tahu <b>kode apa yang layak ditulis</b>.'},
    {j:'Orang meminta solusi, tugasmu mencari masalahnya',t:'"Aku mau aplikasi kayak ojek" adalah tebakan solusi. Masalahnya belum disebut. Cara menemukannya: tanyakan <b>kejadian nyata yang sudah lewat</b>, jangan menanyakan masa depan.',kode:'Bagus:  "Ceritakan pesanan terakhir yang bermasalah."\nBagus:  "Berapa kali itu terjadi minggu lalu?"\nLemah:  "Kalau saya buatkan, kamu mau pakai?"\n        (orang baik akan menjawab mau)',tanya:{q:'Kenapa "kamu mau pakai kalau saya buatkan?" pertanyaan yang lemah?',o:['Terlalu sopan','Jawabannya hampir selalu ya, dan tidak membuktikan apa pun','Karena harus ditulis, bukan diucapkan'],b:1,k:'Tepat. Orang ingin menyenangkanmu. Kejadian yang sudah lewat tidak bisa berbasa-basi.'}},
    {j:'Cara rapat di game ini',t:'Dita hanya punya waktu untuk beberapa pertanyaan. Pilih pertanyaan yang memberimu <b>fakta</b>. Setiap fakta masuk ke catatanmu.<br><br>Setelah semua fakta terkumpul, kamu menulis tiga catatan: <b>masalahnya</b>, <b>versi pertama yang paling kecil</b>, dan <b>ukuran berhasil</b>. Tiga hal itu pegangan setiap product engineer sebelum membuka editor.'} ],
  tugas:'Wawancarai Dita sampai kamu tahu <b>lima hal</b> di daftar periksa, lalu tulis catatannya. Kamu punya <b>6 pertanyaan</b>, jadi hanya boleh meleset sekali.',
  langkah:['Mulai dari satu kejadian nyata, misalnya pesanan terakhir yang bermasalah.','Setelah tahu alurnya, tanyakan bagian mana yang paling menyusahkan.','Minta angka: berapa kali, dan berapa ruginya.','Tanyakan cara Dita mengakalinya sekarang, dan siapa saja yang terlibat.','Tulis catatan: masalah, versi pertama, dan ukuran berhasil.'],
  rapat:{lawan:'dita',tempat:'Dapur katering, jam 10 pagi',jatah:6,buka:'Duduk, duduk. Maaf berantakan, baru selesai kirim bekal. Jadi gimana, bisa kan bikin aplikasi yang kayak ojek itu?',tutup:'Wah, kamu orang pertama yang tanya sedetail ini. Yang kemarin langsung kasih harga.',
    topik:[['alur','Alur pesanan dari awal sampai akhir'],['sakit','Bagian yang paling menyusahkan'],['angka','Seberapa sering dan berapa ruginya'],['akal','Cara Dita mengakalinya sekarang'],['siapa','Siapa saja yang memakai']],
    tanya:[
      {t:'Fitur apa saja yang kamu mau di aplikasinya?',j:'Hmm... peta, poin, chat, voucher, pembayaran, bintang lima. Oh, sama mode gelap!',k:'Kamu mendapat daftar keinginan, tetapi belum satu pun masalah. Memikirkan solusi itu tugasmu, bukan tugas Dita.'},
      {t:'Boleh ceritakan pesanan terakhir yang bermasalah, dari awal sampai akhir?',j:'Kemarin! Orang tua pesan lewat grup WA. Aku salin ke buku. Jam sembilan malam ada yang tulis "besok anakku tanpa ikan ya". Ketimbun chat lain, tidak kusalin. Paginya anaknya dapat ikan, dan dia alergi.',f:'alur',c:'Orang tua memesan di grup WA, Dita menyalin ke buku, dan perubahan malam hari sering tidak tersalin.'},
      {t:'Kalau saya buatkan aplikasi, kamu pasti mau pakai, kan?',j:'Mau dong! Pasti!',k:'Dita menjawab untuk menyenangkanmu. Tidak ada fakta baru yang bisa kamu catat.'},
      {t:'Dari semua langkah itu, mana yang paling bikin pusing?',setelah:1,j:'Perubahan malam hari. Memasaknya sih gampang. Yang bikin aku tidak tidur itu takut ada chat yang kelewat.',f:'sakit',c:'Yang paling menyusahkan adalah perubahan pesanan di malam hari, bukan memasak atau mengantar.'},
      {t:'Berapa kali bekalnya salah minggu lalu, dan berapa ruginya?',setelah:1,j:'Sebentar, kulihat buku. Sebelas kotak salah. Satu kotak dua puluh dua ribu, jadi... wah, dua ratus empat puluh ribuan. Baru sadar.',f:'angka',c:'Minggu lalu 11 kotak salah. Dengan Rp22.000 per kotak, ruginya sekitar Rp242.000 seminggu.'},
      {t:'Sekarang kamu mengakalinya bagaimana?',j:'Tiap malam jam sebelas aku baca ulang semua chat dari atas. Pernah coba formulir daring, tapi orang tua lupa tautannya, jadi balik lagi ke WA.',f:'akal',c:'Dita membaca ulang semua chat jam 11 malam. Formulir daring pernah gagal karena orang tua lupa tautannya.'},
      {t:'Siapa saja yang ikut memakai alur ini, dan lewat alat apa?',j:'Enam puluhan orang tua. Semuanya pakai WA, banyak yang HP-nya lama. Sama aku, satu-satunya yang baca buku itu.',f:'siapa',c:'Penggunanya sekitar 60 orang tua dengan WA dan HP lama, serta Dita sendiri.'},
      {t:'Warna aplikasinya mau apa?',j:'Oranye! Eh, atau hijau ya. Hijau itu segar.',k:'Belum waktunya. Kalau masalahnya salah, warna sebagus apa pun tidak menolong.'}],
    simpul:[
      {n:'Masalahnya',q:'Mana kalimat masalah yang paling tepat?',o:['Dita belum punya aplikasi pemesanan seperti aplikasi ojek.','Perubahan pesanan di malam hari sering tidak tercatat, sehingga sekitar 11 kotak bekal salah setiap minggu.','Orang tua murid kurang disiplin saat memesan.'],b:1,k:['Itu solusi yang ditebak, belum masalahnya. Apa yang membuat Dita tidak tidur?','','Menyalahkan pengguna tidak menghasilkan perbaikan. Lihat lagi di langkah mana informasinya hilang.']},
      {n:'Versi pertama yang paling kecil',q:'Apa yang kamu buat lebih dulu?',o:['Aplikasi Android dan iOS dengan peta, pembayaran, dan poin.','Buku catatan digital yang hanya dibuka Dita.','Satu halaman web ringan: orang tua mengubah pesanan sampai jam 8 malam, dan Dita melihat satu daftar yang selalu terbaru.'],b:2,k:['Itu berbulan-bulan kerja, dan masalah malam hari belum tentu selesai.','Dita tetap harus menyalin dari WA, jadi chat yang ketimbun tetap hilang.','']},
      {n:'Ukuran berhasil',q:'Bagaimana kamu tahu ini berhasil?',o:['Kotak bekal yang salah turun dari 11 menjadi paling banyak 2 per minggu dalam sebulan.','Halamannya dibuka 1.000 kali.','Dita bilang tampilannya bagus.'],b:0,k:['','Halaman yang sering dibuka bisa saja karena orang bingung. Ukur masalahnya, bukan keramaiannya.','Menyenangkan didengar, tetapi bekal yang salah bisa tetap sebelas.']}] },
  bantu:['Pertanyaan yang bagus menanyakan hal yang sudah terjadi. Yang lemah menanyakan keinginan atau masa depan.','Beberapa pertanyaan baru muncul setelah Dita menceritakan pesanan terakhir yang bermasalah. Mulai dari sana.','Tanyakan berurutan:\n1. Ceritakan pesanan terakhir yang bermasalah\n2. Mana yang paling bikin pusing\n3. Berapa kali salah, berapa ruginya\n4. Cara mengakalinya sekarang\n5. Siapa saja yang memakai\n\nCatatan: perubahan malam hari tidak tercatat,\nsatu halaman web ringan, dan 11 menjadi\npaling banyak 2 per minggu.'],
  usai:{inti:'Ternyata aku tidak butuh aplikasi ojek, ya. Aku butuh tidur nyenyak. Bikin yang kecil itu dulu!',nyata:'Wawancarai satu pemilik usaha di sekitarmu selama 20 menit. Jangan menawarkan apa pun. Pulang dengan satu kalimat masalah dan satu angka.',tanya:['Pengguna meminta fitur tertentu. Apa yang kamu lakukan?','Saya tanya kejadian terakhir yang membuat mereka membutuhkannya, seberapa sering, dan cara mereka mengakalinya. Setelah masalahnya jelas, baru saya pilih solusi terkecil yang bisa diukur.']}, skill:['Riset pengguna','Menentukan lingkup'], porto:{t:'Wawancara pengguna katering bekal',d:'Dari "mau aplikasi kayak ojek" menjadi satu masalah terukur, versi pertama yang kecil, dan ukuran berhasil.'} },

{ id:'w1', judul:'Halaman pertama untuk laundry', alat:'web', xp:140, uang:200000, menit:12, dari:'laundry', buka:['html'],
  cerita:'Halo, saya pemilik Laundry Bersih di ujung gang. Banyak yang tanya harga lewat WA, capek jawabnya. Bisa dibuatkan halaman kecil? Ada nama, daftar harga, dan tombol WA saja sudah cukup.',
  ajar:[
    {j:'Dari catatan ke halaman',t:'Setelah tahu masalahnya, product engineer membuat sendiri jawabannya. Yang paling cepat dirilis biasanya halaman web, dan bahannya tiga: <b>HTML</b> untuk isi, <b>CSS</b> untuk rupa, <b>JavaScript</b> untuk perilaku.<br><br>Masalah Pak Seno jelas: orang bertanya harga berulang-ulang. Versi terkecilnya satu halaman, tanpa aplikasi.'},
    {j:'HTML memakai tag',t:'Isi dibungkus <b>tag</b> pembuka dan penutup. Nama tag menjelaskan maknanya, dan itu penting bagi mesin pencari serta pembaca layar.',kode:'<h1>Judul utama, satu saja</h1>\n<p>Paragraf biasa.</p>\n<ul>\n  <li>Butir pertama</li>\n  <li>Butir kedua</li>\n</ul>'},
    {j:'Tautan dan gambar',t:'<code>&lt;a href="..."&gt;</code> membuat tautan. <code>&lt;img&gt;</code> menampilkan gambar dan <b>wajib</b> punya <code>alt</code>, yaitu keterangan untuk orang yang tidak bisa melihatnya.',kode:'<a href="https://wa.me/6280000000000">Chat WhatsApp</a>\n<img src="mesin.jpg" alt="Tiga mesin cuci berjajar">',tanya:{q:'Kenapa harga sebaiknya ditulis di <ul> atau <table>, bukan satu paragraf panjang?',o:['Supaya kodenya lebih banyak','Supaya strukturnya terbaca jelas oleh orang dan mesin','Karena <p> tidak boleh berisi angka'],b:1,k:'Tepat. Tag yang sesuai maknanya disebut HTML semantik.'}} ],
  tugas:'Buat halaman berisi satu <code>&lt;h1&gt;</code>, daftar minimal <b>3 harga</b>, gambar dengan <code>alt</code>, dan tautan WhatsApp ke <code>https://wa.me/6280000000000</code>.',
  langkah:['Ganti isi <code>&lt;h1&gt;</code> dengan nama usahanya.','Tulis <code>&lt;ul&gt;</code> berisi tiga <code>&lt;li&gt;</code>, misalnya "Cuci kering Rp6.000 per kg".','Tambahkan <code>alt</code> yang menjelaskan gambar pada <code>&lt;img&gt;</code>.','Buat tautan <code>&lt;a href="https://wa.me/6280000000000"&gt;Pesan lewat WhatsApp&lt;/a&gt;</code>.','Bungkus semuanya di dalam <code>&lt;main&gt;</code>.'],
  berkas:{html:'<h1>Judul halaman</h1>\n<p>Tulis satu kalimat tentang laundry ini.</p>\n\n<!-- daftar harga di sini -->\n\n<img src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'240\' height=\'140\'%3E%3Crect width=\'240\' height=\'140\' fill=\'%23dbe7f5\'/%3E%3Crect x=\'80\' y=\'20\' width=\'80\' height=\'100\' rx=\'8\' fill=\'%23fff\'/%3E%3Ccircle cx=\'120\' cy=\'78\' r=\'26\' fill=\'%231f5fbf\'/%3E%3C/svg%3E">\n\n<!-- tautan WhatsApp di sini -->\n',css:'body { font-family: system-ui, sans-serif; margin: 24px; line-height: 1.6; color: #1b1a1f; }\nimg { max-width: 100%; border-radius: 8px; }\na { color: #14408a; }'},
  cek:[['Ada satu judul utama yang sudah diisi',t=>t.$$('h1').length===1&&t.$('h1').textContent.trim().length>3&&!/^Judul halaman$/i.test(t.$('h1').textContent.trim())],['Ada minimal 3 harga',t=>{ const n=t.$$('li, tr').filter(e=>/\d/.test(e.textContent)).length; return n>=3||`Baru ${n} butir yang memuat angka.`; }],['Gambar punya keterangan alt',t=>{ const g=t.$('img'); return !!g&&(g.getAttribute('alt')||'').trim().length>=5||'Tambahkan alt="..." yang menjelaskan isi gambar.'; }],['Tautan WhatsApp benar',t=>!!t.$('a[href="https://wa.me/6280000000000"]')],['Isi dibungkus main',t=>!!t.$('main h1')&&!!t.$('main a')]],
  bantu:['Kerjakan dari atas ke bawah. Pratinjau di samping berubah setiap kali kamu menekan Jalankan.','Setiap tag yang dibuka harus ditutup. <li> dengan </li>, <ul> dengan </ul>.','<main>\n  <h1>Laundry Bersih</h1>\n  <p>Cuci hari ini, wangi besok.</p>\n  <ul>\n    <li>Cuci kering: Rp6.000 per kg</li>\n    <li>Cuci setrika: Rp8.000 per kg</li>\n    <li>Selimut: Rp25.000 per lembar</li>\n  </ul>\n  <img alt="Mesin cuci bukaan depan" src="(biarkan isi src yang tadi)">\n  <a href="https://wa.me/6280000000000">Pesan lewat WhatsApp</a>\n</main>'],
  solusi:{html:`<main>
  <h1>Laundry Bersih</h1>
  <p>Cuci, setrika, dan antar untuk warga sekitar kos.</p>

  <h2>Harga</h2>
  <ul>
    <li>Cuci kering: Rp6.000 per kg</li>
    <li>Cuci setrika: Rp8.000 per kg</li>
    <li>Selimut: Rp25.000 per lembar</li>
  </ul>

  <img alt="Mesin cuci bukaan depan" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='140'%3E%3Crect width='240' height='140' fill='%23dbe7f5'/%3E%3Crect x='80' y='20' width='80' height='100' rx='8' fill='%23fff'/%3E%3Ccircle cx='120' cy='78' r='26' fill='%231f5fbf'/%3E%3C/svg%3E">

  <p><a href="https://wa.me/6280000000000">Pesan lewat WhatsApp</a></p>
</main>
`},
  usai:{inti:'Halaman sederhana yang jelas sudah memecahkan masalah pelanggan. Tidak semua web butuh kerangka kerja besar.',nyata:'Unggah berkas ini ke repo GitHub, lalu nyalakan GitHub Pages. Kamu langsung punya alamat web sungguhan.',tanya:['Apa itu HTML semantik?','Memakai tag sesuai maknanya, misalnya nav, main, dan button, sehingga mesin pencari dan pembaca layar memahami strukturnya.']}, skill:['HTML'], porto:{t:'Halaman Laundry Bersih',d:'Satu halaman semantik dengan daftar harga dan tombol WhatsApp.'} },

{ id:'w2', judul:'Rapi di HP, rapi di laptop', alat:'web', xp:160, uang:250000, menit:14, dari:'laundry', buka:['css'],
  cerita:'Bagus! Tapi waktu saya buka di HP, kartu harganya kepotong, harus digeser ke samping. Pelanggan saya kebanyakan pakai HP.',
  ajar:[
    {j:'CSS: memilih, lalu mengatur',t:'CSS memilih elemen, lalu menuliskan aturannya. <code>.kartu</code> memilih semua elemen dengan <code>class="kartu"</code>.',kode:'.kartu {\n  padding: 16px;\n  border: 1px solid #cccccc;\n  border-radius: 8px;\n}'},
    {j:'Grid: menyusun kolom',t:'<code>display: grid</code> menyusun anak-anaknya dalam kolom. <code>1fr</code> artinya satu bagian dari ruang yang tersisa. Tulis dulu versi HP: satu kolom.',kode:'.harga {\n  display: grid;\n  gap: 16px;\n  grid-template-columns: 1fr;\n}'},
    {j:'Media query: aturan untuk layar lebar',t:'Aturan di dalam <code>@media (min-width: 700px)</code> hanya berlaku kalau layarnya minimal selebar itu. Mulai dari HP lalu menambah untuk layar besar disebut <b>mobile first</b>.',kode:'@media (min-width: 700px) {\n  .harga { grid-template-columns: repeat(3, 1fr); }\n}',tanya:{q:'Kartu dibuat width: 400px. Apa yang terjadi di HP selebar 360px?',o:['Otomatis mengecil','Terpotong dan halaman bisa digeser ke samping','Kartunya hilang'],b:1,k:'Benar. Lebar tetap adalah penyebab paling umum halaman melebar di HP.'}} ],
  tugas:'Ubah CSS supaya kartu harga tampil <b>1 kolom di HP</b> (360px) dan <b>3 kolom di laptop</b> (900px), tanpa geser ke samping. Tombol minimal setinggi <b>44px</b> supaya mudah ditekan jempol.',
  langkah:['Hapus <code>width: 400px</code> dari <code>.kartu</code>.','Buat <code>.harga</code> menjadi grid satu kolom dengan <code>gap: 16px</code>.','Tambahkan media query <code>min-width: 700px</code> dengan tiga kolom.','Beri <code>.tombol</code> <code>display: inline-block</code> dan <code>padding: 14px 20px</code>.'],
  berkas:{html:'<main>\n  <h1>Laundry Bersih</h1>\n  <div class="harga">\n    <article class="kartu"><h2>Cuci kering</h2><p>Rp6.000 per kg</p></article>\n    <article class="kartu"><h2>Cuci setrika</h2><p>Rp8.000 per kg</p></article>\n    <article class="kartu"><h2>Selimut</h2><p>Rp25.000 per lembar</p></article>\n  </div>\n  <a class="tombol" href="https://wa.me/6280000000000">Pesan lewat WhatsApp</a>\n</main>',css:'body {\n  font-family: system-ui, sans-serif;\n  margin: 16px;\n  color: #1b1a1f;\n}\n\n.kartu {\n  width: 400px;\n  padding: 16px;\n  border: 1px solid #c9ccd6;\n  border-radius: 8px;\n}\n\n.tombol {\n  background: #14408a;\n  color: white;\n  text-decoration: none;\n}\n'},
  cek:[['Di HP: tidak bisa digeser ke samping',async t=>{ await t.lebar(360); const w=document.documentElement.scrollWidth; return w<=360||`Halamanmu selebar ${w}px di layar 360px.`; }],['Di HP: kartu bersusun satu kolom',async t=>{ await t.lebar(360); const k=t.$$('.kartu').map(e=>t.kotak(e)); return k[1].top>=k[0].bottom&&k[2].top>=k[1].bottom; }],['Di laptop: tiga kartu sejajar',async t=>{ await t.lebar(900); const k=t.$$('.kartu').map(e=>t.kotak(e)); return Math.abs(k[0].top-k[2].top)<2&&k[1].left>=k[0].right||'Di lebar 900px kartunya belum sejajar bertiga.'; }],['Kartu punya jarak',async t=>{ await t.lebar(900); const k=t.$$('.kartu').map(e=>t.kotak(e)); return k[1].left-k[0].right>=8; }],['Tombol minimal 44px',async t=>{ const h=t.kotak(t.$('.tombol')).height; return h>=44||`Tinggi tombolmu ${Math.round(h)}px.`; }]],
  bantu:['Hapus width: 400px lebih dulu, lalu Jalankan. Lihat apa yang berubah.','Kartu yang sejajar berasal dari grid di induknya (.harga), bukan di kartunya.','.harga {\n  display: grid;\n  gap: 16px;\n  grid-template-columns: 1fr;\n}\n.kartu {\n  padding: 16px;\n  border: 1px solid #c9ccd6;\n  border-radius: 8px;\n}\n.tombol {\n  display: inline-block;\n  margin-top: 16px;\n  padding: 14px 20px;\n  background: #14408a;\n  color: white;\n  text-decoration: none;\n}\n@media (min-width: 700px) {\n  .harga { grid-template-columns: repeat(3, 1fr); }\n}'],
  solusi:{css:`body {
  font-family: system-ui, sans-serif;
  margin: 16px;
  color: #1b1a1f;
}

.harga {
  display: grid;
  gap: 16px;
  grid-template-columns: 1fr;
}

.kartu {
  padding: 16px;
  border: 1px solid #c9ccd6;
  border-radius: 8px;
}

.tombol {
  display: inline-block;
  margin-top: 16px;
  padding: 14px 20px;
  background: #14408a;
  color: white;
  text-decoration: none;
  border-radius: 8px;
}

@media (min-width: 700px) {
  .harga {
    grid-template-columns: repeat(3, 1fr);
  }
}
`},
  usai:{inti:'Mobile first membuatmu menulis lebih sedikit CSS dan melayani mayoritas pengguna lebih dulu.',nyata:'Buka web mana saja, tekan F12, lalu nyalakan mode perangkat untuk melihatnya selebar HP.',tanya:['Apa beda flexbox dan grid?','Flexbox menyusun satu arah, baris atau kolom. Grid menyusun dua arah sekaligus. Keduanya sering dipakai bersama.']}, skill:['CSS','Desain responsif'], porto:{t:'Kartu harga responsif',d:'Tata letak mobile first yang diuji di 360px dan 900px.'} },

{ id:'w3', judul:'Daftar belanja yang hidup', alat:'web', xp:180, uang:250000, menit:15, dari:'galih', buka:['js','html'],
  cerita:'Anak kos lantai bawah suka patungan belanja, tapi catatannya di kertas, hilang terus. Bikinin daftar belanja dong. Bisa nambah, bisa dicentang.',
  ajar:[
    {j:'JavaScript mengubah halaman',t:'<code>document.querySelector</code> mencari elemen dengan cara menulis yang sama seperti CSS. <code>textContent</code> membaca atau mengganti tulisannya.',kode:"const judul = document.querySelector('h1');\njudul.textContent = 'Belanja Sabtu';"},
    {j:'Menunggu kejadian',t:'<code>addEventListener</code> menjalankan fungsi saat sesuatu terjadi. Formulir yang dikirim akan memuat ulang halaman, kecuali kamu menahannya dengan <code>preventDefault()</code>.',kode:"form.addEventListener('submit', (e) => {\n  e.preventDefault();\n  console.log(kotak.value);\n});"},
    {j:'Membuat elemen baru',t:'<code>createElement</code> membuat elemen, <code>append</code> menempelkannya. Selalu isi teks lewat <code>textContent</code>. Memakai <code>innerHTML</code> untuk tulisan pengguna membuka celah keamanan.',kode:"const li = document.createElement('li');\nli.textContent = 'Telur';\ndaftar.append(li);",tanya:{q:'Kenapa tulisan dari pengguna sebaiknya masuk lewat textContent?',o:['Lebih pendek ditulis','Supaya tulisan berisi tag tidak dijalankan sebagai kode','Supaya hurufnya tebal'],b:1,k:'Benar. Celah itu bernama XSS, dan textContent mencegahnya.'}} ],
  tugas:'Lengkapi JavaScript: menambah barang, menolak isian kosong, mencentang barang saat diklik (class <code>selesai</code>), dan menampilkan jumlah yang <b>belum</b> dibeli di <code>#sisa</code>.',
  langkah:['Di dalam submit: panggil <code>e.preventDefault()</code>.','Ambil <code>kotak.value.trim()</code>. Kalau kosong, <code>return</code>.','Buat <code>li</code>, isi <code>textContent</code>, dan tempel ke daftar.','Pasang klik pada li: <code>li.classList.toggle(\'selesai\')</code>.','Tulis fungsi <code>hitung()</code> yang menghitung <code>li:not(.selesai)</code> dan panggil setiap ada perubahan.','Kosongkan kotak setelah menambah.'],
  berkas:{html:'<h1>Belanja kos</h1>\n<form id="form">\n  <label for="barang">Barang</label>\n  <input id="barang" autocomplete="off">\n  <button>Tambah</button>\n</form>\n<ul id="daftar"></ul>\n<p>Belum dibeli: <b id="sisa">0</b></p>',css:'body { font-family: system-ui, sans-serif; margin: 20px; color: #1b1a1f; }\ninput, button { font: inherit; padding: 10px; }\nli { padding: 8px 0; cursor: pointer; }\n.selesai { text-decoration: line-through; color: #6b7080; }',js:"const form = document.querySelector('#form');\nconst kotak = document.querySelector('#barang');\nconst daftar = document.querySelector('#daftar');\nconst sisa = document.querySelector('#sisa');\n\nfunction hitung() {\n  // tampilkan jumlah yang belum dicentang di #sisa\n}\n\nform.addEventListener('submit', (e) => {\n  // tahan pengiriman, lalu tambahkan barang\n});\n"},
  cek:[['Menambah barang ke daftar',async t=>{ await t.isi(t.$('#barang'),'Telur'); const ok=await t.kirim(t.$('#form')); if (!ok) return 'Halaman dimuat ulang. Tambahkan e.preventDefault().'; return t.$$('#daftar li').length===1&&t.$('#daftar li').textContent.includes('Telur'); }],['Kotak dikosongkan setelah menambah',t=>t.$('#barang').value===''],['Isian kosong ditolak',async t=>{ const n=t.$$('#daftar li').length; await t.isi(t.$('#barang'),'   '); await t.kirim(t.$('#form')); return n>0&&t.$$('#daftar li').length===n; }],['Klik mencentang, klik lagi membatalkan',async t=>{ const l=t.$('#daftar li'); await t.klik(l); const a=l.classList.contains('selesai'); await t.klik(l); return a&&!l.classList.contains('selesai'); }],['Jumlah sisa selalu tepat',async t=>{ await t.isi(t.$('#barang'),'Mie'); await t.kirim(t.$('#form')); const a=t.$('#sisa').textContent.trim(); await t.klik(t.$('#daftar li')); const b=t.$('#sisa').textContent.trim(); return a==='2'&&b==='1'||`Setelah dua barang: ${a}. Setelah satu dicentang: ${b}.`; }],['Tulisan berisi tag tidak menjadi elemen',async t=>{ await t.isi(t.$('#barang'),'<b>gula</b>'); await t.kirim(t.$('#form')); return !!t.$('#daftar li')&&!t.$('#daftar li b')||'Pakai textContent, bukan innerHTML.'; }]],
  bantu:['Mulai dari satu hal: menambah li. Setelah lolos, baru centang, lalu hitung.','hitung() dipanggil di dua tempat: setelah menambah, dan di dalam klik.',"function hitung() {\n  sisa.textContent = document.querySelectorAll('#daftar li:not(.selesai)').length;\n}\n\nform.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const nama = kotak.value.trim();\n  if (!nama) return;\n  const li = document.createElement('li');\n  li.textContent = nama;\n  li.addEventListener('click', () => {\n    li.classList.toggle('selesai');\n    hitung();\n  });\n  daftar.append(li);\n  kotak.value = '';\n  hitung();\n});"],
  solusi:{js:`const form = document.querySelector('#form');
const kotak = document.querySelector('#barang');
const daftar = document.querySelector('#daftar');
const sisa = document.querySelector('#sisa');

function hitung() {
  sisa.textContent = document.querySelectorAll('#daftar li:not(.selesai)').length;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nama = kotak.value.trim();
  if (!nama) return;

  const li = document.createElement('li');
  li.textContent = nama; // textContent: tag HTML tetap jadi tulisan biasa
  li.addEventListener('click', () => {
    li.classList.toggle('selesai');
    hitung();
  });

  daftar.append(li);
  kotak.value = '';
  hitung();
});
`},
  usai:{inti:'Tangkap kejadian, ubah data, perbarui tampilan. React, Vue, dan Svelte hanyalah cara yang lebih rapi untuk pola ini.',nyata:'Tambahkan localStorage supaya daftar tidak hilang saat halaman ditutup, lalu unggah ke GitHub Pages.',tanya:['Apa fungsi preventDefault?','Membatalkan perilaku bawaan browser, misalnya memuat ulang halaman saat formulir dikirim.']}, skill:['JavaScript'], porto:{t:'Aplikasi daftar belanja kos',d:'Menambah, mencentang, dan menghitung sisa, aman dari HTML yang disisipkan.'} },

{ id:'w6', judul:'Membuat API sendiri', alat:'web', xp:230, uang:400000, menit:15, dari:'laundry', buka:['js'], berkasJs:'server.js',
  cerita:'Pesanan masuk masih saya catat manual dari formulir. Bisa disimpan di server saja? Kata teman saya namanya "API".',
  ajar:[
    {j:'Backend: pelayan di dapur',t:'Backend menerima permintaan, memeriksa, menyimpan, lalu membalas. <b>API</b> adalah daftar menunya: alamat mana untuk apa.',kode:'GET    /api/pesanan      ambil semua pesanan\nGET    /api/pesanan/7    ambil pesanan nomor 7\nPOST   /api/pesanan      buat pesanan baru'},
    {j:'Rute: pasangan metode dan alamat',t:'Bentuk ini mirip Express, kerangka backend yang banyak dipakai di Node.js. <code>:id</code> berarti bagian yang berubah-ubah, dan isinya ada di <code>req.params.id</code>.',kode:"app.get('/api/halo/:nama', (req, res) => {\n  res.json({ pesan: 'Halo ' + req.params.nama });\n});"},
    {j:'Kode status yang tepat',t:'<b>200</b> berhasil, <b>201</b> berhasil dibuat, <b>400</b> isian salah, <b>404</b> tidak ditemukan. Kode yang tepat membuat frontend tahu harus menampilkan apa.',kode:"res.status(404).json({ galat: 'Pesanan tidak ada' });",tanya:{q:'Formulir di frontend sudah memeriksa isian. Perlukah backend memeriksa lagi?',o:['Tidak, buang waktu','Ya, orang bisa mengirim permintaan langsung tanpa formulir','Hanya kalau servernya mahal'],b:1,k:'Tepat. Pemeriksaan di browser untuk kenyamanan. Pemeriksaan di server untuk keamanan.'}} ],
  tugas:'Lengkapi tiga rute. <b>POST</b> menerima <code>{ nama, kg }</code>: nama wajib teks tidak kosong, kg wajib angka lebih dari 0. Totalnya <code>kg × 8000</code> dihitung <b>di server</b>.',
  langkah:['<code>GET /api/pesanan</code>: balas daftar pesanan.','<code>GET /api/pesanan/:id</code>: cari yang id-nya sama. Ingat, <code>req.params.id</code> adalah teks, jadi ubah dengan <code>Number()</code>. Kalau tidak ada, balas 404.','<code>POST</code>: ambil <code>req.body</code>, periksa, balas 400 kalau salah.','Buat pesanan dengan id baru dan total, simpan, lalu balas 201 beserta pesanannya.'],
  berkas:{js:"const app = buatApp();\nconst pesanan = [\n  { id: 1, nama: 'Ayu', kg: 3, total: 24000 },\n];\n\napp.get('/api/pesanan', (req, res) => {\n  res.json([]);\n});\n\n// GET /api/pesanan/:id\n\n// POST /api/pesanan\n\n\n// coba di sini\nminta(app, 'GET', '/api/pesanan').then((b) => console.log(b.status, b.isi));\n"},
  pra:"function buatApp(){const R=[];const d=m=>(p,...f)=>{R.push([m,p,f[f.length-1]])};return{get:d('GET'),post:d('POST'),put:d('PUT'),patch:d('PATCH'),delete:d('DELETE'),use(){},listen(){},R}}async function minta(app,m,u,body){for(const[a,p,f]of app.R){if(a!==m)continue;const A=p.split('/'),B=u.split('?')[0].split('/');if(A.length!==B.length||!A.every((x,i)=>x[0]===':'||x===B[i]))continue;const req={params:Object.fromEntries(A.map((x,i)=>[x,B[i]]).filter(([x])=>x[0]===':').map(([x,v])=>[x.slice(1),decodeURIComponent(v)])),body:body===undefined?{}:JSON.parse(JSON.stringify(body)),query:{}};let S=200,isi,sel=false;const res={status(s){S=s;return res},json(x){if(sel)throw new Error('Balasan dikirim dua kali. Jangan lupa return setelah membalas galat.');isi=JSON.parse(JSON.stringify(x??null));sel=true;return res},send(x){return res.json(x)},end(){sel=true},sendStatus(s){S=s;sel=true}};await f(req,res);return{status:S,isi:sel?isi:undefined,dibalas:sel}}return{status:404,isi:{galat:'rute tidak ada'},rute:false}}",
  cek:[['GET mengembalikan semua pesanan',async()=>{ const b=await minta(app,'GET','/api/pesanan'); return Array.isArray(b.isi)&&b.isi.some(p=>p.nama==='Ayu'); }],['GET satu pesanan berdasarkan id',async()=>{ const b=await minta(app,'GET','/api/pesanan/1'); return b.rute===false?'Rute GET /api/pesanan/:id belum ada.':b.status===200&&b.isi?.nama==='Ayu'; }],['Id yang tidak ada dibalas 404',async()=>{ const b=await minta(app,'GET','/api/pesanan/999'); return b.rute!==false&&b.status===404&&b.dibalas||'Balas dengan res.status(404).json({ galat: ... }).'; }],['POST menyimpan dan membalas 201',async()=>{ const b=await minta(app,'POST','/api/pesanan',{nama:'Bagas',kg:2}); if (b.rute===false) return 'Rute POST /api/pesanan belum ada.'; const s=await minta(app,'GET','/api/pesanan'); return b.status===201&&b.isi?.total===16000&&b.isi.id!==1&&s.isi.some(p=>p.nama==='Bagas')||`Dibalas ${b.status} dengan ${JSON.stringify(b.isi)}.`; }],['Total dihitung di server, bukan dari pengirim',async()=>{ const b=await minta(app,'POST','/api/pesanan',{nama:'Curang',kg:10,total:1}); return b.isi?.total===80000||'Seseorang mengirim total: 1 dan kamu menerimanya.'; }],['Isian salah dibalas 400',async()=>{ for (const x of [{kg:2},{nama:'  ',kg:2},{nama:'A',kg:0},{nama:'A',kg:-3},{nama:'A',kg:'dua'}]) { const b=await minta(app,'POST','/api/pesanan',x); if (b.status!==400) return `${JSON.stringify(x)} dibalas ${b.status}, seharusnya 400.`; } return true; }]],
  bantu:['Rute pertama: ganti [] dengan pesanan.','Untuk POST, tulis semua pemeriksaan dulu. Pakai return supaya kode di bawahnya tidak ikut jalan.',"app.get('/api/pesanan', (req, res) => {\n  res.json(pesanan);\n});\n\napp.get('/api/pesanan/:id', (req, res) => {\n  const p = pesanan.find((x) => x.id === Number(req.params.id));\n  if (!p) return res.status(404).json({ galat: 'Pesanan tidak ada' });\n  res.json(p);\n});\n\napp.post('/api/pesanan', (req, res) => {\n  const { nama, kg } = req.body;\n  if (typeof nama !== 'string' || !nama.trim() || typeof kg !== 'number' || !(kg > 0)) {\n    return res.status(400).json({ galat: 'Nama wajib diisi dan kg harus lebih dari 0' });\n  }\n  const baru = { id: pesanan.length + 1, nama: nama.trim(), kg, total: kg * 8000 };\n  pesanan.push(baru);\n  res.status(201).json(baru);\n});"],
  solusi:{js:`const app = buatApp();
const pesanan = [
  { id: 1, nama: 'Ayu', kg: 3, total: 24000 },
];

app.get('/api/pesanan', (req, res) => {
  res.json(pesanan);
});

app.get('/api/pesanan/:id', (req, res) => {
  const ketemu = pesanan.find((p) => p.id === Number(req.params.id));
  if (!ketemu) return res.status(404).json({ galat: 'Pesanan tidak ditemukan' });
  res.json(ketemu);
});

app.post('/api/pesanan', (req, res) => {
  const { nama, kg } = req.body;
  if (typeof nama !== 'string' || !nama.trim()) {
    return res.status(400).json({ galat: 'Nama wajib diisi' });
  }
  if (typeof kg !== 'number' || !(kg > 0)) {
    return res.status(400).json({ galat: 'Berat harus angka lebih dari 0' });
  }

  // total dihitung di sini, bukan diambil dari pengirim
  const baru = { id: pesanan.length + 1, nama: nama.trim(), kg, total: kg * 8000 };
  pesanan.push(baru);
  res.status(201).json(baru);
});

// coba di sini
minta(app, 'POST', '/api/pesanan', { nama: 'Bagas', kg: 2 }).then((b) => console.log(b.status, b.isi));
`},
  usai:{inti:'Kamu sekarang full-stack: tampilan di depan, aturan di belakang. Dan kamu tidak percaya begitu saja pada kiriman orang.',nyata:'Pasang Node.js, jalankan npm install express, lalu pindahkan rute ini. Ganti array dengan SQLite.',tanya:['Kenapa total harus dihitung di server?','Karena apa pun yang dikirim browser bisa diubah pengguna. Harga dan hak akses selalu ditentukan server.']}, skill:['Backend','API'], porto:{t:'API pesanan laundry',d:'Tiga rute REST dengan validasi, kode status yang tepat, dan total yang dihitung server.'} },

{ id:'p2', judul:'Di mana orang menyerah?', alat:'py', xp:210, uang:300000, menit:14, dari:'dita',
  cerita:'Halaman pesanannya sudah dipakai! Tapi dari 60 orang tua yang buka, cuma belasan yang jadi mengirim. Sisanya balik lagi ke WA. Salahnya di mana, ya?',
  ajar:[
    {j:'Kejadian: jejak yang ditinggalkan pengguna',t:'Setiap kali orang melakukan sesuatu, aplikasi bisa mencatat satu <b>kejadian</b> (event): siapa, melakukan apa. Product engineer membacanya untuk melihat apa yang <b>benar-benar dilakukan</b> orang, bukan apa yang mereka katakan.',kode:'siapa,langkah\nortu1,buka halaman\nortu1,pilih menu\nortu2,buka halaman\nortu2,buka halaman     ← orang yang sama membuka dua kali'},
    {j:'Corong: berapa orang sampai di setiap langkah',t:'<b>Corong</b> (funnel) menghitung orang yang tersisa di setiap langkah. Yang dihitung <b>orang</b>, bukan klik. Satu orang yang membuka sepuluh kali tetap satu orang. <b>Set</b> cocok untuk ini karena isinya selalu unik.',kode:'buka = {"ayu", "bagas", "citra", "ayu"}\npilih = {"ayu", "citra"}\nprint(len(buka), len(pilih))\nprint("berhenti:", buka - pilih)\nprint("lanjut:", buka & pilih)',coba:1},
    {j:'Kebocoran terbesar dibaca dari persentase',t:'Dari 60 ke 52 orang, yang hilang 13 persen. Dari 52 ke 21, yang hilang 60 persen. Perbaiki langkah kedua lebih dulu, karena di situlah kerjamu paling terasa.',kode:'sebelum, sesudah = 52, 21\nhilang = 1 - sesudah / sebelum\nprint(round(hilang * 100), "persen berhenti di sini")',coba:1,tanya:{q:'100 orang membuka halaman, 90 memilih menu, 30 mengisi kelas, 28 mengirim. Mana yang diperbaiki dulu?',o:['Tombol kirim','Langkah mengisi kelas','Halaman pembuka'],b:1,k:'Benar. Dari 90 tinggal 30. Dua pertiga orang menyerah di sana.'}} ],
  tugas:'1) Lengkapi <code>corong(kejadian, langkah)</code>: jumlah <b>orang berbeda</b> yang melewati setiap langkah <b>dan semua langkah sebelumnya</b>. 2) Lengkapi <code>bocor(angka, langkah)</code>: nama langkah yang kehilangan persentase orang terbesar. 3) Buat grafik batang yang judulnya menyebut langkah itu.',
  langkah:['Untuk setiap langkah, kumpulkan orangnya ke dalam set: <code>{k["siapa"] for k in kejadian if k["langkah"] == l}</code>.','Mulai langkah kedua, iris dengan yang lolos sebelumnya: <code>orang & lolos</code>. Orang yang meloncati langkah tidak dihitung.','Di <code>bocor</code>, bandingkan setiap angka dengan angka sebelumnya: <code>1 - angka[i] / angka[i - 1]</code>.','Lewati kalau angka sebelumnya 0, supaya tidak membagi dengan nol.','Tulis judul grafik yang menyebut langkah yang bocor.'],
  awal:`import csv
import grafik

LANGKAH = ["buka halaman", "pilih menu", "isi kelas", "kirim"]

with open("kejadian.csv") as f:
    KEJADIAN = list(csv.DictReader(f.read().splitlines()))


def corong(kejadian, langkah):
    hasil = []
    for l in langkah:
        # ini menghitung klik, belum menghitung orang
        hasil.append(len([k for k in kejadian if k["langkah"] == l]))
    return hasil


def bocor(angka, langkah):
    return langkah[-1]


angka = corong(KEJADIAN, LANGKAH)
print(angka)
print("Paling bocor di:", bocor(angka, LANGKAH))
grafik.batang(LANGKAH, angka, judul="Corong", satuan="orang")
`, berkas:{'kejadian.csv':KEJADIAN}, modul:grafikModul(), gambar:()=>GR,
  cek:[['Menghitung orang, bukan klik',p=>p.sama('corong',[[{siapa:'a',langkah:'x'},{siapa:'a',langkah:'x'},{siapa:'b',langkah:'x'}],['x']],[2])],['Orang yang meloncati langkah tidak dihitung',p=>p.sama('corong',[[{siapa:'a',langkah:'x'},{siapa:'a',langkah:'y'},{siapa:'z',langkah:'y'}],['x','y']],[1,1])],['Corong halaman Dita: 60, 52, 21, 19',p=>{ const a=p.ambil('angka'); return Array.isArray(a)&&a.join()==='60,52,21,19'||`Hasilmu ${Array.isArray(a)?a.join(', '):a}.`; }],['Kebocoran dihitung dari persentase',p=>{ const a=p.sama('bocor',[[100,60,20,19],['a','b','c','d']],'c'); return a===true?p.sama('bocor',[[60,52,21,19],['buka','pilih','kelas','kirim']],'kelas'):a; }],['Langkah tanpa orang tidak membuat program rusak',p=>p.sama('bocor',[[10,0,0],['a','b','c']],'b')],['Judul grafik menyebut langkah yang bocor',()=>/isi kelas/i.test(GR?.judul||'')||'Judul yang baik menyampaikan temuan, misalnya di langkah mana orang tua berhenti.']],
  bantu:['Ganti kurung siku menjadi kurung kurawal, dan simpan siapa-nya, bukan barisnya. Set membuang yang kembar.','Simpan set langkah sebelumnya di variabel lolos. Di langkah berikutnya: orang = orang & lolos.',`def corong(kejadian, langkah):
    hasil = []
    lolos = None
    for l in langkah:
        orang = {k["siapa"] for k in kejadian if k["langkah"] == l}
        if lolos is not None:
            orang = orang & lolos
        lolos = orang
        hasil.append(len(orang))
    return hasil


def bocor(angka, langkah):
    terburuk = 0
    nama = None
    for i in range(1, len(angka)):
        if angka[i - 1] == 0:
            continue
        hilang = 1 - angka[i] / angka[i - 1]
        if hilang > terburuk:
            terburuk = hilang
            nama = langkah[i]
    return nama


angka = corong(KEJADIAN, LANGKAH)
print(angka)
print("Paling bocor di:", bocor(angka, LANGKAH))
grafik.batang(LANGKAH, angka,
              judul="Enam dari sepuluh yang memilih menu berhenti di isi kelas",
              satuan="orang")`],
  solusi:null,
  usai:{inti:'Ternyata di "isi kelas"! Daftar kelasnya harus diketik sendiri, dan banyak yang tidak hafal kodenya. Itu kita ganti jadi tombol pilihan.',nyata:'Pasang PostHog atau Umami di salah satu halamanmu, catat tiga kejadian, lalu baca corongnya setelah seminggu.',tanya:['Fiturmu sudah rilis tapi jarang dipakai. Apa langkahmu?','Lihat corongnya untuk tahu di langkah mana orang berhenti, tonton atau tanya beberapa orang yang berhenti di sana, perbaiki satu hal, lalu ukur lagi.']}, skill:['Analitik produk','Python'], porto:{t:'Corong pemesanan bekal',d:'Menghitung orang berbeda per langkah dan menemukan 60 persen berhenti di pengisian kelas.'} },

{ id:'p3', judul:'Rilis untuk sepuluh orang dulu', alat:'web', xp:230, uang:400000, menit:15, dari:'dita', buka:['js'],
  cerita:'Tombol "ubah pesanan" yang baru sudah jadi? Aku deg-degan. Kalau rusak, enam puluh orang tua marah bareng. Bisa nggak dicoba beberapa orang dulu? Aku duluan juga boleh.',
  ajar:[
    {j:'Mengirim kode dan membuka fitur itu dua hal berbeda',t:'<b>Feature flag</b> adalah sakelar di dalam kode. Kode barunya sudah ada di produksi, tetapi hanya menyala untuk orang yang kamu pilih. Kalau bermasalah, matikan sakelarnya. Tidak perlu mengirim ulang seluruh aplikasi.',kode:"if (aktif('ubah-malam', pengguna.id)) {\n  tampilkanTombolBaru();\n} else {\n  tampilkanTombolLama();\n}"},
    {j:'Dibuka bertahap, dan orangnya harus tetap',t:'Rilis bertahap membuka fitur ke 10 persen orang, lalu 50, lalu semua. Memakai <code>Math.random()</code> adalah jebakan: orang yang sama melihat tombolnya muncul, hilang, muncul lagi.<br><br>Pakai <b>hash</b>: teks yang sama selalu menjadi angka yang sama.',kode:"angka('ubah-malam:ortu7')   // selalu 0 sampai 99, dan selalu sama\nangka('ubah-malam:ortu7')   // angka yang persis sama\n\nangka(...) < 20             // berarti sekitar 20 persen orang",tanya:{q:'Kenapa nama fitur ikut dimasukkan ke dalam hash?',o:['Supaya kodenya lebih panjang','Supaya orang yang kena uji coba tidak selalu orang yang sama untuk semua fitur','Karena angka() butuh dua kata'],b:1,k:'Benar. Tanpa nama fitur, segelintir orang yang sama selalu menjadi kelinci percobaan.'}},
    {j:'Sakelar darurat mengalahkan segalanya',t:'<code>nyala: false</code> berarti mati untuk <b>semua orang</b>, termasuk tim sendiri dan daftar <code>selalu</code>. Saat ada masalah jam dua pagi, kamu ingin satu sakelar yang pasti bekerja. Fitur yang tidak dikenal juga dianggap mati.'} ],
  tugas:'Lengkapi <code>aktif(fitur, id, aturan)</code>. Geser penggeser di pratinjau: kotak yang sudah menyala <b>tidak boleh padam</b> saat persennya dinaikkan.',
  langkah:['Ambil aturannya: <code>const a = aturan[fitur];</code>. Kalau tidak ada atau <code>nyala</code> bernilai false, balas <code>false</code>.','Kalau <code>id</code> ada di daftar <code>selalu</code>, balas <code>true</code>.','Selain itu, hitung <code>angka(fitur + \':\' + id)</code> dan bandingkan dengan <code>a.persen</code>.','Jalankan, lalu geser penggesernya pelan-pelan dari 0 ke 100.'],
  berkas:{html:'<h1>Siapa yang melihat tombol baru?</h1>\n<p>Satu kotak satu pengguna. Kotak biru sudah melihatnya.</p>\n<label for="geser">Dibuka untuk <b id="persen">20</b> persen</label>\n<input id="geser" type="range" min="0" max="100" step="10" value="20">\n<div id="peta"></div>',css:'body { font-family: system-ui, sans-serif; margin: 16px; color: #1b1a1f; }\nh1 { font-size: 22px; }\ninput { display: block; width: 100%; height: 44px; }\n#peta { display: grid; grid-template-columns: repeat(10, 1fr); gap: 4px; max-width: 320px; }\n#peta i { aspect-ratio: 1; background: #d9dbe3; border-radius: 3px; }\n#peta .ya { background: #14408a; }',js:`const ATURAN = {
  'ubah-malam': { nyala: true, persen: 20, selalu: ['dita'] },
  'poin-hadiah': { nyala: false, persen: 50, selalu: ['dita'] },
};

// angka(teks) sudah disediakan: teks yang sama selalu menjadi angka 0 sampai 99 yang sama
function aktif(fitur, id, aturan = ATURAN) {
  return Math.random() < 0.2;
}

console.log('dita, ubah-malam:', aktif('ubah-malam', 'dita'));
console.log('dita, poin-hadiah:', aktif('poin-hadiah', 'dita'));
gambar();
`},
  pra:"function angka(t){let h=2166136261;for(const c of t){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>13;h=Math.imul(h,1540483477);h^=h>>>15;return(h>>>0)%100}function gambar(){const P=document.querySelector('#peta'),S=document.querySelector('#geser'),A=document.querySelector('#persen');const lukis=()=>{A.textContent=S.value;P.replaceChildren();for(let i=1;i<=100;i++){const k=document.createElement('i');k.className=aktif('ubah-malam','ortu'+i,{'ubah-malam':{nyala:true,persen:Number(S.value),selalu:[]}})?'ya':'';P.append(k)}};S.addEventListener('input',lukis);lukis()}",
  cek:[['Fitur yang tidak dikenal dianggap mati',()=>aktif('tidak-ada','ortu1',{})===false],['Sakelar darurat berlaku untuk semua orang',()=>{ const a={x:{nyala:false,persen:100,selalu:['dita']}}; return aktif('x','dita',a)===false&&aktif('x','ortu1',a)===false||'Periksa nyala sebelum daftar selalu.'; }],['Daftar "selalu" bisa mencoba duluan',()=>aktif('x','dita',{x:{nyala:true,persen:0,selalu:['dita']}})===true],['Orang yang sama selalu mendapat jawaban yang sama',()=>{ const a={x:{nyala:true,persen:50,selalu:[]}}; for (let i=0;i<40;i++) { const s=aktif('x','ortu'+i,a); for (let j=0;j<6;j++) if (aktif('x','ortu'+i,a)!==s) return 'Jawabannya berubah-ubah. Math.random() tidak bisa dipakai di sini.'; } return true; }],['20 persen berarti sekitar 20 persen',()=>{ const a={x:{nyala:true,persen:20,selalu:[]}}; let n=0; for (let i=0;i<2000;i++) if (aktif('x','ortu'+i,a)) n++; return n>=320&&n<=480||`Menyala untuk ${(n/20).toFixed(1)} persen orang.`; }],['Dinaikkan ke 50 persen: tidak ada yang kehilangan fitur',()=>{ const f=p=>({x:{nyala:true,persen:p,selalu:[]}}); let n=0; for (let i=0;i<500;i++) { const s=aktif('x','ortu'+i,f(20)); if (s&&!aktif('x','ortu'+i,f(50))) return 'Ada orang yang tadinya punya, sekarang hilang.'; if (aktif('x','ortu'+i,f(50))) n++; } return n>200; }],['Fitur lain memilih orang yang lain',()=>{ const a={x:{nyala:true,persen:20,selalu:[]},y:{nyala:true,persen:20,selalu:[]}}; let sama=0, n=0; for (let i=0;i<1000;i++) if (aktif('x','ortu'+i,a)) { n++; if (aktif('y','ortu'+i,a)) sama++; } return n>0&&sama/n<.6||'Orangnya selalu sama. Masukkan nama fitur ke dalam angka(...).'; }]],
  bantu:['Kerjakan berurutan dari yang paling berkuasa: sakelar mati, lalu daftar selalu, lalu persen.',"Gabungkan nama fitur dan id sebelum dihitung: angka(fitur + ':' + id).","function aktif(fitur, id, aturan = ATURAN) {\n  const a = aturan[fitur];\n  if (!a || !a.nyala) return false;\n  if (a.selalu.includes(id)) return true;\n  return angka(fitur + ':' + id) < a.persen;\n}"],
  solusi:{js:`const ATURAN = {
  'ubah-malam': { nyala: true, persen: 20, selalu: ['dita'] },
  'poin-hadiah': { nyala: false, persen: 50, selalu: ['dita'] },
};

function aktif(fitur, id, aturan = ATURAN) {
  const a = aturan[fitur];
  if (!a || !a.nyala) return false; // sakelar darurat mengalahkan segalanya
  if (a.selalu.includes(id)) return true;
  return angka(fitur + ':' + id) < a.persen; // orang yang sama selalu mendapat jawaban yang sama
}

console.log('dita, ubah-malam:', aktif('ubah-malam', 'dita'));
console.log('dita, poin-hadiah:', aktif('poin-hadiah', 'dita'));
gambar();
`},
  usai:{inti:'Dua belas orang dulu, dan tidak ada yang mengeluh. Besok kita naikkan ke separuh. Baru kali ini aku tidur sebelum jam sebelas.',nyata:'Baca dokumentasi GrowthBook atau Unleash. Keduanya sumber terbuka dan memakai cara hash yang sama.',tanya:['Bagaimana kamu merilis fitur yang berisiko?','Di belakang feature flag: tim sendiri dulu, lalu persentase kecil yang orangnya tetap, pantau angka galat dan ukuran berhasil, naikkan bertahap, dan siapkan sakelar darurat.']}, skill:['JavaScript','Rilis bertahap'], porto:{t:'Feature flag dengan rilis bertahap',d:'Pembagian pengguna yang stabil lewat hash, daftar pencoba awal, dan sakelar darurat.'} },

{ id:'w7', kerja:1, judul:'Pull request pertamamu', alat:'tinjau', xp:240, uang:0, menit:10, dari:'lead',
  cerita:'Selamat datang di Tepi Layar, tim produk. Ada pull request menunggu, separuhnya ditulis asisten AI. Fitur ulasan produk. Demonya jalan, tapi QA bilang "kadang aneh". Tolong tinjau sebelum digabung.',
  ajar:[
    {j:'Pull request: minta izin menggabung',t:'Di kantor, kode tidak langsung masuk ke versi utama. Kamu membuat <b>pull request</b> (PR), lalu rekan meninjaunya. Komentar yang baik menyebut <b>baris, masalah, dampak, dan saran</b>.',kode:'Kurang: "ini salah"\nBaik:   "Baris 9: innerHTML dengan isi ulasan bisa menjalankan\n         skrip dari pengguna. Usul: pakai textContent."'},
    {j:'Empat hal yang sering lolos demo',t:'<b>await yang lupa</b>: memakai data sebelum datang.<br><b>Batas perulangan</b>: <code>&lt;=</code> melewati akhir daftar.<br><b>innerHTML</b> dengan tulisan pengguna.<br><b>Galat jaringan</b> yang tidak ditangani.',tanya:{q:'Kode const data = res.json() tanpa await. Apa isi data?',o:['Datanya','Sebuah Promise, belum datanya','null'],b:1,k:'Benar. Promise adalah janji. Isinya baru ada setelah ditunggu.'}} ],
  tugas:'Klik baris bermasalah dan pilih alasannya. Ada <b>4 masalah</b>.',
  langkah:['Ikuti data dari server: kapan datang, lalu ke mana?','Hitung perulangan dengan daftar berisi 2 ulasan.','Bayangkan seseorang menulis ulasan berisi tag HTML.'],
  kode:"async function tampilkanUlasan(produkId) {\n  const res = await fetch('/api/ulasan?produk=' + produkId);\n  const ulasan = res.json();\n  const kotak = document.querySelector('#ulasan');\n\n  for (let i = 0; i <= ulasan.length; i++) {\n    const div = document.createElement('div');\n    div.className = 'ulasan';\n    div.innerHTML = '<b>' + ulasan[i].nama + '</b>: ' + ulasan[i].isi;\n    kotak.append(div);\n  }\n}\n\ndocument.querySelector('#produk').addEventListener('change', (e) => {\n  tampilkanUlasan(e.target.value);\n});",
  temuan:[{b:[3],o:['json() sudah tidak dipakai','Lupa await, jadi ulasan masih berupa Promise','Harus memakai JSON.stringify'],y:1,k:'Tanpa await, ulasan.length adalah undefined dan tidak ada yang tampil. Sekalian periksa res.ok sebelum membacanya.'},{b:[6],o:['Harus memakai var','Perulangan satu langkah terlalu jauh','i harus mulai dari 1'],y:1,k:'Saat i sama dengan panjang daftar, ulasan[i] adalah undefined dan .nama membuat program berhenti. Pakai < atau for...of.'},{b:[9],o:['Tag b sudah kuno','Isi ulasan pengguna dijalankan sebagai HTML','Kutipnya harus ganda'],y:1,k:'Ini celah XSS. Buat elemen b sendiri dan isi dengan textContent.'},{b:[10],o:['append tidak bisa menerima div','Ulasan lama tidak dibersihkan, jadi menumpuk','Harus memakai prepend'],y:1,k:'Ganti produk dua kali dan ulasannya bercampur. Itulah "kadang aneh" yang dilihat QA. Panggil kotak.replaceChildren() sebelum mengisi.'}],
  bantu:['Satu masalah muncul hanya saat produk diganti dua kali. Baris mana yang menambah tanpa pernah menghapus?','Periksa baris 3, 6, dan 9 satu per satu.','Baris 3 (await), baris 6 (<=), baris 9 (innerHTML), baris 10 (menumpuk).'],
  usai:{inti:'"Kadang aneh" kini punya nama, baris, dan perbaikan. Itu yang membedakan peninjau yang baik.',nyata:'Baca PR yang sudah digabung di proyek open source favoritmu. Perhatikan cara mereka memberi komentar.',tanya:['Bagaimana memberi komentar pada kode rekan yang lebih senior?','Fokus ke kode, sebut dampaknya, ajukan sebagai pertanyaan atau usul, dan akui kalau kamu belum yakin.']}, skill:['Menilai kode AI','Kerja tim'], porto:{t:'Tinjauan PR fitur ulasan',d:'Menemukan Promise yang tidak ditunggu, batas perulangan, XSS, dan data yang menumpuk.'} },

{ id:'p4', kerja:1, judul:'Uji dulu, baru suruh agen AI', alat:'web', xp:260, uang:0, menit:15, dari:'lead', buka:['js'],
  cerita:'Hitungan ongkir mau kuserahkan ke agen AI. Dia cepat, tapi pernah bikin ongkir minus dan bangga. Jadi tulis ujinya dulu. Kalau ujimu kuat, kode salah tidak akan bisa lewat.',
  ajar:[
    {j:'Pekerjaan baru: menjaga pintu',t:'Agen AI bisa menulis fungsi dalam beberapa detik. Bagian yang butuh manusia adalah memastikan hasilnya <b>sesuai aturan</b>. Caranya: tulis uji lebih dulu, lalu biarkan agen mencoba sampai semua uji lolos.<br><br>Uji yang lemah berbahaya, karena kode salah pun lolos dan terlihat hijau.'},
    {j:'Satu uji: masukan dan jawaban yang diharapkan',t:'Kamu tidak perlu tahu isi kodenya. Baca aturannya, hitung jawabannya sendiri, lalu tuliskan.',kode:"{ nama: 'belanja kecil, dekat', belanja: 40000, km: 2, harap: 5000 }"},
    {j:'Kesalahan bersembunyi di batas',t:'Aturan berbunyi "100.000 <b>atau lebih</b>". Uji 40.000 dan 500.000 tidak akan membedakan <code>&gt;</code> dan <code>&gt;=</code>. Yang membedakan hanya angka <b>tepat di batas</b>: 100.000.<br><br>Uji juga saat <b>dua aturan bertemu</b>, misalnya belanja besar tetapi rumahnya terlalu jauh.',tanya:{q:'Aturan: jarak lebih dari 15 km di luar jangkauan. Uji mana yang paling berguna?',o:['1 km dan 100 km','Tepat 15 km dan sedikit di atasnya','15 kali 1 km'],b:1,k:'Benar. Tepat di batas dan sedikit di atasnya langsung membongkar tanda yang keliru.'}} ],
  tugas:'Tambahkan uji ke daftar <code>UJI</code> sampai <b>kelima percobaan agen yang salah</b> tertangkap, sementara kode yang benar tetap lolos. Pratinjau menunjukkan mana yang masih lolos.',
  langkah:['Baca tiga aturan di komentar paling atas.','Untuk setiap aturan, tulis satu uji tepat di batasnya.','Tulis satu uji untuk jarak yang tidak bulat, misalnya 4,2 km (ditulis <code>4.2</code>).','Tulis satu uji saat aturan 1 dan 2 bertemu.','Jalankan dan lihat tabel pratinjau. Yang masih lolos menunjukkan aturan yang belum kamu jaga.'],
  berkas:{html:'<h1>Percobaan agen AI</h1>\n<div id="tabel"></div>',css:'body { font-family: system-ui, sans-serif; margin: 16px; color: #1b1a1f; }\nh1 { font-size: 21px; }\ntable { border-collapse: collapse; width: 100%; }\ntd { border-bottom: 1px solid #d9dbe3; padding: 9px 6px; vertical-align: top; }\n.ya { color: #0d6b4a; font-weight: 650; }\n.tidak { color: #b3152f; font-weight: 650; }',js:`// Aturan ongkir:
// 1. Jarak lebih dari 15 km: null (di luar jangkauan), berapa pun belanjanya.
// 2. Belanja 100.000 atau lebih: gratis, hasilnya 0.
// 3. Selain itu: 5.000 untuk 3 km pertama, lalu 2.000 untuk setiap km berikutnya.
//    Kelebihan jarak dibulatkan ke atas. Contoh: 3,2 km dihitung 1 km tambahan.

const UJI = [
  { nama: 'belanja kecil, dekat', belanja: 40000, km: 2, harap: 5000 },
];

tampilkan(UJI);
`},
  pra:"const BENAR=(b,k)=>k>15?null:b>=100000?0:5000+2000*Math.max(0,Math.ceil(k-3));const AGEN=[(b,k)=>k>15?null:b>100000?0:5000+2000*Math.max(0,Math.ceil(k-3)),(b,k)=>k>15?null:b>=100000?0:5000+2000*Math.max(0,Math.floor(k-3)),(b,k)=>b>=100000?0:k>15?null:5000+2000*Math.max(0,Math.ceil(k-3)),(b,k)=>k>=15?null:b>=100000?0:5000+2000*Math.max(0,Math.ceil(k-3)),(b,k)=>k>15?null:b>=100000?0:5000+2000*Math.max(0,Math.ceil(k-2))];const penangkap=(i,U=UJI)=>U.find(u=>BENAR(u.belanja,u.km)===u.harap&&AGEN[i](u.belanja,u.km)!==u.harap);function tampilkan(U){const T=document.createElement('table'),baris=(a,b,c)=>{const r=T.insertRow();r.insertCell().textContent=a;const s=r.insertCell();s.textContent=b;s.className=c};const x=U.find(u=>BENAR(u.belanja,u.km)!==u.harap);baris('Kode yang benar',x?'Ditolak oleh uji \"'+x.nama+'\"':'Lolos semua uji',x?'tidak':'ya');AGEN.forEach((_,i)=>{const p=penangkap(i,U);baris('Percobaan '+(i+1)+' (salah)',p?'Tertangkap: '+p.nama:'Masih lolos',p?'ya':'tidak')});document.querySelector('#tabel').replaceChildren(T)}",
  cek:[['Semua ujimu sesuai aturan',()=>{ const x=UJI.find(u=>BENAR(u.belanja,u.km)!==u.harap); return !x||`Uji "${x.nama}" mengharapkan ${x.harap}, padahal menurut aturan ${BENAR(x.belanja,x.km)}.`; }],['Percobaan 1 tertangkap',()=>!!penangkap(0)||'Kesalahannya ada di aturan 2. Coba belanja tepat di batas.'],['Percobaan 2 tertangkap',()=>!!penangkap(1)||'Kesalahannya di pembulatan jarak. Coba jarak yang tidak bulat.'],['Percobaan 3 tertangkap',()=>!!penangkap(2)||'Coba belanja besar dengan rumah yang terlalu jauh.'],['Percobaan 4 tertangkap',()=>!!penangkap(3)||'Coba jarak tepat 15 km.'],['Percobaan 5 tertangkap',()=>!!penangkap(4)||'Coba jarak tepat 3 km atau lebih.'],['Nama ujinya jelas dan tidak kembar',()=>UJI.length>=5&&UJI.every(u=>String(u.nama||'').trim().length>=8)&&new Set(UJI.map(u=>u.nama)).size===UJI.length||'Tulis minimal 5 uji. Nama yang jelas membantu orang lain saat ujinya gagal.']],
  bantu:['Hitung harapannya dengan tangan dari aturan. Contoh 5 km: 5.000 + 2 × 2.000 = 9.000.','Empat angka penting: belanja 100000, jarak 15, jarak 3, dan jarak pecahan. Lalu satu uji gabungan: belanja besar dan jarak 16.',"const UJI = [\n  { nama: 'belanja kecil, dekat', belanja: 40000, km: 2, harap: 5000 },\n  { nama: 'tepat 100.000 sudah gratis', belanja: 100000, km: 2, harap: 0 },\n  { nama: 'jarak pecahan dibulatkan ke atas', belanja: 40000, km: 4.2, harap: 9000 },\n  { nama: 'belanja besar tetap ada batas jarak', belanja: 150000, km: 16, harap: null },\n  { nama: 'tepat 15 km masih dilayani', belanja: 40000, km: 15, harap: 29000 },\n  { nama: 'tepat 3 km belum kena tambahan', belanja: 40000, km: 3, harap: 5000 },\n];"],
  solusi:{js:`// Uji dipilih tepat di batas setiap aturan, ditambah satu saat dua aturan bertemu.
const UJI = [
  { nama: 'belanja kecil, dekat', belanja: 40000, km: 2, harap: 5000 },
  { nama: 'tepat 100.000 sudah gratis', belanja: 100000, km: 2, harap: 0 },
  { nama: 'jarak pecahan dibulatkan ke atas', belanja: 40000, km: 4.2, harap: 9000 },
  { nama: 'belanja besar tetap ada batas jarak', belanja: 150000, km: 16, harap: null },
  { nama: 'tepat 15 km masih dilayani', belanja: 40000, km: 15, harap: 29000 },
  { nama: 'tepat 3 km belum kena tambahan', belanja: 40000, km: 3, harap: 5000 },
];

tampilkan(UJI);
`},
  usai:{inti:'Lima percobaan salah, lima-limanya berhenti di pintumu. Sekarang agennya boleh bekerja semalaman dan aku tetap tidur.',nyata:'Ambil satu fungsi lamamu. Tulis ujinya, hapus isi fungsinya, lalu minta asisten AI menulis ulang sampai semua uji lolos.',tanya:['Bagaimana kamu bekerja dengan AI saat menulis kode?','Saya tulis aturan dan uji di batasnya lebih dulu, biarkan AI mengisi, lalu saya baca hasilnya dan tambah uji untuk setiap kejanggalan yang saya temukan.']}, skill:['Pengujian','Bekerja dengan agen AI'], porto:{t:'Uji penjaga untuk agen AI',d:'Enam uji di batas aturan yang menangkap lima implementasi salah dan meloloskan yang benar.'} },

{ id:'b8', kerja:1, judul:'Tombol merah atau biru?', alat:'py', xp:260, uang:0, menit:15, dari:'lead',
  cerita:'Kamu yang memutuskan kali ini. Desainer yakin tombol merah lebih baik. Kita sudah uji: 2.000 orang lihat biru, 2.000 lihat merah. Merah dapat 118 pembeli, biru 100. Bos mau ganti hari ini. Menurutmu?',
  ajar:[
    {j:'Uji A/B: membandingkan dengan adil',t:'Pengunjung dibagi acak ke dua versi. <b>Konversi</b> = pembeli dibagi pengunjung. Tapi selisih kecil bisa muncul hanya karena kebetulan, seperti melempar koin 10 kali dan mendapat 6 gambar.'},
    {j:'Skor z: seberapa jauh dari kebetulan',t:'Skor z membandingkan selisih dengan besarnya kebetulan yang wajar. Patokan umum: <b>|z| minimal 1,96</b> berarti peluang kebetulan di bawah 5 persen.',kode:'pa = beli_a / n_a\npb = beli_b / n_b\np  = (beli_a + beli_b) / (n_a + n_b)      gabungan\ngalat = akar( p × (1 - p) × (1/n_a + 1/n_b) )\nz = (pb - pa) / galat'},
    {j:'Tiga jawaban yang sah',t:'Hasil uji bukan hanya menang atau kalah. Ada jawaban ketiga: <b>belum cukup bukti</b>. Mengatakannya kepada bos itu bagian dari pekerjaan.',tanya:{q:'z = 1,2. Apa artinya?',o:['Versi B pasti lebih baik','Selisihnya masih bisa karena kebetulan','Versi B lebih buruk'],b:1,k:'Benar. Di bawah 1,96 kita belum bisa membedakannya dari kebetulan.'}} ],
  tugas:'Lengkapi <code>skor_z(beli_a, n_a, beli_b, n_b)</code> dan <code>keputusan(...)</code> yang mengembalikan <code>"pakai B"</code>, <code>"tetap A"</code>, atau <code>"belum cukup bukti"</code>.',
  langkah:['Hitung pa, pb, dan p gabungan.','Hitung galat dengan <code>math.sqrt</code>. Kalau galat 0, kembalikan 0.0.','Kembalikan <code>(pb - pa) / galat</code>.','Di keputusan: z &gt;= 1.96 pakai B, z &lt;= -1.96 tetap A, selain itu belum cukup bukti.'],
  awal:'import math\n\n\ndef skor_z(beli_a, n_a, beli_b, n_b):\n    return 0.0\n\n\ndef keputusan(beli_a, n_a, beli_b, n_b):\n    return "pakai B" if beli_b > beli_a else "tetap A"\n\n\nprint(keputusan(100, 2000, 118, 2000))\nprint(round(skor_z(100, 2000, 118, 2000), 2))\n',
  cek:[['Skor z kasus tombol = 1,25',p=>p.kira('skor_z',[100,2000,118,2000],1.2537,.001)],['Skor z negatif kalau B lebih buruk',p=>p.panggil('skor_z',120,1000,80,1000)<-2.9],['Tanpa pembeli tidak membuat program rusak',p=>p.kira('skor_z',[0,100,0,100],0)],['Kasus tombol: belum cukup bukti',p=>p.sama('keputusan',[100,2000,118,2000],'belum cukup bukti')],['Selisih yang jelas: pakai B',p=>p.sama('keputusan',[100,2000,160,2000],'pakai B')],['B lebih buruk: tetap A',p=>p.sama('keputusan',[120,1000,80,1000],'tetap A')]],
  bantu:['Salin rumus di kartu kedua baris demi baris. akar ditulis math.sqrt(...).','keputusan memanggil skor_z dengan empat angka yang sama.','def skor_z(beli_a, n_a, beli_b, n_b):\n    pa, pb = beli_a / n_a, beli_b / n_b\n    p = (beli_a + beli_b) / (n_a + n_b)\n    galat = math.sqrt(p * (1 - p) * (1 / n_a + 1 / n_b))\n    if galat == 0:\n        return 0.0\n    return (pb - pa) / galat\n\ndef keputusan(beli_a, n_a, beli_b, n_b):\n    z = skor_z(beli_a, n_a, beli_b, n_b)\n    if z >= 1.96:\n        return "pakai B"\n    if z <= -1.96:\n        return "tetap A"\n    return "belum cukup bukti"'],
  solusi:null,
  usai:{inti:'Kamu menahan keputusan yang terburu-buru dengan bukti. Jawaban untuk bos: lanjutkan uji sampai datanya cukup.',nyata:'Pelajari cara menghitung jumlah sampel sebelum uji dimulai, dan kenapa mengintip hasil setiap hari itu berbahaya.',tanya:['Bagaimana menjelaskan hasil uji yang tidak signifikan ke atasan?','Tunjukkan selisihnya, katakan bahwa selisih sebesar itu masih wajar karena kebetulan, lalu beri pilihan: tambah waktu uji atau coba perubahan yang lebih besar.']}, skill:['Eksperimen produk','Statistik'], porto:{t:'Keputusan uji A/B tombol beli',d:'Uji dua proporsi dari nol dengan tiga kemungkinan keputusan.'} }
]);
isiSolusi('prod');
}
