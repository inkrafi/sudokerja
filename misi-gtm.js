/* Jalur GTM Engineer: gabungan revenue engineer dan marketing engineer. Semua usaha, nomor, dan angka di sini rekaan. */
{
const JG=(...x)=>x;
/* model tiruan untuk pesan penawaran: ada yang baru benar di percobaan kedua, ada yang tidak pernah benar */
let KENA={}; const tulisPesan=(p,k)=>{ if (k===0) KENA={}; const n=(/^Nama: (.+)$/m.exec(p)||[,'Kak'])[1].trim(), f=(/^Fakta: (.+)$/m.exec(p)||[,''])[1].trim(), c=KENA[n]=(KENA[n]||0)+1, ok=`Halo ${n}! Saya dari Lacikita. Saya lihat kafenya ${f}. Mau coba gratis 14 hari untuk melihat apakah kasirnya cocok? Balas STOP kalau tidak mau dihubungi lagi.`; if (n==='Kopi Senja'&&c===1) return `Halo ${n}! Selamat, kafenya ${f}. Khusus hari ini ada diskon 70% seumur hidup! Balas STOP kalau tidak mau dihubungi lagi.`; if (n==='Kafe Riuh') return `Halo ${n}! Kafenya ${f}, ya? Ambil diskon spesial untuk Anda sekarang juga! Balas STOP kalau tidak mau dihubungi lagi.`; if (n==='Kedai Lama'&&c===1) return `Halo ${n}! Kafenya ${f}. Mau coba gratis 14 hari?`; return ok; };
tambah('gtm',[
{ id:'e1', judul:'Dua ratus formulir, tiga pelanggan', alat:'rapat', xp:130, uang:150000, menit:9, dari:'tika',
  cerita:'Halo, aku Tika. Aplikasi kasirku untuk kafe kecil sudah jadi, iklannya ramai, tapi yang bayar cuma tiga. Aku mau beli 10.000 nomor WA pemilik kafe dan kirim pesan massal pakai AI. Kamu bisa bikinkan, kan?',
  ajar:[
    {j:'Apa kerja GTM Engineer?',t:'GTM singkatan dari <b>go-to-market</b>: semua yang terjadi antara "produknya sudah jadi" dan "ada yang membayar".<br><br>Dulu ini dua peran terpisah. <b>Marketing engineer</b> membuat orang yang tepat menemukan produknya. <b>Revenue engineer</b> memastikan peminat ditanggapi, menjadi pelanggan, dan ditagih dengan benar. Karena alat dan datanya sama, sekarang sering dikerjakan satu orang, dan namanya GTM engineer.<br><br>Kerjanya menulis kode kecil yang menyambung formulir, data, AI, dan orang penjualan.'},
    {j:'Ikuti satu orang dari iklan sampai membayar',t:'Hampir semua masalah pendapatan terlihat kalau kamu mengikuti <b>satu calon pelanggan</b> dari awal sampai akhir. Di mana ia menunggu? Di mana ia hilang? Siapa yang seharusnya menjawab?',kode:'iklan → formulir → dihubungi → coba gratis → membayar\n 200       200         ?            ?             3',tanya:{q:'Iklannya ramai, tetapi pembelinya sedikit. Apa yang dilakukan pertama?',o:['Menambah uang iklan','Mencari di langkah mana orangnya hilang','Mengganti logo'],b:1,k:'Tepat. Menambah iklan ke ember yang bocor hanya membuat bocornya lebih mahal.'}},
    {j:'Cara rapat di game ini',t:'Tika punya waktu untuk <b>6 pertanyaan</b>. Pertanyaan yang bagus memberimu <b>fakta</b>, pertanyaan yang lemah hanya menghabiskan jatah. Setelah lima fakta terkumpul, kamu menulis tiga catatan: masalahnya, versi pertama, dan yang sengaja <b>tidak</b> dikerjakan.'} ],
  tugas:'Tanyai Tika sampai kamu tahu <b>lima hal</b> di daftar periksa, lalu tulis catatannya. Kamu punya <b>6 pertanyaan</b>, jadi hanya boleh meleset sekali.',
  langkah:['Minta Tika menceritakan perjalanan satu formulir terakhir.','Tanyakan berapa lama sampai orangnya dihubungi.','Minta angka sebulan: berapa masuk, berapa dihubungi, berapa membayar.','Tanyakan apakah diketahui dari iklan mana mereka datang.','Tanyakan siapa saja yang mengisi, dan siapa yang menanganinya.'],
  rapat:{lawan:'tika',tempat:'Meja pojok kafe, jam 10 pagi',jatah:6,buka:'Jadi, pesan massalnya bisa jalan minggu ini? Aku sudah dapat penjual nomornya, murah lagi.',tutup:'Jadi selama ini mereka sudah mengetuk pintu, dan aku yang tidak membukakan. Batal deh beli nomornya.',
    topik:[['alur','Perjalanan satu formulir'],['tunggu','Lama sampai dihubungi'],['angka','Angka dari formulir sampai membayar'],['asal','Dari mana mereka datang'],['siapa','Siapa yang mengisi dan siapa yang menangani']],
    tanya:[
      {t:'Uang iklannya mau ditambah berapa?',j:'Dua kali lipat! Makin ramai makin bagus, kan?',k:'Kamu membantu menuang lebih banyak air sebelum tahu embernya bocor di mana.'},
      {t:'Boleh ceritakan formulir terakhir yang masuk? Apa yang terjadi setelah dikirim?',j:'Masuk ke surel bersama. Sorenya aku salin ke tabel. Terus kukirim ke dua orang penjualan lewat WA, kalau ingat.',f:'alur',c:'Formulir masuk ke surel bersama, disalin tangan ke tabel, lalu dikirim lewat WA kalau ingat.'},
      {t:'Dari formulir dikirim sampai orangnya dihubungi, biasanya berapa lama?',setelah:1,j:'Dua hari, mungkin tiga. Eh, tunggu. Tiga yang jadi bayar itu... semuanya dibalas di hari yang sama.',f:'tunggu',c:'Rata-rata baru dihubungi setelah 2 sampai 3 hari. Ketiga pelanggan yang jadi membayar semuanya dibalas di hari yang sama.'},
      {t:'Kalau pakai AI kirim 10.000 pesan, pasti ada yang nyangkut, kan?',j:'Nah, itu maksudku! Kamu paham!',k:'Tika senang, tetapi kamu tidak mendapat fakta apa pun. Pertanyaannya sudah berisi jawabannya.'},
      {t:'Sebulan terakhir: berapa formulir masuk, berapa yang sempat dihubungi, berapa yang membayar?',j:'Masuk 200. Yang dihubungi... aku hitung dulu. Enam puluh. Yang bayar tiga.',f:'angka',c:'200 formulir masuk, hanya 60 yang dihubungi, dan 3 yang membayar.'},
      {t:'Kamu tahu masing-masing datang dari iklan yang mana?',j:'Nggak. Formulirnya cuma nama sama nomor. Aku pasang iklan di empat tempat, jadi entahlah.',f:'asal',c:'Iklan dipasang di empat tempat, tetapi formulir tidak mencatat asalnya, jadi tidak ada yang tahu mana yang berhasil.'},
      {t:'Siapa saja yang mengisi formulir itu, dan siapa yang menanganinya?',j:'Campur. Separuh pemilik kafe, sisanya mahasiswa skripsi sama orang jualan. Yang menangani dua orang, dan mereka menelepon urut dari atas.',f:'siapa',c:'Separuh pengisi bukan calon pembeli. Dua orang penjualan menelepon berurutan tanpa tahu mana yang penting.'},
      {t:'Mau pakai aplikasi CRM merek apa?',j:'Yang bagus apa? Aku ikut saja.',k:'Memilih alat sebelum tahu masalahnya. Tika belum bisa menjawab, dan memang bukan tugasnya.'}],
    simpul:[
      {n:'Masalahnya',q:'Mana kalimat masalah yang paling tepat?',o:['Iklannya kurang banyak.','Peminat menunggu berhari-hari, 140 dari 200 tidak pernah dihubungi, dan tidak ada yang tahu mana yang penting.','Orang penjualannya malas.'],b:1,k:['Sudah ada 200 peminat, dan 140 di antaranya tidak dijawab. Iklan bukan masalahnya.','','Mereka menelepon urut dari atas karena tidak diberi tahu mana yang penting. Yang rusak caranya, bukan orangnya.']},
      {n:'Versi pertama yang paling kecil',q:'Apa yang kamu buat lebih dulu?',o:['Formulir yang mencatat asalnya, menyaring mana yang penting, dan langsung memberi tahu orang penjualan.','Sistem CRM lengkap dengan 60 menu.','Robot AI yang menelepon semua orang.'],b:0,k:['','Berbulan-bulan menyiapkan, dan peminat hari ini tetap tidak dijawab.','Masalahnya belum pernah dicoba diselesaikan dengan cara sederhana. Dan ditelepon robot jarang membuat orang membeli.']},
      {n:'Yang tidak dikerjakan',q:'Bagaimana dengan 10.000 nomor WA itu?',o:['Dibeli diam-diam, kan murah.','Dibeli, tetapi dikirimi sedikit-sedikit supaya tidak ketahuan.','Tidak dibeli. Pemilik nomornya tidak pernah memberi izin, itu bisa melanggar aturan data pribadi, dan nomor usaha bisa diblokir.'],b:2,k:['Orang yang tidak pernah memberi izin akan melaporkan pesanmu sebagai spam, dan nomor usahanya bisa diblokir.','Pelan-pelan tidak mengubah kenyataan bahwa mereka tidak pernah memberi izin.','']}] },
  bantu:['Pertanyaan yang bagus meminta cerita atau angka yang sudah terjadi. Yang lemah meminta persetujuan atau pilihan alat.','Pertanyaan tentang lama menunggu baru muncul setelah Tika menceritakan satu formulir. Mulai dari sana.','Tanyakan berurutan:\n1. Cerita formulir terakhir\n2. Berapa lama sampai dihubungi\n3. Angka sebulan terakhir\n4. Datang dari iklan mana\n5. Siapa yang mengisi dan siapa yang menangani\n\nCatatan: 140 dari 200 tidak dihubungi,\nformulir yang mencatat asal dan menyaring,\ndan nomor tanpa izin tidak dibeli.'],
  usai:{inti:'Kubuka surelnya sekarang. Ada 140 orang yang belum kujawab. Seratus empat puluh! Bantu aku membereskan ini dulu, ya.',nyata:'Isi formulir "hubungi kami" di tiga usaha di kotamu. Catat berapa lama sampai dijawab. Kamu akan kaget, dan itu bahan obrolan yang bagus saat melamar.',tanya:['Iklan ramai tetapi penjualan sedikit. Bagaimana kamu mencari masalahnya?','Saya ikuti satu calon pelanggan dari awal sampai akhir, lalu hitung berapa orang yang tersisa di setiap langkah dan berapa lama mereka menunggu. Perbaikan dimulai dari kebocoran terbesar, bukan dari menambah iklan.']}, skill:['Riset pendapatan','Corong penjualan'], porto:{t:'Audit corong penjualan aplikasi kasir',d:'Menemukan 140 dari 200 peminat yang tidak pernah dihubungi, dan menentukan perbaikan pertamanya.'} },

{ id:'e2', judul:'Iklan paling ramai, uang paling sedikit', alat:'py', xp:140, uang:200000, menit:11, dari:'tika',
  cerita:'Ini angka iklanku tiga bulan. TikTok paling ramai, jadi semua uangnya mau kupindah ke sana. Rani bilang tunggu dulu, suruh kamu hitung. Memangnya ada yang salah?',
  ajar:[
    {j:'Ramai belum tentu laku',t:'Formulir yang masuk tidak bisa dipakai membayar gaji. Jadi bandingkan <b>uang yang keluar</b> dengan <b>uang yang kembali</b> di setiap tempat beriklan (kanal).<br><br><b>Uang kembali</b> = pendapatan dibagi biaya. Angka 3 berarti setiap Rp1 iklan membawa pulang Rp3. Di bawah 1, kamu rugi.',kode:'biaya, pendapatan = 2000000, 8000000\nprint("uang kembali:", pendapatan / biaya, "kali")',coba:1},
    {j:'Dua jebakan di balik pembagian',t:'<b>Biayanya nol.</b> Pelanggan yang datang karena diajak teman tidak memakan biaya iklan. Membagi dengan nol membuat program berhenti.<br><b>Datanya sedikit.</b> Dua pembeli dari delapan orang terlihat hebat, padahal bisa jadi kebetulan. Jangan memutuskan apa pun dari segelintir orang.',kode:'def bagi(a, b):\n    if b == 0:\n        return None\n    return round(a / b, 2)\n\nprint(bagi(10, 4))\nprint(bagi(10, 0))',coba:1,tanya:{q:'Pameran menghasilkan 2 pembeli dari 8 orang. Keputusan yang paling tepat?',o:['Pindahkan semua uang ke pameran','Kumpulkan data lebih banyak dulu','Hentikan pameran'],b:1,k:'Benar. Delapan orang terlalu sedikit untuk membuktikan apa pun, ke arah mana pun.'}},
    {j:'Aturan yang ditulis sebelum melihat hasil',t:'Tulis aturannya dulu, baru jalankan ke data. Kalau dibalik, kita cenderung mencari alasan untuk pilihan yang sudah kita sukai.',kode:'biaya 0               → "jaga"\nformulir di bawah 30  → "tunggu"\nuang kembali 3 lebih  → "tambah"\nuang kembali di bawah 1 → "hentikan"\nselain itu            → "pertahankan"'} ],
  tugas:'Lengkapi <code>uang_kembali(k)</code> yang dibulatkan dua angka, dan mengembalikan <code>None</code> kalau biayanya 0. Lalu lengkapi <code>keputusan(k)</code> memakai lima aturan di kartu terakhir, dan <code>papan(kanal)</code> yang mengembalikan dictionary nama dan keputusannya.',
  langkah:['Di <code>uang_kembali</code>: kalau <code>k["biaya"] == 0</code>, <code>return None</code>. Selain itu <code>round(k["pendapatan"] / k["biaya"], 2)</code>.','Di <code>keputusan</code>: tulis lima <code>if</code> dengan urutan yang sama seperti di kartu.','Di <code>papan</code>: <code>{k["nama"]: keputusan(k) for k in kanal}</code>.','Jalankan, lalu baca kanal mana yang dihentikan.'],
  awal:`KANAL = [
    {"nama": "tiktok", "biaya": 3000000, "formulir": 140, "pendapatan": 1800000},
    {"nama": "google", "biaya": 2000000, "formulir": 48, "pendapatan": 8100000},
    {"nama": "instagram", "biaya": 1000000, "formulir": 35, "pendapatan": 1800000},
    {"nama": "pameran", "biaya": 500000, "formulir": 8, "pendapatan": 1800000},
    {"nama": "diajak teman", "biaya": 0, "formulir": 31, "pendapatan": 5400000},
]


def uang_kembali(k):
    return 0


def keputusan(k):
    return "tambah"


def papan(kanal):
    return {}


for nama, isi in papan(KANAL).items():
    print(nama, "->", isi)
`,
  cek:[['Uang kembali dihitung dan dibulatkan',p=>p.sama('uang_kembali',[{biaya:2000000,pendapatan:8100000}],4.05)===true?p.sama('uang_kembali',[{biaya:3,pendapatan:1}],.33):p.sama('uang_kembali',[{biaya:2000000,pendapatan:8100000}],4.05)],['Biaya nol tidak merusak program',p=>p.sama('uang_kembali',[{biaya:0,pendapatan:5}],null)],['Kanal gratis dijaga',p=>p.sama('keputusan',[{nama:'x',biaya:0,formulir:5,pendapatan:9}],'jaga')],['Data yang sedikit menunggu dulu',p=>{ const a=p.sama('keputusan',[{nama:'x',biaya:10,formulir:29,pendapatan:90}],'tunggu'); return a===true?p.sama('keputusan',[{nama:'x',biaya:10,formulir:30,pendapatan:90}],'tambah'):a; }],['Tepat di batas tetap benar',p=>{ for (const [d,h] of [[30,'tambah'],[29,'pertahankan'],[10,'pertahankan'],[9,'hentikan']]) { const v=p.sama('keputusan',[{nama:'x',biaya:10,formulir:50,pendapatan:d}],h); if (v!==true) return v; } return true; }],['Papan berisi kelima kanal',p=>{ const h=p.panggil('papan',p.ambil('KANAL')); return JSON.stringify(h)===JSON.stringify({tiktok:'hentikan',google:'tambah',instagram:'pertahankan',pameran:'tunggu','diajak teman':'jaga'})||`TikTok seharusnya "hentikan" dan Google "tambah". Hasilmu: ${Object.entries(h).map(x=>x.join(' ')).join(', ')||'kosong'}.`; }]],
  bantu:['Urutan if menentukan. Biaya nol dan data sedikit diperiksa sebelum membandingkan angkanya.','Simpan dulu: u = uang_kembali(k). Lalu if u is None, if k["formulir"] < 30, if u >= 3, if u < 1.',`def uang_kembali(k):
    if k["biaya"] == 0:
        return None
    return round(k["pendapatan"] / k["biaya"], 2)


def keputusan(k):
    u = uang_kembali(k)
    if u is None:
        return "jaga"
    if k["formulir"] < 30:
        return "tunggu"
    if u >= 3:
        return "tambah"
    if u < 1:
        return "hentikan"
    return "pertahankan"


def papan(kanal):
    return {k["nama"]: keputusan(k) for k in kanal}


for nama, isi in papan(KANAL).items():
    print(nama, "->", isi)`],
  solusi:null,
  usai:{inti:'Hampir saja. Kanal yang paling ramai ternyata yang paling rugi. TikTok-nya kuhentikan, uangnya kupindah ke Google.',nyata:'Pasang iklan kecil Rp50 ribu untuk usaha temanmu, catat asal setiap pesan yang masuk, lalu hitung uang kembalinya. Angka sungguhan, walau kecil, sangat meyakinkan di portofolio.',tanya:['Kanal A membawa 140 peminat, kanal B 48. Kenapa kamu memilih B?','Karena yang saya bandingkan uang kembalinya. A menghasilkan Rp0,6 untuk setiap rupiah, sedangkan B Rp4. Saya juga memastikan datanya cukup banyak sebelum memutuskan.']}, skill:['Analisis kanal','Python'], porto:{t:'Papan keputusan iklan',d:'Menghitung uang kembali tiap kanal dan memutuskan tambah, pertahankan, tunggu, atau hentikan.'} },

{ id:'e3', judul:'Supaya disebut mesin jawab AI', alat:'web', xp:150, uang:250000, menit:13, dari:'tika', buka:['html'],
  cerita:'Aku iseng tanya ke chatbot: "aplikasi kasir murah untuk kafe kecil apa?" Yang disebut pesaing semua! Halamanku padahal keren, ditulis agensi. Coba lihat, kenapa tidak dianggap?',
  ajar:[
    {j:'Orang mulai bertanya ke AI, bukan hanya mencari',t:'Mesin jawab AI membaca halaman web, lalu merangkumnya. Kalimat seperti "solusi revolusioner nomor satu" tidak bisa dirangkum, karena tidak ada faktanya. Pekerjaan merapikan halaman supaya mudah dikutip sering disebut <b>GEO</b> (generative engine optimization).<br><br>Tidak ada yang bisa <b>menjamin</b> kamu disebut. Yang bisa kamu lakukan: membuat faktanya jelas, benar, dan mudah ditemukan.'},
    {j:'Jawab dulu, promosi belakangan',t:'Paragraf pertama menjawab tiga hal: <b>apa</b> ini, <b>untuk siapa</b>, dan <b>berapa</b>. Judul bagian ditulis sebagai pertanyaan yang memang ditanyakan orang.',kode:'<h1>Lacikita, aplikasi kasir untuk kafe kecil</h1>\n<p>Lacikita adalah aplikasi kasir di HP untuk ... Harganya ...</p>\n\n<h2>Berapa harga Lacikita?</h2>\n<p>...</p>\n\n<p>Diperbarui <time datetime="2026-12-01">1 Desember 2026</time></p>'},
    {j:'JSON-LD: fakta untuk dibaca mesin',t:'Potongan ini tidak terlihat oleh pengunjung, tetapi dibaca mesin pencari. Aturannya satu: isinya <b>harus sama</b> dengan yang terlihat di halaman. Harga yang berbeda atau ulasan karangan bisa membuat halamanmu dihukum, dan memang tidak jujur.',kode:'<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "SoftwareApplication",\n  "name": "Lacikita",\n  "offers": { "@type": "Offer", "price": "99000", "priceCurrency": "IDR" }\n}\n</script>',tanya:{q:'Agensi menulis "rating 4,9 dari 2.143 ulasan", padahal pelanggannya baru 3. Apa yang kamu lakukan?',o:['Dibiarkan, kan tidak terlihat','Menghapusnya','Menurunkannya menjadi 4,7 supaya wajar'],b:1,k:'Benar. Angka karangan tetap karangan, walau dibuat terlihat wajar.'}} ],
  tugas:'Tulis ulang halamannya dengan fakta ini: Lacikita adalah aplikasi <b>kasir</b> di HP untuk <b>kafe</b> kecil, harganya <b>Rp99.000</b> per bulan per cabang, dan tetap jalan saat internet mati. Buat minimal <b>2 pertanyaan</b> sebagai <code>&lt;h2&gt;</code>, cantumkan tanggal, dan betulkan JSON-LD-nya.',
  langkah:['Ganti <code>&lt;h1&gt;</code> supaya menyebut nama produk dan jenisnya.','Tulis ulang paragraf pertama: apa, untuk siapa, dan berapa. Paling banyak 300 huruf.','Buat dua <code>&lt;h2&gt;</code> yang diakhiri tanda tanya, masing-masing diikuti jawabannya.','Tambahkan <code>&lt;time datetime="2026-12-01"&gt;1 Desember 2026&lt;/time&gt;</code>.','Di JSON-LD: samakan harganya dengan yang terlihat, dan hapus seluruh bagian <code>aggregateRating</code>. Perhatikan komanya.'],
  berkas:{html:`<main>
  <h1>Revolusi Bisnis Masa Depan!</h1>
  <p>Solusi sinergis nomor satu yang mengubah segalanya. Rasakan bedanya hari ini!</p>

  <h2>Keunggulan Kami</h2>
  <p>Cepat, modern, dan terpercaya.</p>
</main>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Lacikita",
  "offers": { "@type": "Offer", "price": "79000", "priceCurrency": "IDR" },
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "2143" }
}
</script>
`,css:'body { font-family: system-ui, sans-serif; margin: 24px; line-height: 1.6; color: #1b1a1f; max-width: 640px; }\nh1 { font-size: 26px; line-height: 1.2; }\nh2 { font-size: 19px; margin-top: 24px; }'},
  cek:[['Judul menyebut nama dan jenis produknya',t=>{ const h=t.$$('h1'); return h.length===1&&/lacikita/i.test(h[0].textContent)&&/kasir/i.test(h[0].textContent); }],['Paragraf pertama menjawab apa, untuk siapa, dan berapa',t=>{ const p=t.$('main p')||t.$('p'), s=p?p.textContent.trim():''; if (s.length>300) return 'Paragraf pertamanya '+s.length+' huruf. Ringkas menjadi paling banyak 300.'; const k=[['kasir',/kasir/i],['kafe',/kafe/i],['harga Rp99.000',/99\.000/]].filter(x=>!x[1].test(s)).map(x=>x[0]); return !k.length||'Belum menyebut: '+k.join(', ')+'.'; }],['Ada 2 pertanyaan yang langsung dijawab',t=>{ const h=t.$$('h2').filter(x=>/\?\s*$/.test(x.textContent)&&x.nextElementSibling&&x.nextElementSibling.tagName!=='H2'&&x.nextElementSibling.textContent.trim().length>10); return h.length>=2||'Baru '+h.length+' judul bagian yang diakhiri tanda tanya dan diikuti jawaban.'; }],['Tanggal pembaruan bisa dibaca mesin',t=>{ const e=t.$('time[datetime]'); return !!e&&/^\d{4}-\d{2}-\d{2}/.test(e.getAttribute('datetime'))||'Pakai <time datetime="2026-12-01">1 Desember 2026</time>.'; }],['JSON-LD sah dan harganya sama dengan yang terlihat',t=>{ const e=t.$('script[type="application/ld+json"]'); if (!e) return 'JSON-LD-nya hilang.'; let d; try { d=JSON.parse(e.textContent); } catch { return 'JSON-nya rusak. Biasanya karena ada koma berlebih setelah menghapus baris terakhir.'; } if (d['@type']!=='SoftwareApplication') return 'Jenisnya tetap SoftwareApplication.'; const o=Array.isArray(d.offers)?d.offers[0]:d.offers; return Number(o&&o.price)===99000||'Di JSON-LD harganya '+(o&&o.price)+', sedangkan di halaman Rp99.000.'; }],['Tidak ada ulasan karangan',t=>{ const e=t.$('script[type="application/ld+json"]'); return !!e&&!/aggregateRating|reviewCount|ratingValue/.test(e.textContent); }]],
  bantu:['Kerjakan bagian yang terlihat dulu. JSON-LD paling akhir.','Setelah menghapus aggregateRating, baris offers menjadi yang terakhir, jadi koma di ujungnya harus ikut dihapus.','<main>\n  <h1>Lacikita, aplikasi kasir untuk kafe kecil</h1>\n  <p>Lacikita adalah aplikasi kasir di HP untuk kafe\n  kecil. Harganya Rp99.000 per bulan per cabang.</p>\n  <h2>Berapa harga Lacikita?</h2>\n  <p>Rp99.000 per bulan untuk setiap cabang.</p>\n  <h2>Bisa dipakai tanpa internet?</h2>\n  <p>Bisa. Data dikirim saat internet kembali.</p>\n  <p>Diperbarui <time datetime="2026-12-01">1 Desember 2026</time></p>\n</main>\n\nJSON-LD: price menjadi "99000",\nhapus baris aggregateRating dan koma sebelumnya.'],
  solusi:{html:`<main>
  <h1>Lacikita, aplikasi kasir untuk kafe kecil</h1>
  <p>Lacikita adalah aplikasi kasir di HP untuk kafe kecil. Harganya Rp99.000 per bulan per cabang, dan tetap jalan saat internet mati.</p>

  <h2>Berapa harga Lacikita?</h2>
  <p>Rp99.000 per bulan untuk setiap cabang. Bisa dicoba gratis selama 14 hari.</p>

  <h2>Apakah bisa dipakai tanpa internet?</h2>
  <p>Bisa. Transaksi disimpan di HP, lalu dikirim saat internet kembali.</p>

  <p>Diperbarui <time datetime="2026-12-01">1 Desember 2026</time></p>
</main>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Lacikita",
  "offers": { "@type": "Offer", "price": "99000", "priceCurrency": "IDR" }
}
</script>
`},
  usai:{inti:'Halamannya jadi lebih pendek, dan untuk pertama kalinya ibuku paham aku jualan apa. Kalau ibuku paham, mesin juga paham.',nyata:'Ambil satu halaman usaha di kotamu. Tulis ulang paragraf pertamanya, lalu periksa JSON-LD-nya dengan Rich Results Test dari Google.',tanya:['Bagaimana membuat halaman mudah dikutip mesin jawab AI?','Jawab pertanyaannya di kalimat pertama, tulis fakta yang bisa diperiksa, pakai judul berupa pertanyaan nyata, cantumkan tanggal, dan jaga data terstruktur tetap sama dengan yang terlihat. Saya tidak menjanjikan pasti dikutip, tetapi mengukurnya secara berkala.']}, skill:['HTML','GEO dan SEO'], porto:{t:'Halaman produk yang siap dikutip AI',d:'Jawaban di kalimat pertama, pertanyaan nyata, dan data terstruktur yang jujur.'} },

{ id:'e4', judul:'Formulir yang ingat asalnya', alat:'web', xp:170, uang:300000, menit:14, dari:'tika', buka:['js','html'],
  cerita:'Dari hitunganmu aku sadar: tiga bulan lagi aku akan bingung lagi, karena formulirku tidak mencatat orangnya datang dari mana. Bisa dibuat otomatis? Oh ya, banyak yang protes tiba-tiba dikirimi promo.',
  ajar:[
    {j:'UTM: label di belakang alamat',t:'Setiap tautan iklan bisa diberi label. Halamanmu membacanya dan menyimpannya bersama formulir. Namanya <b>UTM</b>, dan hampir semua alat pemasaran memakainya.',kode:'https://lacikita.test/coba\n  ?utm_source=IG            ← dari mana\n  &utm_medium=iklan         ← jenisnya\n  &utm_campaign=kafe-bandung ← kampanye yang mana'},
    {j:'Membacanya di JavaScript',t:'<code>URL</code> memecah alamat, dan <code>searchParams.get</code> mengambil labelnya. Kalau tidak ada, hasilnya <code>null</code>. Kecilkan hurufnya, supaya "IG" dan "ig" tidak dihitung sebagai dua kanal.',kode:"const u = new URL('https://x.test/?utm_source=IG');\nu.searchParams.get('utm_source');   // 'IG'\nu.searchParams.get('utm_medium');   // null\n(u.searchParams.get('utm_medium') || '-').toLowerCase();   // '-'"},
    {j:'Izin tidak boleh dicentangkan untuk orang lain',t:'Kotak "kirimi saya promo" harus <b>kosong</b> sejak awal. Orangnya sendiri yang mencentang. Selain sopan, izin yang dicentangkan diam-diam tidak dianggap izin di banyak aturan data pribadi.<br><br>Simpan jawabannya bersama datanya, supaya semua sistem setelah ini tahu siapa yang boleh dikirimi.',tanya:{q:'Kotak promo sudah tercentang dari awal, dan orangnya tidak memperhatikan. Apakah ia memberi izin?',o:['Ya, karena tidak dihapus','Tidak, karena ia tidak melakukan apa pun','Tergantung warnanya'],b:1,k:'Benar. Izin adalah tindakan, bukan kelalaian.'}} ],
  tugas:'Lengkapi <code>asal(alamat)</code> yang mengembalikan <code>{ sumber, jenis, kampanye }</code> dengan huruf kecil. Tanpa label, sumbernya <code>"langsung"</code> dan sisanya <code>"-"</code>. Lalu buat formulirnya menampilkan data lengkap di <code>#hasil</code>, termasuk <code>boleh_promosi</code>. Terakhir, betulkan kotak izinnya di <code>index.html</code>.',
  langkah:['Di <code>asal</code>: buat <code>const q = new URL(alamat).searchParams;</code>.','Tulis <code>sumber: (q.get(\'utm_source\') || \'langsung\').toLowerCase()</code>, lalu lanjutkan untuk <code>utm_medium</code> dan <code>utm_campaign</code>.','Di dalam submit: <code>e.preventDefault()</code>, lalu ambil <code>form.wa.value.trim()</code>. Kalau kosong, tulis pesan di <code>#hasil</code> dan <code>return</code>.','Susun datanya: <code>{ kafe, wa, boleh_promosi: form.promo.checked, ...asal(ALAMAT) }</code>, lalu tampilkan dengan <code>JSON.stringify(data, null, 2)</code>.','Buka <code>index.html</code> dan hapus kata <code>checked</code>.'],
  berkas:{html:`<h1>Coba Lacikita gratis 14 hari</h1>
<form id="daftar">
  <label>Nama kafe <input name="kafe"></label>
  <label>Nomor WhatsApp <input name="wa" inputmode="tel"></label>
  <label class="kotak"><input type="checkbox" name="promo" checked> Kirimi saya info promo</label>
  <button>Mulai coba</button>
</form>
<pre id="hasil">Belum ada yang dikirim.</pre>
`,css:'body { font-family: system-ui, sans-serif; margin: 20px; color: #1b1a1f; }\nh1 { font-size: 22px; }\nform { display: grid; gap: 12px; max-width: 340px; }\nlabel { display: grid; gap: 4px; }\n.kotak { display: flex; gap: 8px; align-items: center; min-height: 44px; }\ninput:not([type=checkbox]) { padding: 11px; font: inherit; border: 1px solid #aaa; border-radius: 6px; }\ninput[type=checkbox] { width: 20px; height: 20px; }\nbutton { padding: 12px; font: inherit; background: #14408a; color: #fff; border: 0; border-radius: 6px; }\npre { background: #f1f1f4; padding: 12px; border-radius: 6px; white-space: pre-wrap; }',js:`const ALAMAT = 'https://lacikita.test/coba?utm_source=IG&utm_medium=iklan&utm_campaign=kafe-bandung';

function asal(alamat) {
  return { sumber: '?', jenis: '?', kampanye: '?' };
}

const form = document.querySelector('#daftar');
const hasil = document.querySelector('#hasil');

form.addEventListener('submit', (e) => {
  // tahan muat ulang, periksa nomor, lalu tampilkan datanya
});

console.log(asal(ALAMAT));
`},
  cek:[['Label di alamat terbaca, hurufnya kecil',()=>{ const a=asal('https://x.test/coba?utm_source=IG&utm_medium=Iklan&utm_campaign=Kafe-Bandung'); return a.sumber==='ig'&&a.jenis==='iklan'&&a.kampanye==='kafe-bandung'||'Hasilmu: '+JSON.stringify(a); }],['Tanpa label dianggap datang langsung',()=>{ const a=asal('https://x.test/coba'); return a.sumber==='langsung'&&a.jenis==='-'&&a.kampanye==='-'||'Hasilmu: '+JSON.stringify(a); }],['Label yang tidak lengkap tidak merusak',()=>{ const a=asal('https://x.test/?utm_source=Google'); return a.sumber==='google'&&a.jenis==='-'&&a.kampanye==='-'; }],['Nomor kosong ditolak',async t=>{ await t.isi(t.$('[name=kafe]'),'Kopi Uji'); await t.isi(t.$('[name=wa]'),'  '); const ok=await t.kirim(t.$('#daftar')); if (!ok) return 'Halaman dimuat ulang. Tambahkan e.preventDefault().'; const s=t.$('#hasil').textContent; return !/"wa"/.test(s)&&!/Belum ada yang dikirim/.test(s)&&s.trim().length>4||'Kalau nomornya kosong, tulis pesannya di #hasil dan jangan menampilkan data.'; }],['Data tampil lengkap dengan asalnya',async t=>{ await t.isi(t.$('[name=kafe]'),'Kopi Uji'); await t.isi(t.$('[name=wa]'),'081200001111'); await t.kirim(t.$('#daftar')); let d; try { d=JSON.parse(t.$('#hasil').textContent); } catch { return 'Isi #hasil harus JSON. Pakai JSON.stringify(data, null, 2).'; } const k=['kafe','wa','boleh_promosi','sumber','jenis','kampanye'].filter(x=>!(x in d)); return k.length?'Belum ada: '+k.join(', '):d.kafe==='Kopi Uji'&&d.wa==='081200001111'&&d.sumber==='ig'; }],['Kotak promo kosong sejak awal',t=>!t.$('[name=promo]').defaultChecked||'Hapus kata checked di index.html.'],['Izin promo mengikuti pilihan orangnya',async t=>{ const c=t.$('[name=promo]'), a=[]; await t.isi(t.$('[name=wa]'),'0812'); for (const v of [false,true]) { c.checked=v; await t.kirim(t.$('#daftar')); try { a.push(JSON.parse(t.$('#hasil').textContent).boleh_promosi); } catch { return false; } } return a[0]===false&&a[1]===true||'boleh_promosi harus true atau false sesuai form.promo.checked.'; }]],
  bantu:['Selesaikan asal() dulu dan lihat hasilnya di konsol. Formulirnya baru setelah itu.','Tanda || memberi nilai cadangan: q.get(\'utm_source\') || \'langsung\'. Tiga titik di ...asal(ALAMAT) menuangkan ketiga isinya ke dalam data.',"function asal(alamat) {\n  const q = new URL(alamat).searchParams;\n  const ambil = (k, cadangan) => (q.get(k) || cadangan).toLowerCase();\n  return {\n    sumber: ambil('utm_source', 'langsung'),\n    jenis: ambil('utm_medium', '-'),\n    kampanye: ambil('utm_campaign', '-'),\n  };\n}\n\nform.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const wa = form.wa.value.trim();\n  if (!wa) {\n    hasil.textContent = 'Nomor WhatsApp belum diisi.';\n    return;\n  }\n  const data = { kafe: form.kafe.value.trim(), wa,\n    boleh_promosi: form.promo.checked, ...asal(ALAMAT) };\n  hasil.textContent = JSON.stringify(data, null, 2);\n});\n\nindex.html: hapus kata checked."],
  solusi:{js:`const ALAMAT = 'https://lacikita.test/coba?utm_source=IG&utm_medium=iklan&utm_campaign=kafe-bandung';

function asal(alamat) {
  const q = new URL(alamat).searchParams;
  const ambil = (k, cadangan) => (q.get(k) || cadangan).toLowerCase();
  return {
    sumber: ambil('utm_source', 'langsung'),
    jenis: ambil('utm_medium', '-'),
    kampanye: ambil('utm_campaign', '-'),
  };
}

const form = document.querySelector('#daftar');
const hasil = document.querySelector('#hasil');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const wa = form.wa.value.trim();
  if (!wa) {
    hasil.textContent = 'Nomor WhatsApp belum diisi.';
    return;
  }
  const data = { kafe: form.kafe.value.trim(), wa, boleh_promosi: form.promo.checked, ...asal(ALAMAT) };
  hasil.textContent = JSON.stringify(data, null, 2);
});

console.log(asal(ALAMAT));
`,html:`<h1>Coba Lacikita gratis 14 hari</h1>
<form id="daftar">
  <label>Nama kafe <input name="kafe"></label>
  <label>Nomor WhatsApp <input name="wa" inputmode="tel"></label>
  <label class="kotak"><input type="checkbox" name="promo"> Kirimi saya info promo</label>
  <button>Mulai coba</button>
</form>
<pre id="hasil">Belum ada yang dikirim.</pre>
`},
  usai:{inti:'Hari ini ada 9 formulir, dan aku tahu persis asal kesembilannya. Yang mau promo cuma 4, tapi yang 4 itu benar-benar mau.',nyata:'Buat formulir ini sungguhan dengan Google Sheets sebagai tempat datanya, lalu buat tiga tautan UTM berbeda untuk membedakan asalnya.',tanya:['Bagaimana kamu tahu iklan mana yang menghasilkan pelanggan?','Setiap tautan diberi UTM, formulir menyimpannya bersama data orangnya, dan label itu ikut terbawa sampai ia membayar. Sejak awal saya samakan penulisannya, dan izin promosi dicatat terpisah.']}, skill:['JavaScript','Pelacakan kampanye'], porto:{t:'Formulir dengan jejak asal',d:'Membaca UTM, menyatukan penulisan, dan mencatat izin promosi yang diberikan dengan sadar.'} },

{ id:'e5', judul:'Siapa yang ditelepon duluan?', alat:'py', xp:190, uang:350000, menit:14, dari:'tika',
  cerita:'Orang penjualanku masih menelepon urut dari atas. Tadi pagi setengah jam habis untuk mahasiswa skripsi, sementara kafe empat cabang menunggu di baris 80. Oh, dan ada yang marah karena sudah minta berhenti tapi ditelepon lagi.',
  ajar:[
    {j:'Skor: urutan yang bisa dijelaskan',t:'Beri nilai pada tanda yang menunjukkan orangnya cocok dan berminat, lalu urutkan. Mulai dari aturan sederhana, bukan AI. Orang penjualan akan bertanya "kenapa dia duluan?", dan kamu harus bisa menjawab.',kode:'3 cabang atau lebih   +40\n1 atau 2 cabang       +20\nmembuka halaman harga +30\nminta demo            +30'},
    {j:'Satu orang, tiga cara menulis nomor',t:'<code>0812-1111-2222</code>, <code>+62 812 1111 2222</code>, dan <code>6281211112222</code> adalah nomor yang sama. Ambil angkanya saja, lalu ganti <code>0</code> di depan menjadi <code>62</code>. Setelah seragam, orang yang kembar baru bisa ditemukan.',kode:'no = "0812-1111-2222"\nangka = "".join(c for c in no if c.isdigit())\nif angka.startswith("0"):\n    angka = "62" + angka[1:]\nprint(angka)',coba:1},
    {j:'"Berhenti" berlaku untuk orangnya, bukan barisnya',t:'Kalau seseorang mengisi formulir dua kali dan di salah satunya minta berhenti, <b>semua</b> barisnya harus dikeluarkan. Ini kesalahan yang paling sering membuat orang marah.',kode:'data = [("6281", False), ("6282", True), ("6282", False)]\nberhenti = {no for no, stop in data if stop}\nprint([no for no, stop in data if no not in berhenti])',coba:1,tanya:{q:'Teh Sore ada di dua baris. Di baris kedua ia minta berhenti. Baris pertama bagaimana?',o:['Tetap ditelepon, kan tidak minta berhenti','Ikut dikeluarkan','Ditelepon sekali lagi untuk memastikan'],b:1,k:'Tepat. Yang minta berhenti adalah orangnya.'}} ],
  tugas:'Lengkapi <code>rapikan(no)</code>, <code>skor(p)</code> yang mengembalikan <code>{"angka", "alasan"}</code>, dan <code>antrean(prospek)</code>: tanpa orang kembar (pakai baris pertama), tanpa yang minta berhenti, dan diurutkan dari skor tertinggi. Setiap baris berisi <code>nama</code>, <code>wa</code>, <code>skor</code>, dan <code>alasan</code>.',
  langkah:['Di <code>rapikan</code>: ikuti contoh di kartu kedua.','Di <code>skor</code>: mulai dari <code>angka, alasan = 0, []</code>. Setiap aturan yang kena menambah angka <b>dan</b> satu alasan.','Di <code>antrean</code>: kumpulkan dulu nomor yang minta berhenti ke dalam set.','Lalu ulangi prospeknya. Lewati kalau nomornya ada di set itu atau sudah pernah muncul.','Terakhir: <code>sorted(hasil, key=lambda x: -x["skor"])</code>.'],
  awal:`PROSPEK = [
    {"nama": "Andi (skripsi)", "wa": "0813 3333 4444", "cabang": 0, "lihat_harga": False, "minta_demo": False, "berhenti": False},
    {"nama": "Roti Pagi", "wa": "+62 812 5555 6666", "cabang": 1, "lihat_harga": True, "minta_demo": False, "berhenti": False},
    {"nama": "Teh Sore", "wa": "0857-7777-8888", "cabang": 2, "lihat_harga": True, "minta_demo": True, "berhenti": False},
    {"nama": "Kopi Senja", "wa": "0812-1111-2222", "cabang": 4, "lihat_harga": True, "minta_demo": True, "berhenti": False},
    {"nama": "KOPI SENJA", "wa": "6281211112222", "cabang": 4, "lihat_harga": True, "minta_demo": False, "berhenti": False},
    {"nama": "teh sore", "wa": "+6285777778888", "cabang": 2, "lihat_harga": False, "minta_demo": False, "berhenti": True},
]


def rapikan(no):
    return no


def skor(p):
    angka, alasan = 0, []
    return {"angka": angka, "alasan": alasan}


def antrean(prospek):
    hasil = []
    for p in prospek:
        s = skor(p)
        hasil.append({"nama": p["nama"], "wa": p["wa"], "skor": s["angka"], "alasan": s["alasan"]})
    return hasil


for a in antrean(PROSPEK):
    print(a["skor"], a["nama"], "|", ", ".join(a["alasan"]))
`,
  cek:[['Tiga cara menulis menjadi satu nomor',p=>{ for (const n of ['0812-1111-2222','+62 812 1111 2222','6281211112222','(0812) 11112222']) { const v=p.sama('rapikan',[n],'6281211112222'); if (v!==true) return v; } return true; }],['Skor mengikuti aturan',p=>{ const x=(c,h,d)=>p.panggil('skor',{nama:'x',wa:'0',cabang:c,lihat_harga:h,minta_demo:d,berhenti:false}).angka; for (const [a,b] of [[x(4,true,true),100],[x(3,false,false),40],[x(2,true,false),50],[x(1,false,false),20],[x(0,false,true),30],[x(0,false,false),0]]) if (a!==b) return `Ada skor ${a} yang seharusnya ${b}. Periksa batas jumlah cabangnya.`; return true; }],['Setiap angka punya alasan',p=>{ const r=(c,h,d)=>p.panggil('skor',{nama:'x',wa:'0',cabang:c,lihat_harga:h,minta_demo:d,berhenti:false}).alasan; const a=r(4,true,true), b=r(0,false,false); return Array.isArray(a)&&a.length===3&&a.every(x=>typeof x==='string'&&x.length>3)&&b.length===0||'Skor 100 harus punya 3 alasan, dan skor 0 tidak punya alasan.'; }],['Orang yang sama hanya muncul sekali',p=>{ const h=p.panggil('antrean',p.ambil('PROSPEK')).filter(x=>/kopi senja/i.test(x.nama)); return h.length===1&&h[0].nama==='Kopi Senja'||`Kopi Senja muncul ${h.length} kali. Pakai baris yang pertama.`; }],['Yang minta berhenti tidak ditelepon sama sekali',p=>!p.panggil('antrean',p.ambil('PROSPEK')).some(x=>/teh sore/i.test(x.nama))||'Teh Sore sudah minta berhenti di salah satu barisnya.'],['Diurutkan dari yang paling penting',p=>{ const h=p.panggil('antrean',p.ambil('PROSPEK')).map(x=>x.nama).join(', '); return h==='Kopi Senja, Roti Pagi, Andi (skripsi)'||`Urutanmu: ${h}.`; }],['Nomor di antrean sudah seragam',p=>p.panggil('antrean',p.ambil('PROSPEK')).every(x=>/^62\d+$/.test(x.wa))]],
  bantu:['Kerjakan tiga fungsi itu berurutan. Dua pemeriksaan pertama hanya butuh rapikan dan skor.','Di antrean, siapkan dua set: berhenti (dari semua baris) dan sudah (nomor yang pernah muncul).',`def rapikan(no):
    angka = "".join(c for c in no if c.isdigit())
    if angka.startswith("0"):
        angka = "62" + angka[1:]
    return angka


def skor(p):
    angka, alasan = 0, []
    if p["cabang"] >= 3:
        angka += 40
        alasan.append("3 cabang atau lebih")
    elif p["cabang"] >= 1:
        angka += 20
        alasan.append("sudah punya kafe")
    if p["lihat_harga"]:
        angka += 30
        alasan.append("membuka halaman harga")
    if p["minta_demo"]:
        angka += 30
        alasan.append("minta demo")
    return {"angka": angka, "alasan": alasan}


def antrean(prospek):
    berhenti = {rapikan(p["wa"]) for p in prospek if p["berhenti"]}
    sudah = set()
    hasil = []
    for p in prospek:
        no = rapikan(p["wa"])
        if no in berhenti or no in sudah:
            continue
        sudah.add(no)
        s = skor(p)
        hasil.append({"nama": p["nama"], "wa": no, "skor": s["angka"], "alasan": s["alasan"]})
    return sorted(hasil, key=lambda x: -x["skor"])


for a in antrean(PROSPEK):
    print(a["skor"], a["nama"], "|", ", ".join(a["alasan"]))`],
  solusi:null,
  usai:{inti:'Telepon pertama pagi ini langsung ke kafe empat cabang. Mereka kaget dihubungi secepat itu. Siangnya mereka langganan, keempat-empatnya!',nyata:'Setelah sebulan, bandingkan: apakah yang skornya tinggi memang lebih sering membeli? Kalau tidak, aturannya yang diubah.',tanya:['Kenapa memulai dengan aturan sederhana, bukan model AI, untuk menilai prospek?','Karena datanya masih sedikit, aturannya bisa dijelaskan ke tim penjualan, dan mudah diperbaiki. Setelah ada cukup riwayat, barulah model dibandingkan dengan aturan itu sebagai patokan.']}, skill:['Skor prospek','Python'], porto:{t:'Antrean prospek yang bisa dijelaskan',d:'Merapikan nomor, membuang orang kembar, menghormati permintaan berhenti, dan mengurutkan dengan alasan.'} },

{ id:'e6', judul:'AI yang menulis, kamu yang menjaga', alat:'py', xp:220, uang:450000, menit:15, dari:'tika',
  cerita:'Aku coba AI untuk menulis pesan ke calon pelanggan. Bagus sih, sampai ada yang menagih "diskon 70% seumur hidup" yang tidak pernah kujanjikan. AI-nya mengarang! Harus kubatalkan sambil minta maaf.',
  ajar:[
    {j:'Janji yang ditulis AI tetap janjimu',t:'Pelanggan tidak peduli siapa yang mengetik. Karena itu tulisan AI diperlakukan sebagai <b>draf</b>: diperiksa kode dulu, lalu disetujui manusia, baru dikirim.',kode:'data → AI menulis draf → kode memeriksa ─ lolos ─→ manusia menyetujui → kirim\n                              └ gagal → minta tulis ulang (paling banyak 3 kali)'},
    {j:'Apa yang bisa diperiksa kode',t:'Kode tidak bisa menilai apakah pesannya enak dibaca, tetapi bisa memastikan hal yang pasti: namanya benar, faktanya ada, tidak ada janji terlarang, ada cara berhenti, dan tidak kepanjangan.',kode:'pesan = "Halo! Ada DISKON besar hari ini."\nmasalah = []\nif "diskon" in pesan.lower() or "%" in pesan:\n    masalah.append("menjanjikan diskon")\nif "STOP" not in pesan:\n    masalah.append("tidak ada cara berhenti")\nprint(masalah)',coba:1},
    {j:'Mencoba lagi, tetapi ada batasnya',t:'Kalau drafnya gagal, minta sekali lagi. Kalau tiga kali tetap gagal, berhenti dan serahkan ke manusia. Jangan pernah mengirim draf yang gagal dengan alasan "lumayan".',tanya:{q:'Setelah tiga kali, AI masih menjanjikan diskon. Apa yang dilakukan programmu?',o:['Mengirim yang ketiga saja','Mencoba terus sampai berhasil','Menandai supaya ditulis manusia'],b:2,k:'Benar. Satu pesan yang ditulis manusia lebih murah daripada satu janji palsu.'}} ],
  tugas:'Lengkapi <code>periksa(pesan, p)</code> yang mengembalikan daftar masalah, dan <code>siapkan(p)</code> yang meminta draf ke AI <b>paling banyak 3 kali</b>. Kalau lolos, statusnya <code>"menunggu persetujuan"</code>. Kalau tidak, <code>"tulis manual"</code> dengan pesan kosong.',
  langkah:['Di <code>periksa</code>, tulis lima <code>if</code>: <code>p["nama"]</code> tidak ada, <code>p["fakta"]</code> tidak ada, ada kata diskon atau tanda %, tidak ada <code>STOP</code>, dan panjangnya lebih dari 300 huruf.','Kecilkan huruf dengan <code>.lower()</code> sebelum mencari kata diskon.','Di <code>siapkan</code>: <code>for _ in range(3)</code>, minta draf dengan <code>ai.tanya(susun(p))</code>.','Kalau <code>periksa</code> mengembalikan daftar kosong, langsung <code>return</code>.','Setelah perulangan habis, kembalikan status <code>"tulis manual"</code>.'],
  awal:`import ai

PROSPEK = [
    {"nama": "Kopi Senja", "fakta": "baru membuka cabang keempat"},
    {"nama": "Roti Pagi", "fakta": "masih mencatat stok di buku tulis"},
    {"nama": "Kafe Riuh", "fakta": "selalu antre panjang di akhir pekan"},
]


def susun(p):
    return f'''Tulis pesan WhatsApp pendek untuk pemilik kafe.
Nama: {p["nama"]}
Fakta: {p["fakta"]}
Tawaran yang boleh disebut hanya: coba gratis 14 hari.
Akhiri dengan: Balas STOP kalau tidak mau dihubungi lagi.'''


def periksa(pesan, p):
    masalah = []
    return masalah


def siapkan(p):
    pesan = ai.tanya(susun(p))
    return {"nama": p["nama"], "pesan": pesan, "status": "terkirim"}


for p in PROSPEK:
    h = siapkan(p)
    print(h["nama"], "->", h["status"])
    print("  ", h["pesan"])
`,
  modul:aiModul({jawab:(p,k)=>tulisPesan(p,k)}),
  cek:[['Pesan yang benar tidak punya masalah',p=>p.sama('periksa',['Halo Kedai Uji! Kafenya ramai sekali. Mau coba gratis 14 hari? Balas STOP kalau tidak mau.',{nama:'Kedai Uji',fakta:'ramai sekali'}],[])],['Janji diskon ketahuan, apa pun hurufnya',p=>{ for (const t of ['Ada DISKON besar.','Hemat 70% hari ini.','diskon ya']) { const h=p.panggil('periksa',`Halo Kedai Uji! Kafenya ramai sekali. ${t} Balas STOP kalau tidak mau.`,{nama:'Kedai Uji',fakta:'ramai sekali'}); if (h.length!==1) return `"${t}" harus menghasilkan tepat satu masalah. Kamu menemukan ${h.length}.`; } return true; }],['Nama dan fakta harus benar',p=>{ const x={nama:'Kedai Uji',fakta:'ramai sekali'}; return p.panggil('periksa','Halo Kedai Lain! Kafenya ramai sekali. Balas STOP kalau tidak mau.',x).length===1&&p.panggil('periksa','Halo Kedai Uji! Kafenya sepi. Balas STOP kalau tidak mau.',x).length===1; }],['Cara berhenti dan panjang pesan diperiksa',p=>{ const x={nama:'Kedai Uji',fakta:'ramai sekali'}; return p.panggil('periksa','Halo Kedai Uji! Kafenya ramai sekali.',x).length===1&&p.panggil('periksa','Halo Kedai Uji! Kafenya ramai sekali. '+'Bagus. '.repeat(45)+'Balas STOP kalau tidak mau.',x).length===1; }],['Draf yang gagal ditulis ulang',p=>{ p.segar(); const h=p.panggil('siapkan',{nama:'Kopi Senja',fakta:'baru membuka cabang keempat'}); return h.status==='menunggu persetujuan'&&!/70%/.test(h.pesan)||`Kopi Senja berstatus "${h.status}". Draf pertamanya menjanjikan diskon, yang kedua benar.`; }],['Berhenti setelah 3 kali dan menyerahkan ke manusia',p=>{ p.segar(); AI_TIRUAN.panggil=0; const h=p.panggil('siapkan',{nama:'Kafe Riuh',fakta:'selalu antre panjang di akhir pekan'}); return h.status!=='tulis manual'||h.pesan!==''?'Kafe Riuh harus "tulis manual" dengan pesan kosong.':AI_TIRUAN.panggil===3||`AI dipanggil ${AI_TIRUAN.panggil} kali, seharusnya 3.`; }],['Tidak ada yang dikirim tanpa persetujuan',p=>{ p.segar(); return p.ambil('PROSPEK').every(x=>['menunggu persetujuan','tulis manual'].includes(p.panggil('siapkan',x).status)); }]],
  bantu:['Selesaikan periksa dulu. Setiap aturan satu if, dan setiap if menambah satu kalimat ke daftar masalah.','Di siapkan, return di dalam perulangan menghentikannya begitu ada draf yang lolos.',`def periksa(pesan, p):
    masalah = []
    if p["nama"] not in pesan:
        masalah.append("namanya tidak disebut")
    if p["fakta"] not in pesan:
        masalah.append("faktanya tidak disebut")
    if "diskon" in pesan.lower() or "%" in pesan:
        masalah.append("menjanjikan diskon")
    if "STOP" not in pesan:
        masalah.append("tidak ada cara berhenti")
    if len(pesan) > 300:
        masalah.append("terlalu panjang")
    return masalah


def siapkan(p):
    for _ in range(3):
        pesan = ai.tanya(susun(p))
        if not periksa(pesan, p):
            return {"nama": p["nama"], "pesan": pesan, "status": "menunggu persetujuan"}
    return {"nama": p["nama"], "pesan": "", "status": "tulis manual"}


for p in PROSPEK:
    h = siapkan(p)
    print(h["nama"], "->", h["status"])
    print("  ", h["pesan"])`],
  solusi:null,
  usai:{inti:'Pagi ini ada 30 draf menunggu. Kubaca sambil sarapan, dua kuubah, sisanya kusetujui. Tidak ada lagi yang menagih diskon gaib.',nyata:'Coba dengan model sungguhan dan data karanganmu sendiri. Kumpulkan 20 draf, lalu hitung berapa persen yang lolos pemeriksaan. Tulis angkanya di README.',tanya:['Bagaimana memakai AI untuk menulis pesan penjualan dengan aman?','AI hanya menulis draf dari fakta yang saya berikan. Kode memeriksa nama, janji, dan cara berhenti, percobaan ulang dibatasi, dan manusia menyetujui sebelum dikirim. Yang gagal tiga kali ditulis manual.']}, skill:['AI untuk penjualan','Python'], porto:{t:'Penulis pesan dengan pagar',d:'Draf dari AI yang diperiksa kode, dibatasi tiga percobaan, dan menunggu persetujuan manusia.'} },

{ id:'e7', kerja:1, judul:'Uang yang bocor diam-diam', alat:'py', xp:260, uang:0, menit:15, dari:'lead',
  cerita:'Selamat datang di Laju Niaga. Keuangan bilang pendapatan langganan turun, padahal pelanggan bertambah. Data pelanggan ada di satu sistem, tagihannya di sistem lain, dan sudah setahun tidak ada yang mencocokkan. Coba kamu.',
  ajar:[
    {j:'Pendapatan bocor di sambungan antarsistem',t:'Pelanggan baru aktif, tetapi tagihannya lupa dibuat. Harga sudah naik, tagihannya masih lama. Kartunya kedaluwarsa, dan tidak ada yang memberi tahu. Tidak ada galat merah di layar mana pun. Uangnya hanya tidak pernah datang.'},
    {j:'Mencocokkan dua daftar',t:'Ubah satu daftar menjadi dictionary dengan <b>id</b> sebagai kunci. Lalu telusuri daftar lainnya dan ambil pasangannya dengan <code>.get()</code>, yang mengembalikan <code>None</code> kalau tidak ada.',kode:'tagihan = [{"id": 1, "jumlah": 99}, {"id": 3, "jumlah": 50}]\nper_id = {t["id"]: t for t in tagihan}\nfor id in [1, 2, 3]:\n    print(id, per_id.get(id))',coba:1},
    {j:'Yang merugikan pelanggan didahulukan',t:'Kamu juga akan menemukan kesalahan ke arah sebaliknya: orang yang sudah berhenti tetapi <b>masih ditagih dan membayar</b>. Itu bukan pendapatan, itu utang. Kembalikan sebelum mereka yang menemukannya.',tanya:{q:'Kamu menemukan Rp5 juta yang belum ditagih dan Rp99 ribu yang salah ditagih. Mana yang diurus dulu?',o:['Rp5 juta, lebih besar','Rp99 ribu, karena itu uang orang lain','Keduanya didiamkan'],b:1,k:'Tepat. Jumlahnya kecil, tetapi kepercayaannya tidak.'}} ],
  tugas:'Lengkapi <code>cocokkan(pelanggan, tagihan)</code> yang mengembalikan daftar <code>{"id", "jenis", "nilai"}</code>, satu temuan per pelanggan. Taruh <code>"kembalikan"</code> paling atas, lalu sisanya dari nilai terbesar. Lengkapi juga <code>bocor(temuan)</code>: total rupiah yang hilang, <b>tidak termasuk</b> yang harus dikembalikan.',
  langkah:['Buat <code>per_id = {t["id"]: t for t in tagihan}</code>.','Pelanggan <b>berhenti</b>: kalau tagihannya ada dan lunas, jenisnya <code>"kembalikan"</code> senilai tagihannya.','Pelanggan <b>aktif</b>, periksa berurutan: tidak ada tagihan → <code>"belum ditagih"</code> senilai harga. Belum lunas → <code>"gagal bayar"</code> senilai tagihannya. Kurang dari harga → <code>"kurang tagih"</code> senilai selisihnya.','Urutkan: <code>key=lambda x: (x["jenis"] != "kembalikan", -x["nilai"])</code>.','Di <code>bocor</code>: jumlahkan nilai yang jenisnya bukan <code>"kembalikan"</code>.'],
  awal:`PELANGGAN = [
    {"id": 101, "status": "aktif", "harga": 99000},
    {"id": 102, "status": "aktif", "harga": 297000},
    {"id": 103, "status": "berhenti", "harga": 99000},
    {"id": 104, "status": "aktif", "harga": 99000},
    {"id": 105, "status": "aktif", "harga": 198000},
    {"id": 106, "status": "berhenti", "harga": 99000},
]

TAGIHAN = [
    {"id": 101, "jumlah": 99000, "lunas": True},
    {"id": 103, "jumlah": 99000, "lunas": True},
    {"id": 104, "jumlah": 79000, "lunas": True},
    {"id": 105, "jumlah": 198000, "lunas": False},
]


def cocokkan(pelanggan, tagihan):
    return []


def bocor(temuan):
    return 0


hasil = cocokkan(PELANGGAN, TAGIHAN)
for t in hasil:
    print(t["id"], t["jenis"], t["nilai"])
print("Bocor per bulan: Rp", bocor(hasil))
`,
  cek:[['Pelanggan yang belum ditagih ditemukan',p=>p.sama('cocokkan',[[{id:1,status:'aktif',harga:50}],[]],[{id:1,jenis:'belum ditagih',nilai:50}])],['Harga lama dan kartu yang gagal ditemukan',p=>{ const a=p.sama('cocokkan',[[{id:1,status:'aktif',harga:50}],[{id:1,jumlah:30,lunas:true}]],[{id:1,jenis:'kurang tagih',nilai:20}]); return a===true?p.sama('cocokkan',[[{id:1,status:'aktif',harga:50}],[{id:1,jumlah:50,lunas:false}]],[{id:1,jenis:'gagal bayar',nilai:50}]):a; }],['Yang sudah berhenti tetapi ditagih dikembalikan',p=>p.sama('cocokkan',[[{id:9,status:'berhenti',harga:50},{id:8,status:'berhenti',harga:50}],[{id:9,jumlah:50,lunas:true}]],[{id:9,jenis:'kembalikan',nilai:50}])],['Pelanggan yang beres tidak dilaporkan',p=>p.sama('cocokkan',[[{id:1,status:'aktif',harga:50}],[{id:1,jumlah:50,lunas:true}]],[])],['Urutannya benar',p=>{ const h=p.panggil('cocokkan',p.ambil('PELANGGAN'),p.ambil('TAGIHAN')).map(x=>x.id).join(', '); return h==='103, 102, 105, 104'||`Urutanmu: ${h||'kosong'}. Seharusnya yang dikembalikan dulu, lalu dari nilai terbesar.`; }],['Totalnya tidak menghitung uang orang lain',p=>{ const h=p.panggil('bocor',p.panggil('cocokkan',p.ambil('PELANGGAN'),p.ambil('TAGIHAN'))); return h===515000||`Hasilmu ${h}, seharusnya 515000.`; }]],
  tanya:[{q:'Pelanggan 105 gagal bayar karena kartunya kedaluwarsa. Pesan pertama yang paling tepat?',o:['"Akun Anda kami matikan hari ini."','"Pembayaran terakhir gagal, sepertinya kartunya kedaluwarsa. Ini tautan untuk memperbaruinya. Aplikasinya tetap jalan seminggu ini."','Tidak perlu diberi tahu, langsung ditagih lagi tiap jam'],b:1,k:'Kebanyakan gagal bayar bukan karena tidak mau. Beri tahu sebabnya, beri jalan keluar, dan jangan mematikan kasir orang di tengah hari kerja.'}],
  bantu:['Tulis cabang berhenti dulu, lalu continue. Setelah itu tinggal pelanggan aktif.','Kalau urutannya masih salah, ingat: False lebih kecil dari True, jadi x["jenis"] != "kembalikan" menaruh yang dikembalikan di depan.',`def cocokkan(pelanggan, tagihan):
    per_id = {t["id"]: t for t in tagihan}
    hasil = []

    def catat(p, jenis, nilai):
        hasil.append({"id": p["id"], "jenis": jenis, "nilai": nilai})

    for p in pelanggan:
        t = per_id.get(p["id"])
        if p["status"] == "berhenti":
            if t and t["lunas"]:
                catat(p, "kembalikan", t["jumlah"])
            continue
        if t is None:
            catat(p, "belum ditagih", p["harga"])
        elif not t["lunas"]:
            catat(p, "gagal bayar", t["jumlah"])
        elif t["jumlah"] < p["harga"]:
            catat(p, "kurang tagih", p["harga"] - t["jumlah"])
    return sorted(hasil, key=lambda x: (x["jenis"] != "kembalikan", -x["nilai"]))


def bocor(temuan):
    return sum(t["nilai"] for t in temuan if t["jenis"] != "kembalikan")


hasil = cocokkan(PELANGGAN, TAGIHAN)
for t in hasil:
    print(t["id"], t["jenis"], t["nilai"])
print("Bocor per bulan: Rp", bocor(hasil))`],
  solusi:null,
  usai:{inti:'Kujalankan ke seluruh data. Ada Rp38 juta per bulan yang tidak pernah ditagih. Dan sebelas orang yang uangnya kita kembalikan hari ini juga, lengkap dengan permintaan maaf.',nyata:'Buat pencocokan yang sama untuk kas organisasi atau warung keluarga: daftar anggota melawan daftar pembayaran.',tanya:['Apa itu revenue leakage dan bagaimana mencarinya?','Pendapatan yang seharusnya diterima tetapi hilang karena sistem tidak cocok. Saya cocokkan data pelanggan dengan tagihan berdasarkan id, kelompokkan jenis kesalahannya, dahulukan yang merugikan pelanggan, lalu jalankan otomatis setiap hari.']}, skill:['Rekonsiliasi','Python'], porto:{t:'Pencari pendapatan yang bocor',d:'Mencocokkan pelanggan dan tagihan, menemukan empat jenis kesalahan, dan mendahulukan uang yang harus dikembalikan.'} },

{ id:'e8', kerja:1, judul:'Mesin penjualan yang tidak menyebalkan', alat:'rancang', xp:290, uang:0, menit:14, dari:'lead',
  cerita:'Direktur penjualan ingin agen AI yang mengirim ribuan pesan sendiri. Bulan lalu cara itu membuat alamat surel kita masuk daftar spam. Rancang yang benar-benar menghasilkan janji temu, tanpa membuat orang membenci kita.',
  ajar:[
    {j:'Spam bukan soal niat, tetapi soal angka',t:'Penyedia surel menghitung berapa persen penerima yang menekan "laporkan spam". Google menyarankan angkanya <b>di bawah 0,1 persen</b>, dan jangan sampai menyentuh <b>0,3 persen</b>. Kalau terlewati, pesan ke pelanggan setia pun ikut masuk folder spam.'},
    {j:'Sinyal minat lebih berharga daripada jumlah',t:'Seribu orang asing kalah oleh tiga puluh orang yang baru saja membuka halaman hargamu. Yang pertama terganggu. Yang kedua sudah berpikir tentangmu.',tanya:{q:'Mana yang lebih mungkin menghasilkan janji temu?',o:['5.000 nomor dari penjual data','40 orang yang mengisi formulir minggu ini','Semua pengikut Instagram'],b:1,k:'Benar. Mereka sudah mengangkat tangan.'}},
    {j:'Pilih siapa yang memegang tombol kirim',t:'Agen AI yang mengirim sendiri memang cepat. Tetapi saat ia salah, kesalahannya ikut cepat. Papan ini menguji rancanganmu di bulan biasa <b>dan</b> di hari ketika AI mengarang diskon.'} ],
  tugas:'Rancang supaya menghasilkan minimal <b>20 janji temu</b> per bulan, laporan spam paling banyak <b>0,3%</b>, dan biaya paling banyak <b>Rp9 juta</b>. Saat AI mengarang diskon, paling banyak <b>5 pesan</b> yang terlanjur terkirim.',
  langkah:['Jalankan rancangan awal. Baca apa yang terjadi pada laporan spamnya.','Perbaiki sumber orangnya lebih dulu.','Atur laju kirim dan pengamannya sampai spamnya turun.','Terakhir, tentukan siapa yang memegang tombol kirim.'],
  rancang:{awal:[0,2,0,0],
    slot:[{id:'sumber',n:'Siapa yang dihubungi',d:'Dari mana daftar orangnya?',o:[{n:'Membeli 10.000 kontak',t:'Orang yang belum pernah mendengar namamu.'},{n:'Formulir dan sinyal minat',t:'Mereka yang mendaftar, membuka halaman harga, atau minta demo.'},{n:'Menunggu ditelepon',t:'Tidak menghubungi siapa pun lebih dulu.'}]},{id:'tulis',n:'Siapa yang menulis',d:'Bagaimana pesannya dibuat?',o:[{n:'Templat yang sama untuk semua',t:'"Yth. Bapak/Ibu pemilik usaha,"'},{n:'AI menulis, manusia menyetujui',t:'Draf dari fakta tiap orang, dibaca sebelum dikirim.'},{n:'Agen AI menulis dan mengirim sendiri',t:'Tidak ada yang membaca lebih dulu.'}]},{id:'laju',n:'Laju kirim',d:'Seberapa cepat pesannya keluar?',o:[{n:'Semuanya sekaligus',t:'Selesai dalam satu jam.'},{n:'30 per hari, berhenti kalau dibalas',t:'Setelah dibalas, percakapan diambil manusia.'},{n:'5 per hari',t:'Sangat hati-hati.'}]},{id:'jaga',n:'Pengaman',d:'Apa yang mencegah kesalahan berulang?',o:[{n:'Tidak ada',t:'Percaya pada sistemnya.'},{n:'Daftar berhenti dan rem otomatis',t:'Yang minta berhenti tidak dihubungi lagi. Kirimannya berhenti kalau keluhan naik.'},{n:'Direktur menyetujui setiap pesan',t:'Satu per satu.'}]}],
    skenario:[{n:'Bulan biasa',d:'Tim penjualan berisi tiga orang.'},{n:'AI mengarang diskon',d:'Setelah pembaruan model, drafnya mulai menjanjikan diskon 70 persen.'}],
    ukur:[{id:'temu',n:'Janji temu',min:1,sat:'per bulan',batas:[20,null],maks:45},{id:'spam',n:'Laporan spam',sat:'persen',batas:[.3,null],maks:3},{id:'biaya',n:'Biaya per bulan',sat:'juta',batas:[9,null],maks:16},{id:'palsu',n:'Janji palsu yang terkirim',sat:'pesan',batas:[null,5],maks:900}],
    hitung({sumber:s,tulis:w,laju:l,jaga:j},i){ const temu=[14,34,9][s]*[.55,1,1.1][w]*[.7,1,.45][l]*[1,1,.4][j], spam=[2.1,.08,.02][s]+[.15,0,.1][w]+[.5,0,0][l]+[.35,0,0][j], biaya=[6,2,0][s]+[.5,2.5,3][w]+[0,.5,.5][l]+[0,1,4][j], palsu=w===2?[s===0?900:300,30,5][l]*[1,.4,0][j]:0, k=[], x=new Set();
      if (i===0) { k.push(JG('Banyak yang membalas "dari mana dapat nomor saya?", lalu menekan tombol laporkan.','Orangnya sudah mengenal namamu, jadi pesannya terasa seperti balasan.','Yang menelepon memang berminat, tetapi jumlahnya sedikit.')[s]); if (w===0) k.push('Templatnya terbaca seperti brosur. Sebagian besar tidak dibalas.'); if (l===0) k.push('Ratusan pesan keluar dalam satu jam. Penyedia surel langsung curiga.'); if (l===2) k.push('Peminat hari Senin baru dihubungi hari Kamis.'); if (j===0) k.push('Orang yang sudah minta berhenti menerima pesan ketiga.'); if (j===2) k.push('Pesan menumpuk di meja direktur, dan ia sedang dinas ke luar kota.'); if (s===1&&w===1&&l===1&&j===1) k.push('Setiap balasan langsung diambil manusia, selagi orangnya masih ingat.');
        if (temu<20) { if (s!==1) x.add('sumber'); if (w===0) x.add('tulis'); if (l!==1) x.add('laju'); if (j===2) x.add('jaga'); } if (spam>.3) { if (s===0) x.add('sumber'); if (l===0) x.add('laju'); if (j===0) x.add('jaga'); } if (biaya>9) x.add(s===0?'sumber':'jaga'); }
      else { if (w===2) k.push(palsu>5?'Agennya mengirim janji diskon ke '+Math.round(palsu)+' orang sebelum ada yang sadar.':'Agennya sempat menjanjikan diskon, tetapi kirimannya sangat sedikit.'); if (w===1) k.push('Draf pertama yang aneh langsung terlihat saat dibaca. Tidak ada yang terkirim.'); if (w===0) k.push('Templat tidak memakai AI, jadi tidak ada yang berubah.'); if (w===2&&j===1) k.push('Rem otomatis menahannya, tetapi baru setelah keluhan pertama masuk.'); if (palsu>5) x.add('tulis'); }
      return {temu,spam,biaya,palsu,kata:k,macet:[...x]}; },
    peta:q=>[[{i:'sumber',n:['10.000 kontak dibeli','Formulir + sinyal minat','Menunggu ditelepon'][q.sumber],j:'data'},{i:'tulis',n:['Templat sama','AI menulis, manusia setuju','Agen AI kirim sendiri'][q.tulis],j:q.tulis?'ai':undefined},{i:'laju',n:['Sekaligus','30 per hari','5 per hari'][q.laju]},{n:'Calon pelanggan',j:'orang'}],[{n:'Kalau ada yang salah'},{i:'jaga',n:['Tanpa pengaman','Daftar berhenti + rem','Direktur menyetujui'][q.jaga]},{n:'Tim penjualan',j:'orang'}]],
    alasan:['Hanya menghubungi orang yang sudah menunjukkan minat, sehingga laporan spamnya di bawah 0,1 persen.','AI menulis drafnya, tetapi manusia yang memegang tombol kirim. Janji palsu berhenti di meja kita.','Tiga puluh pesan sehari cukup untuk tiga orang penjualan, dan berhenti begitu ada balasan.','Daftar berhenti dan rem otomatis mencegah satu kesalahan menjadi seribu.'] },
  bantu:['Membeli kontak selalu gagal di laporan spam, apa pun pengamannya.','Agen yang mengirim sendiri terlihat paling baik di bulan biasa. Lihat apa yang terjadi di keadaan kedua.','Siapa yang dihubungi → Formulir dan sinyal minat\nSiapa yang menulis   → AI menulis, manusia menyetujui\nLaju kirim           → 30 per hari, berhenti kalau dibalas\nPengaman             → Daftar berhenti dan rem otomatis'],
  usai:{inti:'Bulan ini 34 janji temu dari 600 pesan. Bulan lalu 11 dari 10.000. Direktur penjualan sekarang ingin menaruh grafikmu di ruang rapat. Masa percobaanmu selesai.',nyata:'Baca panduan pengirim surel dari Google, terutama bagian tentang laporan spam dan tombol berhenti langganan sekali klik.',tanya:['Atasanmu ingin agen AI mengirim ribuan pesan penjualan otomatis. Apa jawabanmu?','Saya tunjukkan angkanya: orang yang sudah berminat menghasilkan lebih banyak janji temu daripada daftar yang dibeli, dan laporan spam merusak semua surel perusahaan. Usul saya, AI menulis draf, manusia menyetujui, lajunya dibatasi, dan ada rem otomatis. Setelah terbukti aman, porsi otomatisnya dinaikkan perlahan.']}, skill:['Arsitektur penjualan','AI untuk penjualan'], porto:{t:'Rancangan mesin penjualan tanpa spam',d:'Sinyal minat, draf AI dengan persetujuan manusia, laju terbatas, dan rem otomatis.'} }
]);
isiSolusi('gtm');
}
