/* Jalur Forward Deployed Engineer. Satu basis data toko dipakai di semua misi SQL, dibuat dari rumus supaya isinya selalu sama. */
const DATA_TOKO=(()=>{ let s=''; return ()=>{ if (s) return s;
  const P=[[1,'Keripik Singkong Balado','keripik',15000],[2,'Keripik Tempe','keripik',12000],[3,'Keripik Pisang Cokelat','keripik',18000],[4,'Sambal Bawang','sambal',25000],[5,'Sambal Cumi','sambal',35000],[6,'Kopi Tubruk Sachet','minuman',10000],[7,'Wedang Jahe','minuman',14000],[8,'Paket Hampers','paket',95000]];
  const N=['Ayu','Bagas','Citra','Dimas','Eka','Fajar','Gita','Hendra','Intan','Joni','Kirana','Lukman','Maya','Nanda','Oki','Putri','Raka','Sinta','Tegar','Umi'], K=['Bandung','Surabaya','Jakarta','Yogyakarta','Malang']; let z=11; const r=n=>(z=(z*48271)%2147483647)%n;
  s='CREATE TABLE produk(id INTEGER PRIMARY KEY, nama TEXT, kategori TEXT, harga INTEGER);CREATE TABLE pelanggan(id INTEGER PRIMARY KEY, nama TEXT, kota TEXT, tgl_daftar TEXT);CREATE TABLE pesanan(id INTEGER PRIMARY KEY, pelanggan_id INTEGER, tanggal TEXT, status TEXT);CREATE TABLE rincian(pesanan_id INTEGER, produk_id INTEGER, jumlah INTEGER);';
  s+='INSERT INTO produk VALUES '+P.map(p=>`(${p[0]},'${p[1]}','${p[2]}',${p[3]})`).join()+';'; s+='INSERT INTO pelanggan VALUES '+N.map((n,i)=>`(${i+1},'${n}','${K[(i*3+i%4)%5]}','2026-0${1+i%6}-${String(3+i%25).padStart(2,'0')}')`).join()+';';
  const O=[], R=[]; for (let i=1;i<=120;i++) { const pl=1+r(17), b=1+Math.floor((i-1)/20), d=1+r(28), st=r(10); O.push(`(${i},${pl},'2026-${String(b+6).padStart(2,'0')}-${String(d).padStart(2,'0')}','${st<7?'selesai':st<9?'dikirim':'batal'}')`); const m=1+r(3), used=new Set(); for (let j=0;j<m;j++) { const p=1+r(8); if (used.has(p)) continue; used.add(p); R.push(`(${i},${p},${1+r(p===8?2:5)})`); } } return s+='INSERT INTO pesanan VALUES '+O.join()+';INSERT INTO rincian VALUES '+R.join()+';'; }; })();
const TABEL=[['produk',['id','nama','kategori','harga']],['pelanggan',['id','nama','kota','tgl_daftar']],['pesanan',['id','pelanggan_id','tanggal','status']],['rincian',['pesanan_id','produk_id','jumlah']]];
{
const CSV='tanggal,nama,kota,total\n2026-11-02,Ayu,bandung,Rp 45.000\n2026-11-02,Bagas,Surabaya ,Rp 120.000\n2026-11-02,Ayu,bandung,Rp 45.000\n2026-11-03,Citra,JAKARTA,Rp 30.000\n2026-11-04,Dimas,,Rp 75.000\n2026-11-05,Eka,Malang,gratis\n2026-11-05,Fajar,malang,Rp 1.250.000\n2026-11-06,Gita, Bandung,Rp 60.000\n';
/* pembukuan tiruan untuk misi f2: kadang mencatat dulu baru putus, kadang putus sebelum mencatat */
let PB={urut:[],n:0}; const pbModul=P=>{ PB={urut:[],kunci:{},coba:{},n:0}; return {pembukuan:{kirim:P.B('kirim',([data],kw)=>{ const d=P.toJs(data), k=kw.kunci==null?null:String(kw.kunci); PB.n++; if (!d||typeof d!=='object'||typeof d.petani!=='string'||typeof d.kg!=='number'||!Number.isInteger(d.jumlah)) throw P.err('ValueError','pembukuan menolak: petani harus teks, kg harus angka, jumlah harus bilangan bulat'); const c=PB.coba[d.petani]=(PB.coba[d.petani]||0)+1; if (d.petani==='Sinyal Mati'||d.petani==='Tini'&&c===1) throw P.err('TimeoutError','tidak ada jawaban dalam 10 detik'); if (k!==null&&PB.kunci[k]) return 'sudah ada'; if (k!==null) PB.kunci[k]=1; PB.urut.push(d); if (d.petani==='Sumi'&&c===1) throw P.err('TimeoutError','tidak ada jawaban dalam 10 detik'); return 'tercatat'; })}}; };
/* aplikasi setoran tiruan untuk misi f3: baru hidup kalau lingkungannya lengkap */
const kont=s=>s.dk.ct.find(c=>c.nm==='setoran')||s.dk.ct.find(c=>/^simpul\/setoran/.test(c.in));
const setoranApp=s=>{ s.pkgs.add('docker.io'); s.dns['db.koperasi.lokal']='192.168.10.5'; s.dns['proxy.koperasi.lokal']='192.168.10.2'; s.dns['api.simpul.test']='203.0.113.80'; const im={tag:'1.4',size:'162MB',usr:'app',env:{},files:{},
  cek(c){ const e=c.env, a='setoran 1.4 memulai\n'; if (!e.KUNCI_API) return a+'GALAT  variabel KUNCI_API kosong'; if (!e.DB_HOST) return a+'GALAT  variabel DB_HOST kosong. Alamat basis data harus diisi.'; if (e.DB_HOST!=='db.koperasi.lokal') return a+`GALAT  basis data: nama "${e.DB_HOST}" tidak dikenal di jaringan ini`; if (!/^http:\/\/proxy\.koperasi\.lokal:3128\/?$/.test(e.HTTPS_PROXY||'')) return a+'basis data tersambung: db.koperasi.lokal\nGALAT  api.simpul.test tidak bisa dihubungi: waktu habis.\n       '+(e.HTTPS_PROXY?`Lewat HTTPS_PROXY=${e.HTTPS_PROXY}`:'Variabel HTTPS_PROXY tidak diatur, jadi mencoba langsung ke internet.'); return ''; },
  log:c=>`setoran 1.4 memulai\nbasis data tersambung: db.koperasi.lokal\napi.simpul.test tersambung lewat proxy\nzona waktu: ${c.env.TZ||'UTC'}${c.env.TZ==='Asia/Jakarta'?'':'\nPERINGATAN  variabel TZ bukan zona waktu setempat. Setoran sebelum jam 07.00 WIB tercatat di tanggal kemarin.'}\nmendengarkan di port 8080`,
  http(p,s,c){ if (!c) return null; if (p==='/sehat') { s.terakhirSehat=c.id; return {s:200,h:{'content-type':'application/json'},b:JSON.stringify({status:'hidup',basis_data:'tersambung',internet:'tersambung',zona:c.env.TZ||'UTC'})}; } return p==='/'?{s:200,b:'<h1>Setoran koperasi</h1>'}:{s:404,b:'{"galat":"tidak ada"}'}; } }; s.dk.img['simpul/setoran:1.4']=im;
  const e={KUNCI_API:'contoh-kunci-koperasi'}, c={id:'9c41d07be2aa',nm:'setoran',in:'simpul/setoran:1.4',im,env:e,on:false,ex:1,t:s.now,vol:[],pp:[8080,8080]}; c.log=im.cek(c).split('\n'); s.dk.ct.push(c); };
/* pembaca pesan tiruan untuk misi f4: pandai membaca, tetapi sesekali mengarang */
const ISIPESAN=[[/42,5 kg a\.n\. Slamet/,{petani:'Slamet',jenis:'arabika',kg:42.5}],[/ini Sumi, robusta 30/,{petani:'Sumi',jenis:'robusta',kg:30}],[/besok saya setor/,{petani:null,jenis:null,kg:null}],[/Karto arabika dua karung/,{petani:'Karto',jenis:'arabika',kg:100}],[/7000 kg a\.n\. Wagiman/,{petani:'Wagiman',jenis:'robusta',kg:7000}],[/arabika 18 kg/,{petani:null,jenis:'arabika',kg:18}]];
const bacaPesan=p=>{ if (/Tini arabika 25/.test(p)) return 'Tentu! Berikut datanya: Tini, arabika, 25 kg.'; if (!/json/i.test(p)||!/petani/i.test(p)||!/jenis/i.test(p)||!/kg/i.test(p.replace(/<pesan>[\s\S]*/,''))) return 'Pesan ini sepertinya tentang setoran kopi. Ada lagi yang bisa dibantu?'; const x=ISIPESAN.find(([r])=>r.test(p)); return JSON.stringify(x?x[1]:{petani:null,jenis:null,kg:null}); };
tambah('fde',[
{ id:'f1', judul:'Seharian di gudang klien', alat:'rapat', xp:140, uang:150000, menit:9, dari:'wiryo',
  cerita:'Selamat pagi. Saya Wiryo, ketua koperasi kopi. Kata Mbak Rani kamu bisa membantu. Kami mau AI yang canggih, yang bisa meramal harga kopi dunia. Koperasi sebelah katanya sudah punya.',
  ajar:[
    {j:'Apa kerja Forward Deployed Engineer?',t:'<b>Forward Deployed Engineer</b> (FDE) adalah engineer yang bekerja langsung <b>di tempat klien</b>. Perusahaannya membuat perangkat lunak atau AI, dan FDE membuatnya benar-benar berjalan di dunia klien yang berantakan: datanya, jaringannya, kebiasaannya.<br><br>Ia menulis kode sungguhan seperti engineer lain. Bedanya, ia juga duduk di gudang, bertanya, dan ikut menanggung hasilnya.'},
    {j:'Lihat dulu pekerjaannya, jangan cuma dengar',t:'Orang sering melewatkan hal yang sudah biasa bagi mereka. Karena itu pertanyaan terkuat seorang FDE adalah: <b>"Boleh saya lihat langsung?"</b><br><br>Empat hal yang harus kamu bawa pulang: alur kerja nyata, letak datanya, batasan di tempat mereka, dan siapa yang memutuskan.',tanya:{q:'Klien meminta "AI yang canggih". Apa langkah pertamamu?',o:['Memilih model yang paling pintar','Meminta melihat satu pekerjaan sungguhan dari awal sampai akhir','Mengirim penawaran harga'],b:1,k:'Tepat. Sering kali masalah terbesarnya sama sekali tidak pernah disebut.'}},
    {j:'Cara rapat di game ini',t:'Pilih pertanyaan. Pertanyaan bagus menghasilkan <b>fakta</b> yang masuk ke catatanmu, pertanyaan lemah menghabiskan waktu. Setelah semua fakta terkumpul, tulis tiga catatan: masalah, dua minggu pertama, dan yang sengaja <b>belum</b> dikerjakan.'} ],
  tugas:'Kumpulkan <b>lima fakta</b> dari Pak Wiryo, lalu tulis catatannya. Kamu punya <b>6 pertanyaan</b>.',
  langkah:['Minta melihat satu setoran kopi dari datang sampai dibayar.','Tanyakan akibatnya kalau ada yang salah atau terlambat, dan minta angkanya.','Tanyakan letak datanya dan siapa yang memegangnya.','Tanyakan batasannya: internet, listrik, aturan.','Tanyakan siapa yang memutuskan dan siapa yang akan memakai setiap hari.'],
  rapat:{lawan:'wiryo',tempat:'Gudang koperasi, jam 7 pagi',jatah:6,buka:'Silakan duduk di karung saja, kursinya dipakai menimbang. Jadi, ramalan harga itu bisa jadi kapan?',tutup:'Saya kira kamu datang untuk menjual. Ternyata mencatat. Bagus. Saya bikinkan kopi dulu.',
    topik:[['alur','Alur satu setoran kopi'],['akibat','Akibat dan angkanya'],['data','Letak datanya'],['batas','Batasan di lapangan'],['orang','Siapa memutuskan dan siapa memakai']],
    tanya:[
      {t:'Harga kopi mau diramal untuk berapa bulan ke depan?',j:'Setahun! Lima tahun kalau bisa. Yang penting akurat.',k:'Kamu langsung menerima solusinya. Kamu belum tahu apakah ramalan harga adalah masalah terbesar mereka.'},
      {t:'Boleh saya ikut melihat satu setoran, dari kopi datang sampai petani dibayar?',j:'Mari. Lihat, Pak Slamet datang, ditimbang, ditulis di buku. Sore disalin ke Excel oleh Sumi. Malamnya saya terima foto bukunya di WA untuk dicocokkan. Setelah cocok, baru dibayar.',f:'alur',c:'Satu setoran dicatat tiga kali: di buku timbang, di Excel, dan lewat foto WA, lalu dicocokkan dengan tangan.'},
      {t:'Apa yang terjadi kalau tiga catatan itu tidak cocok?',setelah:1,j:'Nah, itu. Harus dicari satu-satu. Bulan lalu pembayaran terlambat sembilan hari, dan 14 petani pindah menjual ke tengkulak.',f:'akibat',c:'Karena catatan tidak cocok, pembayaran terlambat rata-rata 9 hari dan 14 petani pindah ke tengkulak bulan lalu.'},
      {t:'Produk kami punya 40 fitur. Mau saya jelaskan semuanya?',j:'Hmm. Boleh, tapi jam delapan truknya datang.',k:'Klien membayar supaya masalahnya selesai. Penjelasan fitur tidak memberimu fakta apa pun.'},
      {t:'Datanya sekarang disimpan di mana, dan siapa yang memegangnya?',j:'Excel di laptop Sumi. Kalau Sumi libur, ya tunggu Sumi. Daftar petani di buku ini, 140 orang.',f:'data',c:'Data ada di Excel di laptop Sumi dan buku tulis. Ada 140 petani, tanpa cadangan.'},
      {t:'Bagaimana internet dan listrik di gudang ini? Ada aturan yang harus saya tahu?',j:'Internet hilang kalau hujan. Listrik mati dua kali seminggu. Oh, dan data petani tidak boleh keluar tanpa izin rapat anggota.',f:'batas',c:'Internet dan listrik sering mati, dan data petani hanya boleh dipakai dengan izin rapat anggota.'},
      {t:'Siapa yang memutuskan jadi atau tidak, dan siapa yang memakainya setiap hari?',j:'Yang memutuskan rapat pengurus, saya ketuanya. Yang memakai ya Sumi dan dua penimbang. Mereka belum saya beri tahu, sih.',f:'orang',c:'Keputusan ada di rapat pengurus. Pemakai hariannya Sumi dan dua penimbang, yang belum diajak bicara.'},
      {t:'Kalau pakai AI, pasti lebih cepat. Setuju, Pak?',j:'Setuju saja saya, wong tidak tahu.',k:'Pertanyaan yang mengarahkan hanya menghasilkan anggukan.'}],
    simpul:[
      {n:'Masalahnya',q:'Apa masalah terbesar koperasi ini?',o:['Setoran dicatat tiga kali dan sering tidak cocok, sehingga petani dibayar terlambat 9 hari dan mulai pergi.','Koperasi belum punya AI peramal harga kopi.','Sumi terlalu lambat menyalin data.'],b:0,k:['','Itu permintaan pertamanya. Tetapi 14 petani pergi karena telat dibayar, bukan karena ramalan.','Sumi menyalin hal yang seharusnya tidak perlu disalin. Perbaiki alurnya.']},
      {n:'Dua minggu pertama',q:'Apa yang kamu janjikan untuk dua minggu pertama?',o:['Seluruh sistem koperasi berbasis AI.','Laporan 60 halaman tentang transformasi digital.','Setoran dicatat sekali di gudang, tetap jalan saat internet mati, dan daftar bayar keluar di hari yang sama.'],b:2,k:['Terlalu besar untuk dibuktikan. Pilih satu alur yang bisa dirasakan petani.','Laporan tidak membuat petani dibayar lebih cepat.','']},
      {n:'Yang belum dikerjakan',q:'Bagaimana dengan ramalan harga?',o:['Diam saja, nanti juga lupa.','Dicatat jelas sebagai tahap berikutnya, setelah data setoran rapi, karena ramalan butuh data yang benar.','Tetap dikerjakan bersamaan supaya Pak Wiryo senang.'],b:1,k:['Harapan yang tidak dijawab akan kembali sebagai kekecewaan saat serah terima.','','Dua pekerjaan setengah jadi lebih buruk daripada satu yang selesai.']}] },
  bantu:['Pilih pertanyaan yang membuat Pak Wiryo menunjukkan atau menyebut angka. Hindari yang bisa dijawab "setuju".','Mulai dengan melihat satu setoran. Pertanyaan tentang akibatnya baru muncul setelah itu.','Tanyakan berurutan:\n1. Boleh ikut melihat satu setoran\n2. Apa yang terjadi kalau tidak cocok\n3. Datanya di mana, siapa yang memegang\n4. Internet, listrik, dan aturan\n5. Siapa memutuskan, siapa memakai\n\nCatatan: dicatat tiga kali dan telat 9 hari,\ncatat sekali dengan daftar bayar hari itu juga,\nramalan harga menjadi tahap berikutnya.'],
  usai:{inti:'Empat belas petani itu tetangga saya semua. Kalau mereka dibayar tepat waktu, mereka pulang. Kerjakan yang itu dulu.',nyata:'Minta izin duduk dua jam di tempat usaha seseorang. Gambar alur kerjanya di satu kertas, lingkari satu titik yang paling sering macet.',tanya:['Klien meminta solusi AI, tetapi masalahnya bukan itu. Apa yang kamu lakukan?','Saya tunjukkan alur nyata dan angkanya, sepakati satu masalah yang paling mahal, kerjakan itu dalam dua minggu, dan tulis permintaan awalnya sebagai tahap berikutnya supaya tidak terasa diabaikan.']}, skill:['Riset di tempat klien','Menentukan lingkup'], porto:{t:'Catatan lapangan koperasi kopi',d:'Alur setoran, angka kerugian, batasan jaringan, dan lingkup dua minggu pertama.'} },

{ id:'b1', judul:'Bertanya ke basis data', alat:'sql', xp:140, uang:150000, menit:8, dari:'yati',
  cerita:'Warung saya sekarang jualan keripik online! Datanya numpuk di komputer, tapi saya cuma mau tahu: produk apa yang harganya di atas 14 ribu? Mau saya taruh di spanduk, dari yang paling mahal.',
  ajar:[
    {j:'Klien menyerahkan basis data, bukan jawaban',t:'Di tempat klien, kamu jarang mendapat berkas yang rapi. Yang kamu dapat adalah akses ke <b>basis data</b> yang sudah dipakai bertahun-tahun. FDE membacanya sendiri dengan <b>SQL</b>, bahasa untuk bertanya ke basis data.<br><br>Klien keduamu dekat saja: warung depan kos.'},
    {j:'Tabel, baris, dan kolom',t:'Basis data menyimpan data dalam <b>tabel</b>, mirip lembar Excel. Setiap baris satu benda, setiap kolom satu keterangan. Tabel <code>produk</code> punya kolom <code>id</code>, <code>nama</code>, <code>kategori</code>, dan <code>harga</code>.'},
    {j:'SELECT, FROM, WHERE, ORDER BY',t:'Bacanya seperti kalimat: <b>ambil</b> kolom ini, <b>dari</b> tabel itu, <b>yang</b> memenuhi syarat, <b>urutkan</b> menurut ini. <code>DESC</code> artinya dari besar ke kecil.',kode:"SELECT nama, kota\nFROM pelanggan\nWHERE kota = 'Bandung'\nORDER BY nama;",coba:'sql',tanya:{q:'Bagian mana yang menyaring baris?',o:['SELECT','WHERE','ORDER BY'],b:1,k:'Benar. SELECT memilih kolom, WHERE menyaring baris.'}} ],
  tugas:'Tampilkan <code>nama</code> dan <code>harga</code> produk yang harganya <b>di atas 14.000</b>, urut dari yang termahal.',
  langkah:['Tulis <code>SELECT nama, harga</code>.','Lanjutkan <code>FROM produk</code>.','Saring dengan <code>WHERE harga &gt; 14000</code>. Angka ditulis tanpa titik dan tanpa petik.','Urutkan dengan <code>ORDER BY harga DESC</code>.'],
  awal:'-- tulis kuerimu di bawah ini\nSELECT *\nFROM produk;', urut:'Urut dari yang termahal',
  bantu:['Ganti bintang (*) dengan nama dua kolom yang diminta, dipisah koma.','WHERE ditulis setelah FROM dan sebelum ORDER BY.','SELECT nama, harga\nFROM produk\nWHERE harga > 14000\nORDER BY harga DESC;'],
  solusi:`SELECT nama, harga
FROM produk
WHERE harga > 14000
ORDER BY harga DESC;
`,
  usai:{inti:'Empat kata kunci ini menjawab sebagian besar pertanyaan harian di kantor.',nyata:'Pasang DB Browser for SQLite, buka data milikmu, dan ajukan lima pertanyaan.',tanya:['Apa beda WHERE dan ORDER BY?','WHERE menentukan baris mana yang ikut. ORDER BY hanya mengatur urutan tampilnya.']}, skill:['SQL'] },

{ id:'b2', judul:'Omzet per bulan', alat:'sql', xp:160, uang:200000, menit:10, dari:'yati',
  cerita:'Rasanya makin ramai, tapi kok uangnya segitu-segitu aja. Tolong hitungkan omzet tiap bulan. Pesanan yang batal jangan ikut ya, itu bikin sakit hati.',
  ajar:[
    {j:'GROUP BY: mengelompokkan baris',t:'Angka pertama yang diminta hampir semua klien adalah omzet per bulan. <code>GROUP BY</code> mengumpulkan baris yang nilainya sama, lalu fungsi seperti <code>COUNT</code>, <code>SUM</code>, dan <code>AVG</code> menghitung isi tiap kelompok.',kode:'SELECT kategori, COUNT(*) AS banyak\nFROM produk\nGROUP BY kategori;',coba:'sql'},
    {j:'JOIN: menyambung dua tabel',t:'Harga ada di tabel <code>produk</code>, jumlah ada di <code>rincian</code>. <code>JOIN</code> menyambung baris yang nomornya cocok. Huruf seperti <code>r</code> dan <code>pr</code> hanyalah nama singkat.',kode:'SELECT pr.nama, r.jumlah, pr.harga * r.jumlah AS total\nFROM rincian r\nJOIN produk pr ON pr.id = r.produk_id\nLIMIT 5;',coba:'sql'},
    {j:'Mengambil bulan dari tanggal',t:'Tanggal disimpan sebagai teks <code>2026-08-17</code>. Tujuh huruf pertamanya adalah tahun dan bulan.',kode:"SELECT id, substr(tanggal, 1, 7) AS bulan\nFROM pesanan\nLIMIT 3;",coba:'sql',tanya:{q:'Kamu ingin total belanja tiap kota. Kolom apa yang masuk GROUP BY?',o:['total','kota','nama pelanggan'],b:1,k:'Tepat. Kata "tiap" biasanya menunjuk kolom untuk GROUP BY.'}} ],
  tugas:'Tampilkan <code>bulan</code> (bentuk 2026-07) dan <code>omzet</code> (jumlah × harga) untuk pesanan yang statusnya <b>bukan batal</b>, urut dari bulan terlama.',
  langkah:['Mulai dari <code>FROM pesanan p</code>.','Sambung <code>JOIN rincian r ON r.pesanan_id = p.id</code>, lalu <code>JOIN produk pr ON pr.id = r.produk_id</code>.','Saring <code>WHERE p.status &lt;&gt; \'batal\'</code>. Tanda <code>&lt;&gt;</code> artinya tidak sama dengan.','Pilih <code>substr(p.tanggal, 1, 7) AS bulan</code> dan <code>SUM(r.jumlah * pr.harga) AS omzet</code>.','Tutup dengan <code>GROUP BY bulan ORDER BY bulan</code>.'],
  awal:"SELECT substr(p.tanggal, 1, 7) AS bulan\nFROM pesanan p\n-- sambung ke rincian dan produk di sini\nWHERE p.status <> 'batal'\nGROUP BY bulan;", urut:'Urut dari bulan terlama',
  bantu:['Tambahkan dua JOIN dulu tanpa SUM, jalankan, dan lihat apakah barisnya masuk akal.','Omzet = jumlah barang kali harga, dijumlahkan: SUM(r.jumlah * pr.harga).',"SELECT substr(p.tanggal, 1, 7) AS bulan,\n       SUM(r.jumlah * pr.harga) AS omzet\nFROM pesanan p\nJOIN rincian r ON r.pesanan_id = p.id\nJOIN produk pr ON pr.id = r.produk_id\nWHERE p.status <> 'batal'\nGROUP BY bulan\nORDER BY bulan;"],
  solusi:`SELECT substr(p.tanggal, 1, 7) AS bulan,
       SUM(r.jumlah * pr.harga) AS omzet
FROM pesanan p
JOIN rincian r ON r.pesanan_id = p.id
JOIN produk pr ON pr.id = r.produk_id
WHERE p.status <> 'batal'
GROUP BY bulan
ORDER BY bulan;
`,
  usai:{inti:'Omzet per periode adalah laporan pertama yang diminta hampir setiap perusahaan.',nyata:'Cari data penjualan gratis di Kaggle atau data.go.id, lalu buat laporan yang sama.',tanya:['Apa beda WHERE dan HAVING?','WHERE menyaring baris sebelum dikelompokkan. HAVING menyaring kelompok setelah dihitung.']}, skill:['SQL'], porto:{t:'Laporan omzet bulanan',d:'JOIN tiga tabel dan agregasi, dengan pesanan batal dikeluarkan.'} },

{ id:'b4', judul:'Data kotor dari Excel', alat:'py', xp:180, uang:250000, menit:14, dari:'yati',
  cerita:'Keponakan saya yang mencatat bulan ini. Ada yang dobel, tulisannya campur-campur, ada yang ditulis "gratis" segala. Bisa dibersihkan?',
  ajar:[
    {j:'Data klien selalu berantakan',t:'Sebagian besar waktu FDE di minggu pertama habis untuk ini: baris dobel, huruf besar kecil campur, spasi nyasar, angka ditulis sebagai teks. Kalau tidak dibersihkan, semua hitungan sesudahnya salah.'},
    {j:'Membaca CSV',t:'CSV adalah tabel dalam bentuk teks, dipisah koma. <code>csv.DictReader</code> mengubah setiap baris menjadi dictionary.',kode:'import csv\nteks = "nama,umur\\nAyu,20\\nBagas,25"\nfor b in csv.DictReader(teks.splitlines()):\n    print(b["nama"], int(b["umur"]) + 1)',coba:1},
    {j:'Membersihkan teks dan angka',t:'<code>.strip()</code> membuang spasi di pinggir, <code>.title()</code> membuat huruf depan besar, <code>.replace("a", "b")</code> mengganti. <code>.isdigit()</code> memeriksa apakah isinya angka semua.',kode:'harga = "Rp 45.000"\nangka = harga.replace("Rp", "").replace(".", "").strip()\nprint(angka, angka.isdigit(), int(angka) * 2)\nprint("  jAKARTA ".strip().title())',coba:1},
    {j:'Membuang yang dobel',t:'<b>Set</b> menyimpan nilai unik. Simpan yang sudah pernah dilihat, dan lewati kalau muncul lagi.',kode:'lihat = set()\nfor x in ["a", "b", "a"]:\n    if x in lihat:\n        continue\n    lihat.add(x)\n    print(x)',coba:1,tanya:{q:'Kota pada satu baris kosong. Apa yang paling jujur?',o:['Isi dengan kota terbanyak supaya rapi','Tulis "Tidak diketahui"','Hapus diam-diam'],b:1,k:'Benar. Menebak membuat laporan terlihat rapi tetapi menyesatkan.'}} ],
  tugas:'Lengkapi <code>bersihkan(teks)</code>. Kembalikan list dictionary dengan <code>nama</code>, <code>kota</code>, dan <code>total</code> (angka). Buang baris yang <b>sama persis</b> dan baris yang totalnya <b>bukan angka</b>. Kota kosong menjadi <code>"Tidak diketahui"</code>.',
  langkah:['Baca baris dengan <code>csv.DictReader(teks.splitlines())</code>.','Buat kunci dari semua isi baris: <code>kunci = tuple(b.values())</code>. Lewati kalau sudah ada di set.','Bersihkan total: buang "Rp", titik, dan spasi. Kalau bukan angka, lewati.','Bersihkan kota: <code>.strip().title()</code>. Kalau hasilnya kosong, tulis "Tidak diketahui".','Tambahkan ke daftar hasil.'],
  awal:'import csv\n\n\ndef bersihkan(teks):\n    hasil = []\n    for b in csv.DictReader(teks.splitlines()):\n        # buang yang dobel, rapikan total dan kota\n        hasil.append({"nama": b["nama"], "kota": b["kota"], "total": b["total"]})\n    return hasil\n\n\nwith open("november.csv") as f:\n    data = bersihkan(f.read())\n\nfor d in data:\n    print(d)\n', berkas:{'november.csv':CSV},
  cek:[['Baris dobel dan baris "gratis" dibuang',p=>{ const n=p.panggil('bersihkan',CSV).length; return n===6||`Hasilmu ${n} baris, seharusnya 6.`; }],['Total berupa angka',p=>p.panggil('bersihkan',CSV).every(d=>typeof d.total==='number')],['Rp 1.250.000 terbaca benar',p=>p.panggil('bersihkan',CSV).some(d=>d.nama==='Fajar'&&d.total===1250000)],['Nama kota seragam',p=>{ const k=p.panggil('bersihkan',CSV).map(d=>d.kota); return k.filter(x=>x==='Bandung').length===2&&k.includes('Malang')&&k.includes('Jakarta')&&k.includes('Surabaya')||'Kotamu: '+k.join(', '); }],['Kota kosong ditandai jujur',p=>p.panggil('bersihkan',CSV).some(d=>d.nama==='Dimas'&&d.kota==='Tidak diketahui')],['Bekerja untuk data lain',p=>p.sama('bersihkan',['tanggal,nama,kota,total\nx,Umi, MALANG ,Rp 5.000\nx,Umi, MALANG ,Rp 5.000\n'],[{nama:'Umi',kota:'Malang',total:5000}])]],
  bantu:['Kerjakan satu masalah dulu: totalnya. Cetak hasilnya, baru lanjut ke kota, lalu yang dobel.','Kota kosong: kota = b["kota"].strip().title() or "Tidak diketahui". Kata or memakai nilai kanan kalau yang kiri kosong.','def bersihkan(teks):\n    hasil = []\n    lihat = set()\n    for b in csv.DictReader(teks.splitlines()):\n        kunci = tuple(b.values())\n        if kunci in lihat:\n            continue\n        lihat.add(kunci)\n        total = b["total"].replace("Rp", "").replace(".", "").strip()\n        if not total.isdigit():\n            continue\n        kota = b["kota"].strip().title() or "Tidak diketahui"\n        hasil.append({"nama": b["nama"].strip(), "kota": kota, "total": int(total)})\n    return hasil'],
  solusi:null,
  usai:{inti:'Laporanmu hanya sebaik data di bawahnya. Catat setiap keputusan pembersihan supaya orang lain bisa memeriksa.',nyata:'Di pekerjaan nyata ini biasanya memakai pustaka pandas: drop_duplicates, str.strip, dan to_numeric.',tanya:['Bagaimana menangani data yang kosong?','Cari tahu dulu kenapa kosong. Lalu pilih: tandai, isi dengan aturan yang jelas, atau buang, dan selalu catat jumlahnya.']}, skill:['Python','Pembersihan data'], porto:{t:'Pembersih data penjualan',d:'Menghapus duplikat, menyeragamkan kota, dan mengubah teks rupiah menjadi angka.'} },

{ id:'f2', judul:'Menyambung dua sistem', alat:'py', xp:220, uang:350000, menit:16, dari:'wiryo',
  cerita:'Catatan timbangan sudah digital, terima kasih. Tapi pembukuan kami aplikasi lain, dari bank. Kemarin Sumi coba kirim, sinyalnya putus, dia kirim lagi. Bu Sumi yang petani jadi dibayar dua kali. Saya yang nombok.',
  ajar:[
    {j:'Dua sistem, dua bahasa',t:'Timbangan menulis <code>"12,5"</code>, pembukuan meminta angka <code>12.5</code>. Yang satu menyebut <code>nama</code>, yang lain <code>petani</code>. Pekerjaan pertama dalam integrasi adalah <b>pemetaan</b>: kolom mana menjadi kolom mana, dan bentuknya apa.',kode:'baris = {"nama": "  slamet ", "berat": "12,5", "harga": "52000"}\nkg = float(baris["berat"].replace(",", "."))\nprint(baris["nama"].strip().title(), kg, round(kg * int(baris["harga"])))',coba:1},
    {j:'Tidak ada jawaban bukan berarti gagal',t:'Kamu mengirim data lalu sinyal putus. Ada dua kemungkinan: datanya <b>tidak sampai</b>, atau <b>sudah tercatat</b> tetapi jawabannya yang hilang. Dari sisimu keduanya terlihat sama: <code>TimeoutError</code>.<br><br>Mengirim ulang wajib. Mengirim ulang begitu saja bisa membayar dua kali.'},
    {j:'Kunci idempoten: aman dikirim berkali-kali',t:'Sertakan <b>kunci</b> yang tetap untuk satu kejadian, misalnya nomor nota. Penerima mengingat kunci itu. Kalau datang lagi, ia menjawab "sudah ada" dan tidak mencatat ulang. Sifat ini disebut <b>idempoten</b>.',kode:'pembukuan.kirim(data, kunci="N-101")   → tercatat\npembukuan.kirim(data, kunci="N-101")   → sudah ada, tidak dobel',tanya:{q:'Mana kunci yang baik untuk setoran kopi?',o:['Angka acak baru setiap kali mengirim','Nomor nota setoran itu','Jam saat tombol ditekan'],b:1,k:'Tepat. Kunci harus sama setiap kali kejadian yang sama dikirim ulang.'}},
    {j:'Satu baris rusak tidak boleh menghentikan yang lain',t:'Tangkap galatnya, catat nomornya, lanjutkan. Di akhir, serahkan daftar yang gagal ke manusia.',kode:'for x in ["10", "dua karung", "30"]:\n    try:\n        print(float(x))\n    except ValueError:\n        print("perlu diperiksa:", x)',coba:1} ],
  tugas:'Lengkapi <code>ubah(baris)</code> menjadi <code>{"petani", "kg", "jumlah"}</code> (jumlah = kg × harga, bilangan bulat), dan <code>sinkron(daftar)</code> yang mengirim semuanya dengan <b>kunci nomor nota</b>, mencoba paling banyak <b>3 kali</b> saat <code>TimeoutError</code>, dan mengembalikan daftar nomor nota yang gagal.',
  langkah:['Di <code>ubah</code>: rapikan nama, ganti koma menjadi titik, hitung jumlah dengan <code>round</code>.','Di <code>sinkron</code>: bungkus <code>ubah(b)</code> dengan <code>try</code>. Kalau <code>ValueError</code>, masukkan nomor notanya ke <code>gagal</code> lalu <code>continue</code>.','Buat perulangan <code>for coba in range(3)</code> yang mengirim dengan <code>kunci=b["no_nota"]</code>.','Kalau berhasil, tandai dan <code>break</code>. Kalau <code>TimeoutError</code>, biarkan mencoba lagi.','Setelah tiga kali tetap gagal, masukkan ke <code>gagal</code>.'],
  awal:`import pembukuan

SETORAN = [
    {"no_nota": "N-101", "nama": " slamet ", "berat": "42,5", "harga": "52000"},
    {"no_nota": "N-102", "nama": "SUMI", "berat": "30", "harga": "48000"},
    {"no_nota": "N-103", "nama": "karto", "berat": "18,2", "harga": "52000"},
    {"no_nota": "N-104", "nama": "tini", "berat": "25,5", "harga": "52000"},
    {"no_nota": "N-105", "nama": "wagiman", "berat": "dua karung", "harga": "48000"},
]


def ubah(baris):
    return {"petani": baris["nama"], "kg": baris["berat"], "jumlah": 0}


def sinkron(daftar):
    gagal = []
    for b in daftar:
        # kirim dengan kunci, coba lagi kalau putus, catat yang gagal
        pass
    return gagal


print("Gagal:", sinkron(SETORAN))
`, modul:pbModul, 
  cek:[['Data diubah ke bentuk pembukuan',p=>p.sama('ubah',[{no_nota:'x',nama:' slamet ',berat:'42,5',harga:'52000'}],{petani:'Slamet',kg:42.5,jumlah:2210000})],['Jumlahnya bilangan bulat',p=>{ const x=p.panggil('ubah',{no_nota:'x',nama:'a',berat:'18,2',harga:'52000'}).jumlah; return x===946400||`18,2 kg × 52.000 seharusnya 946400, hasilmu ${x}.`; }],['Empat setoran tercatat, tidak ada yang dobel',p=>{ p.segar(); const n=PB.urut.length; return n===4&&new Set(PB.urut.map(x=>x.petani)).size===4||(n?`Tercatat ${n} kali: ${PB.urut.map(x=>x.petani).join(', ')}.`:'Belum ada yang terkirim.'); }],['Baris yang rusak dilaporkan, bukan ditebak',p=>{ p.segar(); return p.sama('sinkron',[[{no_nota:'A-1',nama:'umi',berat:'dua karung',harga:'1000'},{no_nota:'A-2',nama:'raka',berat:'10',harga:'1000'}]],['A-1']); }],['Dijalankan ulang tetap aman',p=>{ p.segar(); const n=PB.urut.length, D=p.ambil('SETORAN'); p.panggil('sinkron',D); return n>0&&PB.urut.length===n||'Menjalankan dua kali mencatat dua kali. Pakai kunci=b["no_nota"].'; }],['Menyerah setelah 3 kali, lalu melapor',p=>{ p.segar(); const a=PB.n, h=p.panggil('sinkron',[{no_nota:'Z-9',nama:'sinyal mati',berat:'5',harga:'1000'}]), n=PB.n-a; return h.join()==='Z-9'&&n===3||`Dicoba ${n} kali, yang dilaporkan: ${h.join(', ')||'tidak ada'}.`; }]],
  bantu:['Selesaikan ubah dulu sampai dua pemeriksaan pertama lolos.','Bentuk pengirimannya: for coba in range(3): try kirim lalu break, except TimeoutError: pass. Pakai variabel terkirim untuk tahu hasil akhirnya.',`def ubah(baris):
    kg = float(baris["berat"].replace(",", "."))
    return {
        "petani": baris["nama"].strip().title(),
        "kg": kg,
        "jumlah": round(kg * int(baris["harga"])),
    }


def sinkron(daftar):
    gagal = []
    for b in daftar:
        try:
            data = ubah(b)
        except ValueError:
            gagal.append(b["no_nota"])
            continue
        terkirim = False
        for coba in range(3):
            try:
                pembukuan.kirim(data, kunci=b["no_nota"])
                terkirim = True
                break
            except TimeoutError:
                print("putus, coba lagi:", b["no_nota"])
        if not terkirim:
            gagal.append(b["no_nota"])
    return gagal


print("Gagal:", sinkron(SETORAN))`],
  solusi:null,
  usai:{inti:'Sinyalnya putus dua kali tadi, tapi tidak ada yang dibayar dobel. Dan "dua karung" itu memang harus saya tanyakan ke Wagiman.',nyata:'Cari kata "idempotency" di dokumentasi API pembayaran mana pun. Kamu akan menemukan kunci yang sama persis dengan yang kamu pakai di sini.',tanya:['Koneksi putus saat mengirim pembayaran. Apa yang kamu lakukan?','Kirim ulang dengan kunci idempoten yang sama, batasi jumlah percobaan, dan catat yang tetap gagal untuk diperiksa manusia. Putus koneksi tidak membuktikan pembayarannya gagal.']}, skill:['Integrasi','Python'], porto:{t:'Sinkronisasi timbangan ke pembukuan',d:'Pemetaan kolom, kunci idempoten, percobaan ulang terbatas, dan daftar yang perlu diperiksa manusia.'} },

{ id:'f3', judul:'Jalan di kita, mati di mereka', alat:'sh', xp:240, uang:400000, menit:16, dari:'wiryo',
  cerita:'Aplikasinya sudah dipasang di komputer server kami, seperti petunjukmu. Tapi tidak mau hidup. Orang IT kami cuma datang hari Selasa. Dia tinggalkan catatan. Tolong dilihat, ya.',
  ajar:[
    {j:'Kodenya sama, lingkungannya berbeda',t:'Di tempatmu jalan, di tempat klien mati. Hampir selalu sebabnya <b>lingkungan</b>: nama server basis data, jalan keluar ke internet, zona waktu, izin berkas. FDE tidak menebak. Ia membandingkan apa yang <b>dibutuhkan</b> aplikasi dengan apa yang <b>ada</b>.'},
    {j:'Setelan masuk lewat berkas .env',t:'Aplikasi di dalam kontainer membaca <b>variabel lingkungan</b>. Isinya ditulis di berkas <code>.env</code>, lalu diserahkan saat kontainer dijalankan. Mengubah <code>.env</code> tidak mengubah kontainer yang sudah ada. Kontainernya harus dibuat ulang.',kode:'docker ps -a                       kontainer apa saja, hidup atau mati?\ndocker logs setoran                apa katanya sebelum mati?\nnano .env                          ubah setelannya\ndocker rm -f setoran               buang kontainer lama\ndocker run -d --name setoran --env-file .env -p 8080:8080 simpul/setoran:1.4'},
    {j:'Jaringan kantor sering lewat satu pintu',t:'Banyak kantor melarang komputer servernya langsung ke internet. Semua lewat satu perantara bernama <b>proxy</b>. Aplikasi harus diberi tahu alamatnya, biasanya lewat variabel <code>HTTPS_PROXY</code>.',tanya:{q:'Kamu sudah memperbaiki .env, tetapi galatnya sama persis. Apa yang paling mungkin terlupa?',o:['Menyalakan ulang laptopmu','Membuat ulang kontainernya supaya membaca .env yang baru','Mengganti versi Ubuntu'],b:1,k:'Benar. Kontainer lama masih memegang setelan lama.'}},
    {j:'Perbaikan belum selesai kalau hanya kamu yang tahu',t:'Klien berikutnya akan mengalami hal yang sama. Tulis variabel yang dibutuhkan di <code>.env.contoh</code>, tanpa sandi sungguhan, supaya pemasangan berikutnya lancar.'} ],
  tugas:'Hidupkan aplikasi <code>setoran</code> di server koperasi. Halaman <code>localhost:8080/sehat</code> harus melaporkan basis data tersambung, internet tersambung, dan zona waktu <b>Asia/Jakarta</b>. Setelah itu lengkapi <code>.env.contoh</code> dengan variabel yang kurang.',
  langkah:['<code>cd setoran</code>, lalu <code>ls -a</code> dan <code>cat catatan-it.txt</code>.','Lihat keadaannya: <code>docker ps -a</code> dan <code>docker logs setoran</code>.','Tambahkan setelan yang kurang ke <code>.env</code> dengan <code>nano .env</code>, sesuai catatan orang IT.','Buat ulang kontainernya: <code>docker rm -f setoran</code>, lalu perintah <code>docker run</code> yang ada di <code>README.md</code>.','Ulangi: baca log, perbaiki satu hal, buat ulang. Ada <b>tiga</b> perbedaan.','Periksa <code>curl localhost:8080/sehat</code>. Baca juga zona waktunya.','Tambahkan ketiga nama variabel ke <code>.env.contoh</code>.'],
  sh:{user:'admin',host:'server-koperasi',files:{'~/setoran/README.md':'# Setoran 1.4\n\nMenjalankan:\n\n    docker run -d --name setoran --env-file .env -p 8080:8080 simpul/setoran:1.4\n\nMemeriksa:\n\n    curl localhost:8080/sehat\n','~/setoran/.env':'# setelan server koperasi\nKUNCI_API=contoh-kunci-koperasi\n','~/setoran/.env.contoh':'# salin menjadi .env lalu isi\nKUNCI_API=\n','~/setoran/catatan-it.txt':'Catatan dari bagian IT koperasi\n\n- Basis data ada di komputer lain. Namanya db.koperasi.lokal\n- Server ini TIDAK boleh langsung ke internet.\n  Semua lewat proxy: http://proxy.koperasi.lokal:3128\n- Jam server memakai UTC. Kami di WIB, Asia/Jakarta.\n- Saya datang lagi hari Selasa.\n'},siap(s){ setoranApp(s); }},
  cek:[['Log aplikasinya dibaca',s=>s.hist.some(h=>/docker\s+(container\s+)?logs\s/.test(h))],['Alamat basis data dikenali',s=>{ const c=kont(s); return !!c&&c.env.DB_HOST==='db.koperasi.lokal'; }],['Internet lewat proxy koperasi',s=>{ const c=kont(s); return !!c&&/^http:\/\/proxy\.koperasi\.lokal:3128\/?$/.test(c.env.HTTPS_PROXY||''); }],['Zona waktu Asia/Jakarta',s=>{ const c=kont(s); return !!c&&c.on&&c.env.TZ==='Asia/Jakarta'||(c?.on?'Setoran jam 6 pagi masih tercatat di tanggal kemarin. Cek zona di /sehat.':false); }],['Aplikasi hidup dan diperiksa',s=>{ const c=kont(s); return !!c?.on&&c.env.TZ==='Asia/Jakarta'&&s.terakhirSehat===c.id||(c?.on?'Jalankan curl localhost:8080/sehat sekali lagi setelah perbaikan terakhir.':false); }],['Contoh setelan dilengkapi untuk pemasangan berikutnya',s=>{ const t=s.read('~/setoran/.env.contoh')||''; const k=['DB_HOST','HTTPS_PROXY','TZ'].filter(x=>!new RegExp('^'+x+'=','m').test(t)); return !k.length&&!/contoh-kunci-koperasi/.test(t)||(k.length?`Di .env.contoh belum ada: ${k.join(', ')}.`:'Jangan menaruh kunci sungguhan di berkas contoh.'); }]],
  bantu:['Log selalu menyebut satu hal yang kurang. Perbaiki yang itu, buat ulang kontainernya, lalu baca log lagi.','Nama variabelnya disebut di log: DB_HOST, HTTPS_PROXY, dan TZ. Nilainya ada di catatan-it.txt.','cd setoran\ndocker logs setoran\nnano .env    → tambahkan:\n   DB_HOST=db.koperasi.lokal\n   HTTPS_PROXY=http://proxy.koperasi.lokal:3128\n   TZ=Asia/Jakarta\ndocker rm -f setoran\ndocker run -d --name setoran --env-file .env -p 8080:8080 simpul/setoran:1.4\ncurl localhost:8080/sehat\nnano .env.contoh    → tambahkan:\n   DB_HOST=\n   HTTPS_PROXY=\n   TZ=Asia/Jakarta'],
  solusi:['cd setoran','cat catatan-it.txt','docker ps -a','docker logs setoran',{edit:'.env',isi:'# setelan server koperasi\nKUNCI_API=contoh-kunci-koperasi\nDB_HOST=db.koperasi.lokal\nHTTPS_PROXY=http://proxy.koperasi.lokal:3128\nTZ=Asia/Jakarta\n'},'docker rm -f setoran','docker run -d --name setoran --env-file .env -p 8080:8080 simpul/setoran:1.4','docker logs setoran','curl localhost:8080/sehat',{edit:'.env.contoh',isi:'# salin menjadi .env lalu isi\nKUNCI_API=\nDB_HOST=\nHTTPS_PROXY=\nTZ=Asia/Jakarta\n'}],
  usai:{inti:'Hidup! Dan setoran subuh sekarang masuk tanggal yang benar. Itu yang bikin Sumi bingung sebulan ini, rupanya.',nyata:'Buat skrip pemeriksa kecil yang mencoba basis data, internet, dan jam sebelum aplikasimu dipasang. Jalankan itu lebih dulu di setiap tempat baru.',tanya:['Aplikasi berjalan di tempatmu tetapi gagal di server klien. Langkahmu?','Baca log, daftar perbedaan lingkungannya (nama server, jaringan, zona waktu, izin), ubah satu hal setiap kali, verifikasi dari sisi pengguna, lalu tulis di panduan pemasangan.']}, skill:['Docker','Debugging di tempat klien'], porto:{t:'Pemasangan di server klien',d:'Tiga perbedaan lingkungan ditemukan lewat log, diperbaiki, dan ditulis untuk pemasangan berikutnya.'} },

{ id:'f4', judul:'Pesan WA menjadi data', alat:'py', xp:250, uang:450000, menit:16, dari:'wiryo',
  cerita:'Petani yang rumahnya jauh melapor lewat WA. Tulisannya macam-macam, ada yang "arabika 42 setengah". Sumi mengetik ulang tiap malam. Nah, kalau yang ini, cocok tidak pakai AI?',
  ajar:[
    {j:'Ini pekerjaan yang cocok untuk AI',t:'Tulisan bebas yang bentuknya selalu berbeda sulit ditangani aturan biasa, dan model bahasa pandai membacanya. Tetapi hasilnya dipakai untuk <b>membayar orang</b>. Jadi AI membaca, kode memeriksa, dan manusia memutuskan yang meragukan.'},
    {j:'Minta bentuk yang pasti, lalu periksa',t:'Mintalah <b>JSON</b> dengan nama kolom yang jelas. Setelah itu anggap jawabannya belum tentu benar: bisa bukan JSON, bisa ada kolom kosong.',kode:'import json\nfor teks in [\'{"kg": 42.5}\', "Tentu! Beratnya 42,5 kg."]:\n    try:\n        print(json.loads(teks)["kg"])\n    except json.JSONDecodeError:\n        print("bukan JSON, serahkan ke manusia")',coba:1},
    {j:'Angka harus punya asal-usul',t:'Model bisa <b>mengarang</b>. Pesan "dua karung" bisa dijawabnya <code>100</code>, dengan sangat yakin. Pemeriksaan yang murah dan ampuh: apakah angka itu <b>benar-benar tertulis di pesan</b>?',kode:'import re\npesan = "arabika 42,5 kg tanggal 3"\nangka = [float(a.replace(",", ".")) for a in re.findall(r"\\d+(?:,\\d+)?", pesan)]\nprint(angka, 42.5 in angka, 100 in angka)',coba:1,tanya:{q:'Model menjawab kg = 100 untuk pesan "Karto arabika dua karung". Apa yang dilakukan?',o:['Dipercaya, modelnya canggih','Dikirim ke antrean pemeriksaan manusia','Dibuang diam-diam'],b:1,k:'Benar. Pesannya tetap berharga, hanya perlu ditanyakan ke Karto.'}} ],
  tugas:'Lengkapi <code>olah(pesan)</code>. Kembalikan <code>{"status": "masuk", "data": {...}}</code> kalau lolos semua pemeriksaan, atau <code>{"status": "periksa", "alasan": "..."}</code>. Yang diperiksa: jawabannya JSON, <code>petani</code>, <code>jenis</code>, dan <code>kg</code> terisi, kg di antara 0 dan 500, dan <b>angkanya tertulis di pesan</b>.',
  langkah:['Susun prompt yang meminta <b>JSON</b> dengan kolom <code>petani</code>, <code>jenis</code>, <code>kg</code>, dan memuat pesannya.','<code>json.loads(...)</code> di dalam <code>try</code>. Kalau <code>json.JSONDecodeError</code>, balas status periksa.','Kalau salah satu kolom <code>None</code>, balas status periksa.','Kalau kg tidak di antara 0 dan 500, balas status periksa.','Ambil semua angka dari pesan dengan <code>re.findall</code>. Kalau kg tidak ada di sana, balas status periksa.','Selain itu, balas status masuk beserta datanya.'],
  awal:`import ai
import json
import re

PESAN = [
    "Setor arabika 42,5 kg a.n. Slamet",
    "pak ini Sumi, robusta 30 kilo ya",
    "besok saya setor kalau tidak hujan",
    "Karto arabika dua karung",
]


def olah(pesan):
    jawaban = ai.tanya(f"Apa isi pesan ini? {pesan}")
    return {"status": "masuk", "data": jawaban}


for p in PESAN:
    print(p, "->", olah(p))
`, modul:aiModul({jawab:bacaPesan}),
  cek:[['Pesan yang jelas masuk sebagai data',p=>p.sama('olah',['Setor arabika 42,5 kg a.n. Slamet'],{status:'masuk',data:{petani:'Slamet',jenis:'arabika',kg:42.5}})],['Pesan santai tetap terbaca',p=>{ const x=p.panggil('olah','pak ini Sumi, robusta 30 kilo ya'); return x.status==='masuk'&&x.data?.kg===30||'Pesan Sumi jelas: robusta 30 kilo.'; }],['Kolom kosong masuk antrean periksa',p=>p.panggil('olah','besok saya setor kalau tidak hujan').status==='periksa'&&p.panggil('olah','arabika 18 kg').status==='periksa'],['Angka karangan model tertangkap',p=>p.panggil('olah','Karto arabika dua karung').status==='periksa'||'Model mengarang 100 kg. Angka itu tidak ada di pesannya.'],['Berat yang tidak masuk akal ditahan',p=>p.panggil('olah','Setor robusta 7000 kg a.n. Wagiman').status==='periksa'],['Jawaban yang bukan JSON tidak membuat program mati',p=>p.panggil('olah','Tini arabika 25 kg, balasnya jangan lama').status==='periksa'],['Setiap yang ditahan punya alasan',p=>['besok saya setor kalau tidak hujan','Karto arabika dua karung','Setor robusta 7000 kg a.n. Wagiman'].every(t=>{ const a=p.panggil('olah',t).alasan; return typeof a==='string'&&a.length>=5; })||'Isi alasan dengan kalimat pendek supaya Sumi tahu apa yang harus ditanyakan.']],
  bantu:['Model tiruan ini hanya membalas JSON kalau prompt-mu menyebut kata JSON dan ketiga nama kolomnya.','Urutannya: JSON sah, kolom terisi, rentang wajar, lalu angka tertulis di pesan. Setiap kegagalan langsung return.',`def olah(pesan):
    prompt = f"""Baca laporan setoran kopi di bawah.
Balas hanya JSON dengan kolom petani, jenis, dan kg (angka).
Kalau tidak disebut di pesan, isi null. Jangan menebak.

Pesan:
<pesan>{pesan}</pesan>"""
    try:
        d = json.loads(ai.tanya(prompt))
    except json.JSONDecodeError:
        return {"status": "periksa", "alasan": "jawaban AI tidak terbaca"}
    for kolom in ["petani", "jenis", "kg"]:
        if d.get(kolom) is None:
            return {"status": "periksa", "alasan": f"{kolom} tidak disebut"}
    if not 0 < d["kg"] <= 500:
        return {"status": "periksa", "alasan": "berat tidak wajar"}
    angka = [float(a.replace(",", ".")) for a in re.findall(r"\\d+(?:,\\d+)?", pesan)]
    if d["kg"] not in angka:
        return {"status": "periksa", "alasan": "berat tidak tertulis di pesan"}
    return {"status": "masuk", "data": d}


for p in PESAN:
    print(p, "->", olah(p))`],
  solusi:null,
  usai:{inti:'Dari empat pesan, dua langsung masuk dan dua ditanyakan lagi. Sumi sekarang cuma menelepon dua orang, tidak mengetik ulang semuanya.',nyata:'Pilih satu jenis pesan berantakan milikmu, misalnya struk belanja. Buat pengurai dengan empat pemeriksaan yang sama, lalu catat berapa persen yang lolos.',tanya:['Bagaimana mencegah AI memasukkan data yang salah ke sistem klien?','Minta keluaran terstruktur, periksa bentuk dan rentangnya, pastikan nilainya punya asal-usul di sumbernya, dan kirim yang meragukan ke antrean manusia lengkap dengan alasannya.']}, skill:['LLM','Python','Validasi data'], porto:{t:'Pengurai laporan setoran WA',d:'AI membaca pesan bebas, empat pemeriksaan menahan karangan, dan yang meragukan masuk antrean manusia.'} },

{ id:'f5', kerja:1, judul:'Satu produk, banyak klien', alat:'py', xp:260, uang:0, menit:16, dari:'lead',
  cerita:'Selamat datang di Simpul Lapang. Klien kita tiga: kopi, teh, kakao. Orang sebelum kamu menyalin seluruh kode untuk setiap klien. Bulan lalu satu bug harus diperbaiki tiga kali, dan yang ketiga lupa. Rapikan, ya.',
  ajar:[
    {j:'Bahaya "salin saja untuk klien ini"',t:'Setiap klien ingin sedikit berbeda. Jalan paling cepat adalah menyalin kodenya, atau menulis <code>if klien == "teh"</code> di mana-mana. Sepuluh klien kemudian, tidak ada yang berani mengubah apa pun.<br><br>Yang benar: <b>satu kode, banyak setelan</b>. Perbedaan klien ditulis sebagai data.'},
    {j:'Setelan dasar, lalu timpa yang berbeda',t:'Mulai dari salinan <code>DASAR</code>, lalu timpa dengan milik klien. Hati-hati: <code>a = b</code> pada dictionary tidak menyalin. Keduanya menunjuk benda yang sama.',kode:'dasar = {"potongan": 2, "kolom": {"berat": "berat"}}\nsalah = dasar\nsalah["potongan"] = 5\nprint("ikut berubah:", dasar["potongan"])\n\naman = {**dasar, "potongan": 9}\nprint("tetap:", dasar["potongan"], "baru:", aman["potongan"])',coba:1,tanya:{q:'Setelan klien teh bocor ke klien kopi. Dugaan pertama?',o:['Internetnya lambat','Dictionary dasar ikut terubah karena tidak disalin','Klien teh salah mengisi'],b:1,k:'Tepat. Ini bug klasik, dan akibatnya klien lain salah bayar.'}},
    {j:'Setelan juga harus diperiksa',t:'Salah ketik <code>potongan_persn</code> tidak membuat program rusak. Ia diam-diam memakai nilai dasar, dan petani dibayar salah. Karena itu <b>nama yang tidak dikenal harus ditolak</b>.'} ],
  tugas:'Lengkapi tiga fungsi. <code>susun(klien)</code>: gabungan <code>DASAR</code> dan setelan klien, termasuk isi <code>kolom</code>, tanpa mengubah <code>DASAR</code>. Klien tak dikenal memunculkan <code>ValueError</code>. <code>bayar(baris, harga, klien)</code>: memakai setelan itu. <code>periksa(atur)</code>: daftar masalah pada setelan klien. <b>Tidak boleh ada</b> <code>if klien == ...</code>.',
  langkah:['<code>susun</code>: kalau klien tidak ada di <code>KLIEN</code>, <code>raise ValueError(...)</code>.','Gabungkan: <code>{**DASAR, **milik}</code>, lalu gabungkan <code>kolom</code> dengan cara yang sama.','<code>bayar</code>: ambil berat dari kolom yang benar, kalikan harga, kurangi potongan persen, bulatkan <b>ke bawah</b> ke kelipatan <code>pembulatan</code>.','<code>periksa</code>: catat nama setelan yang tidak ada di <code>DASAR</code>, potongan di luar 0 sampai 50, dan pembulatan yang kurang dari 1.'],
  awal:`DASAR = {
    "potongan_persen": 2,
    "pembulatan": 100,
    "kolom": {"nama": "nama", "berat": "berat"},
}

KLIEN = {
    "kopi": {},
    "teh": {"potongan_persen": 5, "kolom": {"berat": "timbangan"}},
    "kakao": {"pembulatan": 500},
}


def susun(klien):
    atur = DASAR
    atur.update(KLIEN[klien])
    return atur


def bayar(baris, harga, klien):
    if klien == "teh":
        return int(baris["timbangan"] * harga * 0.95)
    return int(baris["berat"] * harga * 0.98)


def periksa(atur):
    return []


print("kopi", bayar({"nama": "Slamet", "berat": 10.5}, 52000, "kopi"))
print("teh", bayar({"nama": "Asih", "timbangan": 20}, 9000, "teh"))
`,
  cek:[['Setelan digabung sampai ke kolom',p=>{ p.segar(); return p.sama('susun',['teh'],{potongan_persen:5,pembulatan:100,kolom:{nama:'nama',berat:'timbangan'}}); }],['Setelan teh tidak bocor ke kopi',p=>{ p.segar(); p.panggil('susun','teh'); p.panggil('susun','kakao'); return p.sama('susun',['kopi'],{potongan_persen:2,pembulatan:100,kolom:{nama:'nama',berat:'berat'}}); }],['Klien tak dikenal ditolak dengan jelas',p=>{ try { p.panggil('susun','karet'); return 'Seharusnya memunculkan ValueError.'; } catch (e) { return e.type==='ValueError'&&/karet/.test(e.msg)||`Yang muncul ${e.type}. Pakai raise ValueError dan sebut nama kliennya.`; } }],['Pembayaran kopi, teh, dan kakao tepat',p=>{ p.segar(); for (const a of [[[{nama:'S',berat:10.5},52000,'kopi'],535000],[[{nama:'A',timbangan:20},9000,'teh'],171000],[[{nama:'K',berat:7.3},41000,'kakao'],293000]]) { const x=p.sama('bayar',...a); if (x!==true) return x; } return true; }],['Klien baru cukup ditambah lewat setelan',p=>{ p.segar(); p.kode('KLIEN["karet"] = {"potongan_persen": 10, "pembulatan": 1000, "kolom": {"berat": "bobot"}}'); return p.sama('bayar',[{nama:'R',bobot:12},11000,'karet'],118000); }],['Tidak ada kode khusus per klien',p=>!/klien\s*(==|in\s*[\[("'])|["'](kopi|teh|kakao)["']\s*==/.test(p.kodeSumber.split('def susun')[1]||'')||'Masih ada if untuk klien tertentu. Pindahkan perbedaannya ke setelan.'],['Salah ketik dan nilai aneh ketahuan',p=>{ const n=a=>p.panggil('periksa',a).length; return n({})===0&&n({potongan_persen:5,kolom:{berat:'x'}})===0&&n({potongan_persn:5})===1&&n({potongan_persen:80})===1&&n({pembulatan:0})===1&&n({potongan_persn:5,pembulatan:0})===2||'Setelan yang sah harus menghasilkan daftar kosong, dan setiap masalah satu kalimat.'; }]],
  bantu:['Bug pertama ada di atur = DASAR. Itu bukan salinan, jadi update ikut mengubah DASAR.','Pembulatan ke bawah: int(bersih // bulat * bulat). Untuk kolom: {**DASAR["kolom"], **milik.get("kolom", {})}. Petunjuk berikutnya berisi jawaban lengkap: hapus dulu ketiga fungsi lama di editor, baru tempel.',`def susun(klien):
    if klien not in KLIEN:
        raise ValueError(f"klien tidak dikenal: {klien}")
    milik = KLIEN[klien]
    atur = {**DASAR, **milik}
    atur["kolom"] = {**DASAR["kolom"], **milik.get("kolom", {})}
    return atur


def bayar(baris, harga, klien):
    atur = susun(klien)
    kotor = baris[atur["kolom"]["berat"]] * harga
    bersih = round(kotor * (100 - atur["potongan_persen"]) / 100)
    bulat = atur["pembulatan"]
    return int(bersih // bulat * bulat)


def periksa(atur):
    masalah = []
    for nama in atur:
        if nama not in DASAR:
            masalah.append(f"setelan tidak dikenal: {nama}")
    if not 0 <= atur.get("potongan_persen", 0) <= 50:
        masalah.append("potongan harus 0 sampai 50 persen")
    if atur.get("pembulatan", 1) < 1:
        masalah.append("pembulatan minimal 1")
    return masalah


print("kopi", bayar({"nama": "Slamet", "berat": 10.5}, 52000, "kopi"))
print("teh", bayar({"nama": "Asih", "timbangan": 20}, 9000, "teh"))`],
  solusi:null,
  usai:{inti:'Klien keempat masuk minggu depan. Dengan kodemu, itu tinggal menambah tiga baris setelan. Bug juga cukup diperbaiki sekali.',nyata:'Cari satu proyekmu yang penuh angka tertulis langsung di kode. Pindahkan ke berkas setelan dan tulis pemeriksanya.',tanya:['Klien meminta perilaku khusus yang tidak dimiliki klien lain. Bagaimana?','Tanya dulu kebutuhan di baliknya. Kalau wajar, jadikan setelan yang diperiksa dan punya nilai bawaan. Kalau hanya cocok untuk satu klien dan merusak bentuk produk, katakan tidak dan tawarkan jalan lain.']}, skill:['Python','Desain konfigurasi'], porto:{t:'Mesin pembayaran banyak klien',d:'Satu kode untuk tiga klien lewat setelan yang digabung, tidak bocor, dan diperiksa.'} },

{ id:'f6', kerja:1, judul:'"Besok langsung semua desa, ya!"', alat:'rapat', xp:270, uang:0, menit:10, dari:'lead',
  cerita:'Rapat terakhir sebelum rilis di koperasi. Pak Wiryo sedang semangat sekali, dan itu justru bagian yang sulit. Jaga hubungannya, jaga juga rilisnya. Aku percayakan ke kamu.',
  ajar:[
    {j:'Klien yang semangat juga bisa menggagalkan proyek',t:'Permintaan tambahan menjelang rilis itu wajar. Kalau semua dijawab "ya", rilisnya rusak. Kalau semua dijawab "tidak", kepercayaannya hilang. Kamu mencari jawaban ketiga: <b>ya, dengan syarat yang membuat hasilnya aman</b>.'},
    {j:'Pola jawaban yang bekerja',t:'1. <b>Akui tujuannya.</b> "Bapak ingin semua petani dibayar cepat."<br>2. <b>Jelaskan risikonya dengan contoh nyata.</b> Tanpa istilah teknis.<br>3. <b>Tawarkan jalan</b> dengan tanggal dan ukuran yang jelas.',kode:'Kurang: "Tidak bisa, itu di luar scope."\nBaik:   "Satu desa dulu minggu ini. Kalau tiga hari bayarannya\n         cocok semua, Senin kita buka desa berikutnya."',tanya:{q:'Klien bertanya, "Kalau rusak bagaimana?" Jawaban terbaik?',o:['"Tidak akan rusak, Pak."','"Semua perangkat lunak pasti ada bug."','"Buku timbang tetap dipakai dua minggu. Kalau ada masalah, dalam sepuluh menit kita kembali ke cara lama."'],b:2,k:'Tepat. Rencana mundur yang jelas lebih menenangkan daripada janji.'}},
    {j:'Dua ukuran di rapat ini',t:'Setiap jawabanmu menggerakkan <b>Kepercayaan</b> dan <b>Rilis aman</b>. Keduanya harus melewati garis batas di akhir rapat. Jawaban yang menyenangkan hati sering menjatuhkan yang kedua.'} ],
  tugas:'Jalani lima babak percakapan dengan Pak Wiryo. Akhiri dengan <b>Kepercayaan minimal 70</b> dan <b>Rilis aman minimal 70</b>, lalu tulis kesepakatannya.',
  langkah:['Baca kalimat Pak Wiryo. Apa yang sebenarnya ia inginkan?','Pilih jawaban yang mengakui tujuannya dan memberi jalan yang aman.','Perhatikan dua batang ukuran setelah setiap jawaban.','Tulis kesepakatan: cakupan, rencana mundur, dan siapa yang memegang.'],
  rapat:{lawan:'wiryo',tempat:'Ruang rapat koperasi, H-1',buka:'Anak-anak pengurus sudah lihat demonya. Mereka senang sekali! Jadi besok langsung dipakai di dua belas desa, ya? Saya sudah bilang ke pak lurah.',tutup:'Baik. Saya mengerti sekarang. Satu desa dulu, dan saya sendiri yang bicara ke pak lurah.',
    ukur:[['Kepercayaan',50,70],['Rilis aman',50,70]],
    babak:[
      {k:'',o:[{t:'"Siap, Pak. Besok semua desa."',d:[10,-25],j:'Mantap! Ini baru anak muda!',k:'Ia senang hari ini. Besok pagi dua belas gudang memakai sistem yang belum pernah diuji di satu gudang pun.'},{t:'"Tidak bisa, Pak. Itu tidak ada di perjanjian."',d:[-20,10],j:'Oh. Ya sudah. Saya kira kita satu tim.',k:'Aman, tetapi kamu menutup percakapan tanpa menawarkan jalan.'},{t:'"Bapak ingin semua petani cepat dibayar, saya juga. Mulai dari Desa Sumber dulu tiga hari. Kalau bayarannya cocok semua, Senin kita tambah."',d:[10,12],y:1,j:'Hmm. Desa Sumber yang paling cerewet. Kalau di sana lolos, di mana-mana lolos.',k:'Kamu mengakui tujuannya, memberi tanggal, dan memberi ukuran untuk melangkah.'}]},
      {k:'Tapi kalau di Desa Sumber rusak, petani tidak dibayar. Saya yang didatangi, bukan kamu.',o:[{t:'"Buku timbang tetap diisi selama dua minggu. Kalau ada yang tidak cocok, hari itu juga kita bayar pakai buku."',d:[12,12],y:1,j:'Nah, itu bisa saya terangkan ke anggota.',k:'Rencana mundur yang bisa diucapkan ulang oleh klien. Itu tanda penjelasanmu berhasil.'},{t:'"Tenang, Pak, sudah saya tes. Tidak mungkin rusak."',d:[-5,-15],j:'Orang yang menjual genset juga bilang begitu.',k:'Janji tanpa rencana. Klien yang berpengalaman langsung mencium ini.'},{t:'"Kita pakai blue-green deployment dengan rollback otomatis."',d:[-10,5],j:'Yang biru yang mana?',k:'Isinya benar, tetapi pendengarmu tidak mendapat apa-apa.'}]},
      {k:'Oh iya, cucu saya bilang harus ada grafik ramalan harga di halaman depan. Kan gampang, tinggal ditempel. Bisa sekalian besok?',o:[{t:'"Bisa, nanti malam saya kerjakan."',d:[8,-20],j:'Hebat! Tidak usah tidur juga boleh.',k:'Kode yang ditulis malam sebelum rilis adalah penyebab paling umum rilis gagal.'},{t:'"Itu ide yang bagus, dan ada di daftar tahap dua. Ramalannya butuh data setoran yang rapi, dan data itu baru terkumpul setelah besok."',d:[10,12],y:1,j:'Masuk akal. Berarti besok itu bibitnya, ya.',k:'Kamu menolak waktunya tanpa menolak idenya, dan menjelaskan sebabnya.'},{t:'"Ramalan harga itu tidak berguna, Pak."',d:[-18,8],j:'Cucu saya kuliah, lho.',k:'Menang argumen, kehilangan sekutu.'}]},
      {k:'Yang memakai kan Sumi dan para penimbang. Mereka sudah tahu, kok. Sudah saya umumkan di grup.',o:[{t:'"Baik, kalau sudah diumumkan berarti aman."',d:[3,-15],j:'Iya, aman.',k:'Pengumuman tidak sama dengan bisa memakai. Mereka yang akan panik jam enam pagi.'},{t:'"Biar saya yang duduk di gudang seharian penuh supaya mereka tidak perlu belajar."',d:[5,-8],j:'Wah, enak betul. Tiap hari, ya?',k:'Begitu kamu pulang, tidak ada yang bisa. Klien harus sanggup sendiri.'},{t:'"Boleh saya minta satu jam sore ini? Sumi dan penimbang mencoba dengan setoran sungguhan, saya hanya melihat."',d:[10,12],y:1,j:'Boleh. Sumi memang sudah tanya-tanya terus.',k:'Mereka yang memegang, kamu yang mengamati. Semua kebingungan muncul sebelum hari rilis.'}]},
      {k:'Terakhir. Kalau jam lima pagi ada masalah, saya telepon siapa?',o:[{t:'"Kirim surel ke bagian dukungan, dibalas dalam dua hari kerja."',d:[-15,-8],j:'Kopinya keburu berjamur.',k:'Minggu pertama adalah saat paling rawan. Dua hari terlalu lama.'},{t:'"Tiga hari pertama saya pegang teleponnya mulai jam lima. Setelah itu Sumi punya panduan satu halaman dan nomor tim kami."',d:[12,12],y:1,j:'Begitu, dong. Itu baru namanya mendampingi.',k:'Ada orang yang jelas, ada batas waktunya, dan ada serah terima.'},{t:'"Telepon saya saja kapan pun, selamanya."',d:[8,-10],j:'Selamanya? Saya catat, ya.',k:'Terdengar baik, tetapi proyek ini tidak akan pernah selesai diserahkan.'}]}],
    simpul:[
      {n:'Cakupan rilis',q:'Mana yang kamu tulis di kesepakatan?',o:['Dua belas desa, mulai besok.','Desa Sumber selama tiga hari. Desa berikutnya dibuka kalau semua pembayaran cocok dengan buku timbang.','Menunggu sampai semua sempurna.'],b:1,k:['Itu permintaan awal, bukan hasil rapatnya.','','Tidak ada yang pernah sempurna. Kamu butuh ukuran yang jelas untuk melangkah.']},
      {n:'Rencana mundur',q:'Kalau ada masalah?',o:['Buku timbang diisi berdampingan selama dua minggu, dan pembayaran bisa kembali memakai buku di hari yang sama.','Perbaiki secepatnya.','Matikan listriknya.'],b:0,k:['','Itu harapan. Petani tetap harus dibayar selagi kamu memperbaiki.','Tidak ada yang dibayar dengan listrik mati.']},
      {n:'Tahap berikutnya',q:'Bagaimana permintaan grafik ramalan ditulis?',o:['Tidak ditulis, supaya tidak ditagih.','Dijanjikan bulan depan.','Tercatat di tahap dua, dibahas setelah data setoran tiga bulan terkumpul.'],b:2,k:['Yang tidak ditulis akan ditagih dengan ingatan yang berbeda.','Kamu belum tahu datanya cukup atau tidak. Jangan menjanjikan tanggal yang tidak bisa kamu jaga.','']}] },
  bantu:['Cari jawaban yang mengakui tujuan Pak Wiryo dan punya syarat atau ukuran. Hindari "siap" dan "tidak bisa".','Jawaban yang terlalu menyenangkan menurunkan Rilis aman. Jawaban yang benar tetapi kaku menurunkan Kepercayaan.','Jawaban per babak:\n1. Mulai dari Desa Sumber tiga hari\n2. Buku timbang tetap diisi dua minggu\n3. Ide bagus, masuk tahap dua\n4. Satu jam sore ini, Sumi yang mencoba\n5. Tiga hari pertama saya pegang teleponnya\n\nKesepakatan: Desa Sumber dulu, buku timbang\nberdampingan, ramalan di tahap dua.'],
  usai:{inti:'Kamu bilang "belum" tiga kali dan kliennya malah makin percaya. Itu keahlian yang tidak bisa ditulis AI. Masa percobaanmu selesai.',nyata:'Tulis kesepakatan setiap rapat dalam lima baris: yang dikerjakan, yang tidak, ukuran, rencana mundur, dan siapa memegang apa. Kirim hari itu juga.',tanya:['Klien minta tambahan fitur sehari sebelum rilis. Jawabanmu?','Akui tujuannya, jelaskan risikonya dengan contoh yang ia pahami, catat sebagai tahap berikutnya dengan syarat yang jelas, dan jaga cakupan rilis yang sudah disepakati.']}, skill:['Negosiasi','Rencana rilis'], porto:{t:'Kesepakatan rilis koperasi',d:'Rilis satu desa dulu, rencana mundur, pelatihan, dan pendampingan tiga hari.'} }
]);
isiSolusi('fde');
}
