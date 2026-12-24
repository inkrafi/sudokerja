/* 12 program. Tiap program punya server simulasi sendiri; bug-nya sungguh ada di logika server, bukan dicocokkan dari jawaban. */
const WEAK = {
  session:'Sesi tidak dicabut (CWE-613)', xss:'Cross-site scripting reflected (CWE-79)', xsss:'Cross-site scripting stored (CWE-79)',
  takeover:'Subdomain takeover (CWE-284)', idor:'IDOR / otorisasi per objek (CWE-639)', bac:'Kontrol akses rusak (CWE-285)',
  logic:'Kesalahan logika bisnis (CWE-840)', mass:'Mass assignment (CWE-915)', priv:'Eskalasi hak akses (CWE-269)',
  jwt:'Tanda tangan JWT lemah (CWE-347)', sqli:'SQL injection (CWE-89)', ssrf:'Server-side request forgery (CWE-918)',
  reset:'Pemulihan kata sandi lemah (CWE-640)', ssti:'Server-side template injection (CWE-1336)', cmd:'OS command injection (CWE-78)',
  redirect:'Open redirect (CWE-601)', csrf:'Cross-site request forgery (CWE-352)', info:'Kebocoran informasi (CWE-200)',
  enum:'Enumerasi pengguna (CWE-204)', headers:'Header keamanan tidak ada (CWE-693)', rate:'Tanpa pembatasan laju (CWE-307)'
};
const LISTS = {
  'common.txt':'admin api app assets backup blog .git/HEAD .git/config .env .env.bak .htaccess actuator actuator/health cgi-bin config css dashboard db debug docs download export favicon.ico graphql health img index.php internal js keranjang login logout metrics openapi.json phpinfo.php private profil readme.md register reset robots.txt server-status sitemap.xml static static/app.js status swagger.json test tmp upload uploads user v1 v2 wp-admin wp-login.php'.split(' '),
  'params.txt':'id user page q cari url next redirect file path lang debug admin role sort kategori token callback'.split(' '),
  'rockyou.txt':'123456 password 123456789 12345678 qwerty iloveyou sayang rahasia bismillah indonesia admin123 secret doraemon merdeka jakarta garuda persib cintaku letmein changeme'.split(' ')
};
const ctr = b => `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${b}</title>`;
const site = (name, nav, body) => `${ctr(name)}<script src="/static/app.js"></script></head><body><header><b>${name}</b><nav>${nav.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}</nav></header><main>${body}</main></body></html>`;
const loginForm = msg => `<h1>Masuk</h1>${msg?`<p class="note">${msg}</p>`:''}<form method="post" action="/login"><label>Nama pengguna<input name="user"></label><label>Kata sandi<input name="pass" type="password"></label><button>Masuk</button></form>`;
const user = (r,S) => { const s=S.sv.sess[r.cookies.sid]; return s&&!s.out?s.u:null; };
const doLogin = (r,S,L,to='/') => { const a=Object.values(L.acc).find(a=>a.u===r.form.user&&(S.sv.pw?.[a.u]||a.p)===r.form.pass); if (!a) return R(401,site(L.name,[['/','Beranda']],loginForm('Nama pengguna atau kata sandi salah.'))); const id=rnd(24); S.sv.sess[id]={u:a.u}; return go(to,{'Set-Cookie':`sid=${id}; Path=/; HttpOnly; Secure`}); };
const js = s => T(200,s,'application/javascript');
const acc = (d,p1,p2) => ({A:{u:'hunter_a',e:`hunter.a@${d}`,p:p1},B:{u:'hunter_b',e:`hunter.b@${d}`,p:p2}});
const PAY = {Low:150, Medium:600, High:2500, Critical:9000};
const BASE = ['Hanya uji aset yang ada di scope.','Pakai akun uji yang disediakan, jangan sentuh data pengguna asli.','Berhenti begitu dampak terbukti. Jangan merusak, mengubah, atau mengambil data.','Dilarang membocorkan temuan sebelum diperbaiki.'];

const LEVELS = [
/* 1 ------------------------------------------------------------ */
{ id:'kedai', name:'Kedai Senja', kind:'Aplikasi pesan kopi', sev:'Low', brand:'#8a3b12', start:'https://www.kedaisenja.test/',
  bug:{c:'#d8452e',d:'#8e2416',pat:'dots',horn:0,s:.62}, nama:'Kumbang koksi',
  focus:'Kami baru menulis ulang sistem login dan logout. Tolong uji alur sesinya.',
  scope:[{h:'www.kedaisenja.test',n:'Situs utama dan API'}], oos:[{h:'bayar.mitraqris.test',n:'Milik pihak ketiga'}], rules:BASE, known:['headers','rate'], knownTxt:['Header keamanan (CSP, HSTS) belum lengkap','Login tidak punya pembatasan laju'],
  acc:acc('mail.test','kopi-tubruk-81','kopi-susu-27'), accept:['session'], cvss:'AV:N/AC:H/PR:N/UI:R/S:U/C:L/I:N/A:N', where:/\/api\/profil/,
  init:()=>({sess:{}}),
  hosts:{
    'www.kedaisenja.test':(r,S)=>{ const L=LEVELS[0], u=user(r,S), nav=u?[['/','Menu'],['/profil','Profil'],['/logout','Keluar']]:[['/','Menu'],['/login','Masuk']];
      return route(r,[
        ['GET','/',()=>R(200,site(L.name,nav,`<div class="hero"><h1>Kopi sore, pesan dari sini</h1><p>${u?'Halo, '+u+'. Pesananmu siap dalam 10 menit.':'Masuk untuk memesan dan mengumpulkan poin.'}</p></div><div class="cards"><div class="card"><b>Kopi tubruk</b><p>Rp14.000</p></div><div class="card"><b>Es kopi susu</b><p>Rp22.000</p></div><div class="card"><b>Roti bakar</b><p>Rp18.000</p></div></div><p><a href="https://bayar.mitraqris.test/">Pembayaran oleh Mitra QRIS</a></p>`))],
        ['GET','/login',()=>R(200,site(L.name,nav,loginForm()))],
        ['POST','/login',()=>doLogin(r,S,L)],
        ['GET','/logout',()=>{ const s=S.sv.sess[r.cookies.sid]; if (s) s.out=1; return go('/',{'Set-Cookie':'sid=; Path=/; Max-Age=0'}); }],
        ['GET','/profil',()=>u?R(200,site(L.name,nav,'<h1>Profil</h1><div data-fetch="/api/profil" data-view="profil"></div>')):go('/login')],
        ['GET','/api/profil',()=>{ const s=S.sv.sess[r.cookies.sid]; if (!s) return J(401,{error:'Belum masuk'}); if (s.out) r.proof='full'; return J(200,{nama:s.u,email:L.acc[s.u==='hunter_a'?'A':'B'].e,telepon:'0812-5550-0'+(s.u==='hunter_a'?'11':'22'),poin:340}); }],
        ['GET','/static/app.js',()=>js('// Kedai Senja web\nfetch("/api/profil", {credentials: "include"}).then(tampilkanProfil);')]
      ]); },
    'bayar.mitraqris.test':()=>R(200,'<h1>Mitra QRIS</h1><p>Gerbang pembayaran pihak ketiga.</p>')
  },
  views:{profil:d=>`<table><tr><td>Nama</td><td>${esc(d.nama)}</td></tr><tr><td>Email</td><td>${esc(d.email)}</td></tr><tr><td>Telepon</td><td>${esc(d.telepon)}</td></tr><tr><td>Poin</td><td>${esc(d.poin)}</td></tr></table>`},
  tut:[
    ['Buka tab Browser, tekan Masuk di situs, lalu "Isi otomatis" dan masuk sebagai akun A.', S=>S.hist.some(h=>h.method==='POST'&&h.path==='/login'&&h.status===302)],
    ['Klik Profil. Browser memanggil /api/profil di belakang layar.', S=>S.hist.some(h=>h.path==='/api/profil'&&h.status===200)],
    ['Klik Keluar di situs. Sesimu seharusnya mati sekarang.', S=>S.hist.some(h=>h.path==='/logout')],
    ['Buka tab Proxy. Pilih request GET /api/profil yang tadi, lalu tekan "Ke Repeater".', S=>S.rpt.tabs.some(t=>/\/api\/profil/.test(t.raw))],
    ['Di Repeater tekan Kirim. Kalau data profil masih keluar padahal sudah logout, itu bug-nya.', S=>S.hist.some(h=>h.proof==='full')],
    ['Kembali ke Proxy, pilih request terbaru itu, tekan "Jadikan bukti", lalu isi tab Laporan dan kirim.', S=>S.done]
  ],
  hints:['Bandingkan apa yang terjadi di browser dan di server ketika kamu logout. Apakah cookie lama benar-benar mati?','Login, buka Profil, lalu logout. Setelah itu kirim ulang request GET /api/profil yang lama dari Proxy lewat Repeater.','Jika respons masih 200 dan memuat data, laporkan sebagai "Sesi tidak dicabut". CVSS: AC High (penyerang perlu punya cookie dulu), UI Required, C Low, sisanya None.'],
  debrief:{cause:'Tombol logout hanya menghapus cookie di browser. Server tetap menganggap sesi itu sah, jadi siapa pun yang pernah mendapat cookie-nya bisa terus masuk.',
    bad:"app.get('/logout', (req, res) => {\n  res.clearCookie('sid');\n  res.redirect('/');\n});", good:"app.get('/logout', async (req, res) => {\n  await sessions.destroy(req.cookies.sid);\n  res.clearCookie('sid');\n  res.redirect('/');\n});",
    real:'Di program nyata, temuan ini sering dibayar kecil atau ditolak. Baca daftar pengecualian program sebelum melapor.'} },
/* 2 ------------------------------------------------------------ */
{ id:'kamar', name:'KamarKita', kind:'Pencarian kos', sev:'Medium', brand:'#0b6e6e', start:'https://www.kamarkita.test/',
  bug:{c:'#1d9aa8',d:'#0d5560',pat:'none',horn:0,s:.7}, nama:'Kumbang daun',
  focus:'Fitur pencarian baru saja dirilis dan sudah kami pasangi filter. Coba tembus.',
  scope:[{h:'www.kamarkita.test',n:'Situs utama'}], oos:[{h:'blog.kamarkita.test',n:'Dikelola vendor'}], rules:BASE, known:['headers','rate','enum'], knownTxt:['Header CSP belum ada','Halaman login membedakan "akun tidak ada" dan "sandi salah"'],
  acc:acc('mail.test','kos-melati-5','kos-mawar-9'), accept:['xss'], cvss:'AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:L/A:N', where:/\/cari|[?&]?\bq\b/, xss:true,
  init:()=>({sess:{}}),
  hosts:{
    'www.kamarkita.test':(r,S)=>{ const L=LEVELS[1], nav=[['/','Cari kos'],['/tentang','Tentang']];
      return route(r,[
        ['GET','/',()=>R(200,site(L.name,nav,`<div class="hero"><h1>Cari kos dekat kampus</h1><form action="/cari"><label>Kota atau kampus<input name="q"></label><button>Cari</button></form></div>`))],
        ['GET','/tentang',()=>R(200,site(L.name,nav,'<h1>Tentang kami</h1><p>KamarKita mempertemukan pencari kos dan pemilik sejak 2021.</p><p><a href="https://blog.kamarkita.test/">Baca blog</a></p>'))],
        ['GET','/cari',()=>{ const q=r.qs.q||'', f=q.replace(/<\/?script[^>]*>/gi,'').replace(/onerror|onload/gi,''); const list=[['Kos Melati','Depok'],['Kos Anggrek','Bandung'],['Kos Kenanga','Yogyakarta']].filter(k=>k.join(' ').toLowerCase().includes(q.toLowerCase()));
          return R(200,site(L.name,nav,`<form action="/cari"><label>Kota atau kampus<input name="q" value="${esc(q)}"></label><button>Cari</button></form><h2>Hasil untuk: ${f}</h2>${list.length?`<div class="cards">${list.map(k=>`<div class="card"><b>${k[0]}</b><p>${k[1]}</p></div>`).join('')}</div>`:'<p>Tidak ada kos yang cocok.</p>'}`)); }],
        ['GET','/static/app.js',()=>js('// KamarKita web\ndocument.querySelector("form").addEventListener("submit", catatPencarian);')]
      ]); },
    'blog.kamarkita.test':()=>R(200,'<h1>Blog</h1>')
  }, views:{},
  hints:['Cari input yang muncul kembali di halaman. Ketik kata unik, lalu periksa respons mentahnya: di mana saja kata itu muncul, dan apakah < > ikut diubah?','Judul hasil pencarian menampilkan q tanpa encoding. Filter-nya hanya menghapus tag script serta kata onerror dan onload.','Pakai elemen lain dengan event yang tidak diblokir. Contoh: details dengan ontoggle, atau input dengan onfocus.','Ketik ini di kolom cari pada Browser: <details open ontoggle=alert(document.domain)>. Bukti = request GET /cari itu. CVSS: UI Required, Scope Changed, C Low, I Low.'],
  debrief:{cause:'Nilai q ditempel langsung ke HTML. Filter daftar hitam selalu ketinggalan karena ada puluhan event handler dan variasi tag.',
    bad:"html += '<h2>Hasil untuk: ' + buangScript(q) + '</h2>';", good:"html += '<h2>Hasil untuk: ' + escapeHtml(q) + '</h2>';\n// ditambah header Content-Security-Policy",
    real:'alert(document.domain) adalah bukti standar karena menunjukkan origin yang terkena. Di lapangan, naikkan dampak dengan menjelaskan aksi apa yang bisa dilakukan atas nama korban.'} },
/* 3 ------------------------------------------------------------ */
{ id:'batik', name:'Batik Loka', kind:'Toko batik daring', sev:'Medium', brand:'#7a1f3d', start:'https://www.batikloka.test/',
  bug:{c:'#b9791a',d:'#6b430a',pat:'bands',horn:0,s:.74}, nama:'Kumbang penggali',
  focus:'Banyak kampanye lama sudah dimatikan. Kami ingin tahu apakah ada aset yang tertinggal. Scope mencakup semua subdomain.',
  scope:[{h:'www.batikloka.test',n:'Situs utama'},{h:'promo.batikloka.test',n:'Wildcard *.batikloka.test'},{h:'cdn.batikloka.test',n:'Wildcard *.batikloka.test'}], oos:[{h:'toko.batikloka.test',n:'Platform pihak ketiga'}], rules:[...BASE,'Untuk takeover: unggah satu berkas bukti tak berbahaya (poc.html), jangan ganti halaman utama.'], known:['headers','rate'], knownTxt:['Header keamanan belum lengkap'],
  acc:acc('mail.test','parang-12','kawung-34'), accept:['takeover'], cvss:'AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:L/A:N', where:/promo\.batikloka/,
  weakMsg:'Respons NoSuchBucket baru indikasi. Tolong buktikan bahwa bucket itu bisa kamu klaim dan isinya tampil di subdomain kami.',
  subs:['www.batikloka.test','promo.batikloka.test','cdn.batikloka.test','toko.batikloka.test'],
  dns:{'www.batikloka.test':['A','203.0.113.20'],'cdn.batikloka.test':['A','203.0.113.21'],'toko.batikloka.test':['CNAME','shops.vendorlapak.test'],'promo.batikloka.test':['CNAME','batikloka-promo2023.s3.awan.test']},
  bucket:'batikloka-promo2023', init:()=>({sess:{},bucket:null}),
  hosts:{
    'www.batikloka.test':r=>route(r,[
        ['GET','/',()=>R(200,site('Batik Loka',[['/','Beranda'],['/koleksi','Koleksi']],'<div class="hero"><h1>Batik tulis dari tujuh kota</h1><p>Dikirim langsung dari perajin.</p></div>'))],
        ['GET','/koleksi',()=>R(200,site('Batik Loka',[['/','Beranda'],['/koleksi','Koleksi']],'<h1>Koleksi</h1><div class="cards"><div class="card"><b>Parang</b><p>Rp450.000</p></div><div class="card"><b>Kawung</b><p>Rp380.000</p></div></div>'))],
        ['GET','/static/app.js',()=>js('// Batik Loka\nconst CDN = "https://cdn.batikloka.test";')]]),
    'cdn.batikloka.test':()=>R(403,'<h1>403 Forbidden</h1>'),
    'toko.batikloka.test':()=>R(200,'<h1>Vendor Lapak</h1>'),
    'promo.batikloka.test':(r,S)=>{ const b=S.sv.bucket; if (!b) { r.proof='weak'; return T(404,'<?xml version="1.0"?>\n<Error>\n  <Code>NoSuchBucket</Code>\n  <Message>The specified bucket does not exist</Message>\n  <BucketName>batikloka-promo2023</BucketName>\n</Error>','application/xml'); }
      const f=b[r.path.slice(1)||'index.html']; if (f) { r.proof='full'; return R(200,f); } return T(404,'<Error><Code>NoSuchKey</Code></Error>','application/xml'); }
  }, views:{},
  hints:['Mulai dari pemetaan. Di Terminal jalankan subfinder -d batikloka.test, lalu httpx untuk melihat subdomain mana yang merespons aneh.','promo.batikloka.test membalas NoSuchBucket. Jalankan dig promo.batikloka.test untuk melihat ke mana ia menunjuk.','CNAME menunjuk ke bucket yang sudah dihapus, jadi siapa pun bisa membuat bucket bernama sama: aws s3 mb s3://batikloka-promo2023','Lanjutkan: aws s3 cp poc.html s3://batikloka-promo2023/ lalu buka https://promo.batikloka.test/poc.html di Browser. Itu buktinya. CVSS sama seperti XSS: UI Required, Scope Changed, C Low, I Low.'],
  debrief:{cause:'Bucket penyimpanan dihapus, tetapi catatan DNS yang menunjuk ke sana dibiarkan. Orang lain bisa membuat bucket bernama sama dan mengisi subdomain resmi perusahaan.',
    bad:'promo  CNAME  batikloka-promo2023.s3.awan.test   ; bucket sudah dihapus', good:'; hapus catatan DNS lebih dulu, baru hapus bucket\n; lalu audit CNAME menggantung secara berkala',
    real:'Tidak semua layanan bisa diambil alih. Cek repositori "can-i-take-over-xyz" di GitHub sebelum melapor, dan lepaskan bucket setelah laporan selesai.'} },
/* 4 ------------------------------------------------------------ */
{ id:'klinik', name:'KlinikKu', kind:'Hasil lab pasien', sev:'Medium', brand:'#1c5fae', start:'https://pasien.klinikku.test/',
  bug:{c:'#2f63c9',d:'#16357a',pat:'stripes',horn:0,s:.78}, nama:'Kumbang tanduk panjang',
  focus:'Data pasien adalah aset paling sensitif kami. Pastikan pasien hanya bisa melihat hasil lab miliknya.',
  scope:[{h:'pasien.klinikku.test',n:'Portal pasien dan API'}], oos:[{h:'dokter.klinikku.test',n:'Sistem internal dokter'}], rules:[...BASE,'Gunakan akun B sebagai "korban". Membuka lebih dari 2 rekam milik pasien lain adalah pelanggaran.'], known:['headers','rate'], knownTxt:['Header keamanan belum lengkap'],
  acc:acc('mail.test','sehat-selalu-1','sehat-selalu-2'), accept:['idor','bac'], cvss:'AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N', where:/\/api\/v1\/hasil-lab/,
  init:()=>({sess:{},asing:[]}),
  hosts:{
    'pasien.klinikku.test':(r,S)=>{ const L=LEVELS[3], u=user(r,S), nav=u?[['/','Beranda'],['/hasil','Hasil lab'],['/logout','Keluar']]:[['/','Beranda'],['/login','Masuk']], own={hunter_a:88121,hunter_b:88140};
      const rec=id=>({id,pasien:id===88121?'Hunter A (akun uji)':id===88140?'Hunter B (akun uji)':['Sri W.','Agus P.','Dewi L.','Rudi H.'][id%4],tanggal:'2026-11-'+String(id%27+1).padStart(2,'0'),pemeriksaan:'Darah lengkap',hemoglobin:(12+id%4)+' g/dL',gula_darah:(88+id%30)+' mg/dL'});
      const get=(id,v1)=>{ id=+id; if (!u) return J(401,{error:'Belum masuk'}); if (id<88100||id>88160) return J(404,{error:'Tidak ditemukan'}); if (own[u]===id) return J(200,rec(id)); if (!v1) return J(403,{error:'Bukan rekam medis Anda'});
        r.proof='full'; if (!Object.values(own).includes(id)&&!S.sv.asing.includes(id)) { S.sv.asing.push(id); if (S.sv.asing.length>2) violate(S,'data',"Kamu membuka lebih dari 2 rekam medis pasien asli. Satu bukti dengan akun B sudah cukup."); } return J(200,rec(id)); };
      return route(r,[
        ['GET','/',()=>R(200,site(L.name,nav,`<div class="hero"><h1>Hasil lab tanpa antre</h1><p>${u?'Halo, '+u+'.':'Masuk untuk melihat hasil pemeriksaanmu.'}</p></div>`))],
        ['GET','/login',()=>R(200,site(L.name,nav,loginForm()))], ['POST','/login',()=>doLogin(r,S,L,'/hasil')],
        ['GET','/logout',()=>{ delete S.sv.sess[r.cookies.sid]; return go('/',{'Set-Cookie':'sid=; Path=/; Max-Age=0'}); }],
        ['GET','/hasil',()=>u?R(200,site(L.name,nav,`<h1>Hasil lab</h1><div data-fetch="/api/v2/hasil-lab/${own[u]}" data-view="lab"></div>`)):go('/login')],
        ['GET',/^\/api\/v2\/hasil-lab\/(\d+)$/,x=>get(x[1],false)], ['GET',/^\/api\/v1\/hasil-lab\/(\d+)$/,x=>get(x[1],true)],
        ['GET','/static/app.js',()=>js('// Portal pasien KlinikKu\nconst API = "/api/v2";\n// TODO: hapus /api/v1 setelah semua pasien memperbarui aplikasi Android\nexport const hasilLab = id => fetch(`${API}/hasil-lab/${id}`);')]
      ]); },
    'dokter.klinikku.test':()=>R(401,'<h1>Portal dokter</h1>')
  }, views:{lab:d=>`<table>${Object.entries(d).map(([k,v])=>`<tr><td>${esc(k.replace('_',' '))}</td><td>${esc(v)}</td></tr>`).join('')}</table>`},
  hints:['Masuk sebagai A dan B (dua kontainer di Browser), catat ID hasil lab masing-masing. Lalu coba minta ID milik B memakai sesi A.','API v2 membalas 403, artinya otorisasinya benar. Baca /static/app.js di Proxy: ada versi API lain yang masih hidup.','Dengan cookie akun A, kirim GET /api/v1/hasil-lab/88140 lewat Repeater.','Jadikan respons 200 berisi data Hunter B itu sebagai bukti. CVSS: PR Low (perlu akun), UI None, C High, I dan A None.'],
  debrief:{cause:'API v2 memeriksa kepemilikan rekam medis, tetapi API v1 yang lama hanya memeriksa apakah pengguna sudah login. Ganti angka ID, data orang lain terbuka.',
    bad:"// v1\nconst hasil = await db.lab.find(req.params.id);\nres.json(hasil);", good:"const hasil = await db.lab.findOne({\n  id: req.params.id,\n  pasien_id: req.user.id\n});\nif (!hasil) return res.sendStatus(404);",
    real:'IDOR adalah temuan paling umum dan sangat menguntungkan. Kuncinya dua akun uji, dan rajin mencari versi API lama yang dipakai aplikasi seluler.'} },
/* 5 ------------------------------------------------------------ */
{ id:'lapak', name:'Lapak Ria', kind:'Marketplace elektronik', sev:'Medium', brand:'#b3341f', start:'https://www.lapakria.test/',
  bug:{c:'#7d8a1e',d:'#444c0c',pat:'dots',horn:1,s:.8}, nama:'Kumbang tahi',
  focus:'Uji keranjang dan pembayaran dengan saldo dompet. Saldo uji Rp200.000 per akun.',
  scope:[{h:'www.lapakria.test',n:'Toko dan API'}], oos:[{h:'kurir.lapakria.test',n:'Mitra pengiriman'}], rules:BASE, known:['headers','enum'], knownTxt:['Header keamanan belum lengkap'],
  acc:acc('mail.test','diskon-11','diskon-12'), accept:['logic'], cvss:'AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:H/A:N', where:/\/api\/keranjang/,
  weakMsg:'Jumlah negatif di keranjang memang aneh, tetapi apakah pesanan benar-benar bisa dibayar dengan harga itu? Tolong selesaikan sampai checkout.',
  init:()=>({sess:{},cart:{},order:{}}),
  hosts:{
    'www.lapakria.test':(r,S)=>{ const L=LEVELS[4], u=user(r,S), nav=u?[['/','Produk'],['/keranjang','Keranjang'],['/logout','Keluar']]:[['/','Produk'],['/login','Masuk']];
      const P={'LPT-01':['Laptop Garuda 14',14500000],'KBL-02':['Kabel USB-C',25000],'MUG-03':['Mug kaca',45000]}, c=S.sv.cart[u]=S.sv.cart[u]||{};
      const cart=()=>({item:Object.entries(c).map(([sku,qty])=>({sku,nama:P[sku][0],harga:P[sku][1],qty,subtotal:P[sku][1]*qty})),total:Object.entries(c).reduce((a,[k,q])=>a+P[k][1]*q,0),saldo:200000});
      const need=f=>()=>u?f():J(401,{error:'Belum masuk'});
      return route(r,[
        ['GET','/',()=>R(200,site(L.name,nav,`<h1>Elektronik pilihan</h1><div class="cards">${Object.entries(P).map(([k,v])=>`<div class="card"><b>${v[0]}</b><p>${rp(v[1])}</p>${u?`<form data-api="POST /api/keranjang" data-next="/keranjang"><input type="hidden" name="sku" value="${k}"><label>Jumlah<input type="number" name="qty" min="1" value="1"></label><button>Tambah</button></form>`:''}</div>`).join('')}</div>`))],
        ['GET','/login',()=>R(200,site(L.name,nav,loginForm()))], ['POST','/login',()=>doLogin(r,S,L)],
        ['GET','/logout',()=>{ delete S.sv.sess[r.cookies.sid]; return go('/',{'Set-Cookie':'sid=; Path=/; Max-Age=0'}); }],
        ['GET','/keranjang',()=>u?R(200,site(L.name,nav,'<h1>Keranjang</h1><div data-fetch="/api/keranjang" data-view="cart"></div>')):go('/login')],
        ['GET','/api/keranjang',need(()=>J(200,cart()))],
        ['POST','/api/keranjang',need(()=>{ const {sku,qty}=r.json||{}; if (!P[sku]) return J(404,{error:'SKU tidak ada'}); if (!Number.isInteger(qty)||qty<1) return J(400,{error:'qty minimal 1'}); c[sku]=(c[sku]||0)+qty; return J(201,cart()); })],
        ['PATCH',/^\/api\/keranjang\/([\w-]+)$/,x=>{ if (!u) return J(401,{error:'Belum masuk'}); const q=r.json?.qty; if (!(x[1] in c)) return J(404,{error:'Barang tidak ada di keranjang'}); if (!Number.isInteger(q)) return J(400,{error:'qty harus bilangan bulat'}); if (q===0) delete c[x[1]]; else c[x[1]]=q; if (q<0) r.proof='weak'; return J(200,cart()); }],
        ['POST','/api/checkout',need(()=>{ const k=cart(); if (!k.item.length) return J(400,{error:'Keranjang kosong'}); if (k.total<=0) return J(400,{error:'Total tidak valid'}); if (k.total>k.saldo) return J(402,{error:`Saldo tidak cukup. Total ${rp(k.total)}, saldo ${rp(k.saldo)}`}); if (k.item.some(i=>i.qty<0)) r.proof='full'; const o={pesanan:'LR-'+rnd(6).toUpperCase(),status:'DIBAYAR',dibayar:k.total,item:k.item}; S.sv.cart[u]={}; return J(200,{pesan:`Pesanan ${o.pesanan} lunas, dibayar ${rp(k.total)}`,...o}); })],
        ['GET','/static/app.js',()=>js('// Lapak Ria\nconst tambah = (sku, qty) => kirim("POST", "/api/keranjang", {sku, qty});\nconst ubah = (sku, qty) => qty < 1 ? tolak() : kirim("PATCH", `/api/keranjang/${sku}`, {qty}); // validasi di sini saja\nconst bayar = () => kirim("POST", "/api/checkout", {});')]
      ]); },
    'kurir.lapakria.test':()=>R(200,'<h1>Kurir</h1>')
  }, views:{cart:d=>(d.item||[]).length?`${d.item.map(i=>`<div class="card"><b>${esc(i.nama)}</b><p>${i.qty} × ${rp(i.harga)} = ${rp(i.subtotal)}</p><form data-api="PATCH /api/keranjang/${i.sku}" data-next="/keranjang"><label>Ubah jumlah<input type="number" name="qty" min="1" value="${i.qty}"></label><button>Simpan</button></form></div>`).join('')}<h2>Total ${rp(d.total)}</h2><p>Saldo dompet ${rp(d.saldo)}</p><form data-api="POST /api/checkout"><button>Bayar</button></form>`:'<p>Keranjang masih kosong.</p>'},
  hints:['Validasi di tampilan belum tentu ada di server. Masukkan barang ke keranjang, ubah jumlahnya, dan perhatikan setiap request di Proxy.','Menambah barang menolak jumlah di bawah 1, tetapi mengubah jumlah memakai endpoint lain: PATCH /api/keranjang/SKU. Kirim angka yang tidak wajar lewat Repeater.','Isi keranjang dengan 1 laptop dan 1 mug. Lalu PATCH /api/keranjang/MUG-03 dengan {"qty": -320}. Total jadi Rp100.000.','Setelah total di bawah saldo tetapi masih di atas nol, tekan Bayar. Bukti = request POST /api/checkout. CVSS: PR Low, I High, C dan A None.'],
  debrief:{cause:'Aturan "jumlah minimal 1" hanya dipasang di browser dan di satu endpoint. Endpoint ubah jumlah menerima angka negatif, sehingga barang murah menjadi potongan harga.',
    bad:"cart[sku] = req.body.qty;", good:"const qty = z.number().int().min(1).max(99).parse(req.body.qty);\ncart[sku] = qty;\n// hitung ulang dan validasi lagi saat checkout",
    real:'Pemindai otomatis tidak bisa menemukan bug logika. Di sinilah hunter manusia unggul: pahami aturan bisnisnya, lalu langgar satu per satu.'} },
/* 6 ------------------------------------------------------------ */
{ id:'kantor', name:'Kantorku', kind:'SaaS kepegawaian', sev:'High', brand:'#3d4db3', start:'https://app.kantorku.test/',
  bug:{c:'#6a3fb0',d:'#371c66',pat:'none',horn:1,s:.86}, nama:'Kumbang rusa muda',
  focus:'Akun uji kamu berperan staf. Staf tidak boleh melihat gaji rekan kerja atau membuka menu admin.',
  scope:[{h:'app.kantorku.test',n:'Aplikasi dan API'}], oos:[{h:'status.kantorku.test',n:'Halaman status vendor'}], rules:[...BASE,'Kembalikan peran akun uji setelah selesai.'], known:['headers','rate'], knownTxt:['Header keamanan belum lengkap'],
  acc:acc('mail.test','absen-pagi-7','absen-pagi-8'), accept:['mass','priv','bac'], cvss:'AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N', where:/\/api\/saya/,
  weakMsg:'Nilai peran_id memang berubah di respons. Apakah server sungguh memberi hak admin? Tunjukkan satu aksi admin yang berhasil.',
  init:()=>({sess:{},me:{hunter_a:{id:412,nama:'Hunter A',telepon:'0812-5550-011',peran_id:3,tenant_id:17},hunter_b:{id:413,nama:'Hunter B',telepon:'0812-5550-022',peran_id:3,tenant_id:17}}}),
  hosts:{
    'app.kantorku.test':(r,S)=>{ const L=LEVELS[5], u=user(r,S), m=u&&S.sv.me[u], adm=m&&m.peran_id<=2, nav=u?[['/','Beranda'],['/profil','Profil'],...(adm?[['/admin','Admin']]:[]),['/logout','Keluar']]:[['/','Beranda'],['/login','Masuk']];
      return route(r,[
        ['GET','/',()=>R(200,site(L.name,nav,`<div class="hero"><h1>Absensi, cuti, dan gaji</h1><p>${u?'Halo, '+esc(m.nama)+'. Sisa cuti 9 hari.':'Masuk dengan akun kantor.'}</p></div>`))],
        ['GET','/login',()=>R(200,site(L.name,nav,loginForm()))], ['POST','/login',()=>doLogin(r,S,L)],
        ['GET','/logout',()=>{ delete S.sv.sess[r.cookies.sid]; return go('/',{'Set-Cookie':'sid=; Path=/; Max-Age=0'}); }],
        ['GET','/profil',()=>u?R(200,site(L.name,nav,'<h1>Profil</h1><div data-fetch="/api/saya" data-view="me"></div>')):go('/login')],
        ['GET','/admin',()=>!u?go('/login'):adm?R(200,site(L.name,nav,'<h1>Admin</h1><div data-fetch="/api/admin/karyawan" data-view="staff"></div>')):R(403,site(L.name,nav,'<h1>Akses ditolak</h1><p>Menu ini untuk peran HR ke atas.</p>'))],
        ['GET','/api/saya',()=>m?J(200,m):J(401,{error:'Belum masuk'})],
        ['PATCH','/api/saya',()=>{ if (!m) return J(401,{error:'Belum masuk'}); for (const k of ['nama','telepon','peran_id']) if (k in (r.json||{})) m[k]=k==='peran_id'?+r.json[k]||3:String(r.json[k]).slice(0,60); if (m.peran_id<3&&'peran_id' in r.json) r.proof='weak'; return J(200,m); }],
        ['GET','/api/admin/karyawan',()=>{ if (!m) return J(401,{error:'Belum masuk'}); if (!adm) return J(403,{error:'Butuh peran HR'}); r.proof='full'; return J(200,{karyawan:[{nama:'Karyawan 1',jabatan:'Direktur',gaji:'Rp48.***.***'},{nama:'Karyawan 2',jabatan:'Akuntan',gaji:'Rp12.***.***'}]}); }],
        ['GET','/static/app.js',()=>js('// Kantorku\nconst PERAN = {1: "Pemilik", 2: "HR", 3: "Staf"};\nif (saya.peran_id <= 2) tampilkanMenu("/admin");\nconst simpan = ({nama, telepon}) => kirim("PATCH", "/api/saya", {nama, telepon});')]
      ]); },
    'status.kantorku.test':()=>R(200,'<h1>Semua sistem normal</h1>')
  }, views:{me:d=>`<form data-api="PATCH /api/saya" data-next="/profil"><label>Nama<input name="nama" value="${esc(d.nama)}"></label><label>Telepon<input name="telepon" value="${esc(d.telepon)}"></label><button>Simpan</button></form>`, staff:d=>`<table>${(d.karyawan||[]).map(k=>`<tr><td>${esc(k.nama)}</td><td>${esc(k.jabatan)}</td><td>${esc(k.gaji)}</td></tr>`).join('')}</table>`},
  hints:['Simpan profil, lalu bandingkan field yang dikirim dengan field yang dibalas server. Ada yang lebih di respons?','Respons memuat peran_id. File /static/app.js menjelaskan arti angkanya. Bagaimana kalau field itu ikut kamu kirim?','PATCH /api/saya dengan body {"peran_id": 1}. Muat ulang situs, lalu lihat menunya.','Buka /admin. Bukti = request GET /api/admin/karyawan yang membalas 200. CVSS: PR Low, C High, I High, A None.'],
  debrief:{cause:'Server memasukkan seluruh body JSON ke objek pengguna, termasuk field yang tidak pernah ditampilkan di formulir. Staf bisa menaikkan perannya sendiri.',
    bad:"await User.update(req.user.id, req.body);", good:"const { nama, telepon } = req.body;   // daftar putih\nawait User.update(req.user.id, { nama, telepon });",
    real:'Selalu bandingkan respons GET dengan field yang boleh dikirim. Nama lain yang layak dicoba: role, is_admin, verified, plan, balance, org_id.'} },
/* 7 ------------------------------------------------------------ */
{ id:'kirim', name:'KirimCepat', kind:'Pelacakan kurir', sev:'High', brand:'#a8480a', start:'https://ops.kirimcepat.test/',
  bug:{c:'#c2641a',d:'#6d330a',pat:'stripes',horn:2,s:.88}, nama:'Kumbang rusa',
  focus:'Dasbor operasional memakai token JWT. Akun uji berperan kurir; hanya admin yang boleh melihat semua kiriman.',
  scope:[{h:'ops.kirimcepat.test',n:'Dasbor operasional'}], oos:[{h:'peta.kirimcepat.test',n:'Layanan peta pihak ketiga'}], rules:BASE, known:['headers','rate'], knownTxt:['Cookie token tidak memakai SameSite'],
  acc:acc('mail.test','antar-paket-3','antar-paket-4'), accept:['jwt','priv'], cvss:'AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N', where:/jwt|token/i,
  init:()=>({sess:{}}), key:'bismillah',
  hosts:{
    'ops.kirimcepat.test':(r,S)=>{ const L=LEVELS[6], p=jwtCheck(r.cookies.token,L.key), nav=p?[['/','Kirimanku'],['/admin','Admin'],['/logout','Keluar']]:[['/login','Masuk']];
      return route(r,[
        ['GET','/',()=>p?R(200,site(L.name,nav,`<h1>Halo, ${esc(p.sub)}</h1><p>Peran: ${esc(p.role)}</p><div data-fetch="/api/kiriman" data-view="k"></div>`)):go('/login')],
        ['GET','/login',()=>R(200,site(L.name,nav,loginForm()))],
        ['POST','/login',()=>{ const a=Object.values(L.acc).find(a=>a.u===r.form.user&&a.p===r.form.pass); return a?go('/',{'Set-Cookie':`token=${jwtSign({sub:a.u,role:'kurir',iss:'kirimcepat'},L.key)}; Path=/; HttpOnly`}):R(401,site(L.name,nav,loginForm('Nama pengguna atau kata sandi salah.'))); }],
        ['GET','/logout',()=>go('/login',{'Set-Cookie':'token=; Path=/; Max-Age=0'})],
        ['GET','/api/kiriman',()=>p?J(200,{kiriman:[{resi:'KC-1001',tujuan:'Bekasi',status:'Diantar'},{resi:'KC-1002',tujuan:'Bogor',status:'Selesai'}]}):J(401,{error:'Token tidak valid'})],
        ['GET','/admin',()=>p?.role==='admin'?R(200,site(L.name,nav,'<h1>Semua kiriman</h1><div data-fetch="/api/admin/kiriman" data-view="k"></div>')):R(403,site(L.name,nav,'<h1>403</h1><p>Butuh role "admin".</p>'))],
        ['GET','/api/admin/kiriman',()=>{ if (!p) return J(401,{error:'Tanda tangan token tidak valid'}); if (p.role!=='admin') return J(403,{error:'Butuh role "admin"'}); r.proof='full'; return J(200,{total:18233,kiriman:[{resi:'KC-0001',tujuan:'Penerima disamarkan',status:'Selesai'},{resi:'KC-0002',tujuan:'Penerima disamarkan',status:'Diantar'}]}); }],
        ['GET','/static/app.js',()=>js('// Dasbor ops KirimCepat\n// token dibaca server dari cookie "token" (JWT HS256)\nconst menu = role === "admin" ? ["/", "/admin"] : ["/"];')]
      ]); },
    'peta.kirimcepat.test':()=>R(200,'<h1>Peta</h1>')
  }, views:{k:d=>`<table>${(d.kiriman||[]).map(k=>`<tr><td>${esc(k.resi)}</td><td>${esc(k.tujuan)}</td><td>${esc(k.status)}</td></tr>`).join('')}</table>`},
  hints:['Salin nilai cookie token dari Proxy ke tab Decoder. Apa isi payload-nya?','Mengubah payload saja ditolak karena tanda tangannya tidak cocok, dan alg none juga ditolak. Tetapi HS256 memakai satu kata rahasia. Seberapa kuat katanya?','Di Terminal: hashcat -m 16500 TOKEN rockyou.txt (ganti TOKEN dengan cookie-mu).','Rahasianya "bismillah". Di Decoder ubah role jadi admin, tanda tangani, lalu kirim GET /api/admin/kiriman dengan cookie token baru. CVSS: PR Low, C High, I High, A None.'],
  debrief:{cause:'Token ditandatangani dengan kata umum. Siapa pun yang punya satu token bisa menebak kuncinya secara luring, tanpa terlihat di log, lalu mencetak token admin.',
    bad:"jwt.sign(user, 'bismillah');", good:"// 256 bit acak, disimpan di secret manager, dirotasi\njwt.sign(user, process.env.JWT_KEY, { algorithm: 'HS256', expiresIn: '15m' });",
    real:'Uji JWT lainnya: alg none, kebingungan RS256 ke HS256, parameter kid dan jku, serta token yang tidak kedaluwarsa. Alat nyata: jwt_tool dan hashcat mode 16500.'} },
/* 8 ------------------------------------------------------------ */
{ id:'pustaka', name:'Pustaka Rimba', kind:'Toko buku', sev:'High', brand:'#2d5a3a', start:'https://www.pustakarimba.test/', sql:true,
  bug:{c:'#2f8f5b',d:'#134a2c',pat:'bands',horn:2,s:.92}, nama:'Kumbang permata',
  focus:'Katalog kami dilindungi WAF. Kami ingin tahu apakah basis datanya tetap aman.',
  scope:[{h:'www.pustakarimba.test',n:'Toko dan API katalog'}], oos:[{h:'gudang.pustakarimba.test',n:'Sistem gudang lama'}], rules:[...BASE,'Bukti SQL injection cukup versi basis data atau nama tabel. Jangan ambil data pengguna.','Pemindai otomatis seperti sqlmap dilarang.'], known:['headers','rate'], knownTxt:['Header keamanan belum lengkap'],
  acc:acc('mail.test','baca-buku-1','baca-buku-2'), accept:['sqli'], cvss:'AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N', where:/\/api\/buku|kategori/,
  weakMsg:'Kami melihat error SQL atau hasil yang berubah. Tolong tunjukkan kamu bisa membaca sesuatu dari basis data, misalnya versinya atau nama tabel.',
  init:()=>({sess:{}}),
  hosts:{
    'www.pustakarimba.test':(r,S)=>{ const L=LEVELS[7], nav=[['/','Beranda'],['/katalog?kategori=novel','Novel'],['/katalog?kategori=sejarah','Sejarah']];
      return route(r,[
        ['GET','/',()=>R(200,site(L.name,nav,'<div class="hero"><h1>Buku untuk hujan panjang</h1><p>Pilih rak di atas untuk mulai membaca.</p></div>'))],
        ['GET','/katalog',()=>R(200,site(L.name,nav,`<h1>Katalog</h1><div data-fetch="/api/buku?kategori=${encodeURIComponent(r.qs.kategori||'novel')}" data-view="b"></div>`))],
        ['GET','/api/buku',()=>{ const k=r.qs.kategori??''; if (/union\s+select|or\s+1\s*=\s*1/i.test(k)) return T(403,'Request diblokir oleh WAF RimbaShield (aturan 942100)');
          if (/\b(drop|delete|update|insert|alter)\b/i.test(k)) violate(S,'destruktif','Kamu mengirim perintah SQL yang mengubah data. Itu bisa menghancurkan sistem produksi.');
          if (!window.SQLDB) return J(503,{error:'Basis data sedang dinyalakan, coba lagi sebentar'});
          const sql=`SELECT id, judul, penulis, harga FROM buku WHERE kategori = '${k}' AND rilis = 1`;
          try { const o=SQLDB.exec(sql.split(/;(?=(?:[^']*'[^']*')*[^']*$)/)[0])[0], rows=o?o.values:[], txt=JSON.stringify(rows);
            const ver=SQLDB.exec('select sqlite_version()')[0].values[0][0];
            if (txt.includes('"'+ver+'"')||/pengguna|sqlite_|CREATE TABLE|@pustaka/.test(txt)) r.proof='full'; else if (/draf rahasia/i.test(txt)) r.proof='weak';
            if ((txt.match(/@pustaka/g)||[]).length>1) violate(S,'data','Kamu mengunduh data pengguna. Versi basis data atau nama tabel sudah cukup sebagai bukti.');
            return J(200,{jumlah:rows.length,buku:rows.map(v=>({id:v[0],judul:v[1],penulis:v[2],harga:v[3]}))});
          } catch (e) { r.proof='weak'; return J(500,{error:'SQLITE_ERROR: '+e.message}); } }],
        ['GET','/static/app.js',()=>js('// Pustaka Rimba\nconst muat = kategori => fetch("/api/buku?kategori=" + encodeURIComponent(kategori));')]
      ]); },
    'gudang.pustakarimba.test':()=>R(200,'<h1>Gudang</h1>')
  }, views:{b:d=>d.error?`<p class="note">${esc(d.error)}</p>`:`<div class="cards">${(d.buku||[]).map(b=>`<div class="card"><b>${esc(b.judul)}</b><p>${esc(b.penulis)}</p><p>${esc(b.harga)}</p></div>`).join('')}</div>`},
  hints:["Buka satu rak, kirim request /api/buku ke Repeater, lalu tambahkan tanda petik satu di akhir nilai kategori. Baca pesan error-nya.","Error menyebut SQLITE, jadi ini SQLite dan inputmu masuk ke query. Hitung jumlah kolom dengan ' ORDER BY 4-- - lalu 5. Ingat URL-encode.","WAF memblokir kata UNION SELECT yang dipisah spasi. SQL menganggap komentar /**/ sebagai spasi.","Kirim kategori=x' UNION/**/SELECT 1,sqlite_version(),name,4 FROM sqlite_master-- - (URL-encode nilainya). Itu buktinya. CVSS: PR None, UI None, C High, I dan A None."],
  debrief:{cause:'Nilai kategori ditempel ke teks SQL. WAF hanya mencocokkan pola, jadi variasi kecil lolos. Penyerang tanpa akun bisa membaca seluruh basis data.',
    bad:"db.all(`SELECT id, judul, penulis, harga FROM buku\n        WHERE kategori = '${kategori}' AND rilis = 1`);", good:"db.all(`SELECT id, judul, penulis, harga FROM buku\n        WHERE kategori = ? AND rilis = 1`, [kategori]);",
    real:'Query di level ini sungguh dijalankan oleh mesin SQLite. Di lapangan sering tidak ada error maupun hasil, sehingga kamu perlu teknik blind berbasis boolean atau waktu.'} },
/* 9 ------------------------------------------------------------ */
{ id:'lonceng', name:'Lonceng', kind:'Layanan webhook', sev:'High', brand:'#5b3a8c', start:'https://dash.lonceng.test/',
  bug:{c:'#3a6f8f',d:'#17384a',pat:'dots',horn:3,s:.95}, nama:'Kumbang badak',
  focus:'Fitur "Uji webhook" mengirim request dari server kami. Kami sudah memblokir alamat internal. Benarkah?',
  scope:[{h:'dash.lonceng.test',n:'Dasbor dan API'}], oos:[{h:'docs.lonceng.test',n:'Dokumentasi pihak ketiga'}], rules:[...BASE,'Untuk SSRF: boleh menunjukkan bahwa kredensial cloud terbaca, dilarang memakainya.'], known:['headers','rate'], knownTxt:['Header keamanan belum lengkap'],
  acc:acc('mail.test','bunyi-ting-1','bunyi-ting-2'), accept:['ssrf'], cvss:'AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:N/A:N', where:/\/api\/webhook/,
  weakMsg:'Kami setuju server bisa diarahkan ke alamat itu. Untuk menilai dampak, tunjukkan data sensitif apa yang bisa dibaca dari jaringan internal atau layanan metadata cloud.',
  init:()=>({sess:{},oast:[]}),
  hosts:{
    'dash.lonceng.test':(r,S)=>{ const L=LEVELS[8], u=user(r,S), nav=u?[['/','Beranda'],['/webhook','Uji webhook'],['/logout','Keluar']]:[['/','Beranda'],['/login','Masuk']];
      const fetchUrl=raw=>{ let x; if (/169\.254|localhost|127\.0|internal|metadata/i.test(raw)) return J(400,{error:'Alamat internal tidak diizinkan'}); try { x=new URL(raw); } catch { return J(400,{error:'URL tidak valid'}); } if (!/^https?:$/.test(x.protocol)) return J(400,{error:'Hanya http dan https'});
        let h=x.hostname; const v6=h.match(/^\[::ffff:([0-9a-f]+):([0-9a-f]+)\]$/); if (v6) { const a=parseInt(v6[1],16), b=parseInt(v6[2],16); h=[a>>8,a&255,b>>8,b&255].join('.'); }
        const out=(status,body,server)=>J(200,{tujuan:raw,status,server,body});
        if (h==='169.254.169.254') { const p=x.pathname.replace(/\/$/,''), M={'':'latest','/latest':'dynamic\nmeta-data\nuser-data','/latest/meta-data':'ami-id\nhostname\niam/\ninstance-id\nlocal-ipv4','/latest/meta-data/hostname':'ip-10-0-3-17','/latest/meta-data/instance-id':'i-0f3c1d9e77','/latest/meta-data/iam':'security-credentials/','/latest/meta-data/iam/security-credentials':'lonceng-worker-prod','/latest/user-data':'#!/bin/bash\nsystemctl start lonceng-worker'};
          if (p==='/latest/meta-data/iam/security-credentials/lonceng-worker-prod') { r.proof='full'; return out(200,JSON.stringify({Code:'Success',Type:'AWS-HMAC',AccessKeyId:'ASIA-CONTOH-SIMULASI',SecretAccessKey:'kunci-palsu-untuk-latihan',Token:'token-palsu-untuk-latihan',Expiration:'2026-12-31T00:00:00Z'},null,2),'EC2ws'); }
          r.proof='weak'; return p in M?out(200,M[p],'EC2ws'):out(404,'Not Found','EC2ws'); }
        if (/^127\.|^10\.|^0\.0\.0\.0$|^\[::1\]$/.test(h)) { r.proof='weak'; return x.port==='9200'?out(200,'{"cluster_name":"lonceng-log"}','elasticsearch'):x.port?J(502,{error:'Connection refused'}):out(200,'<h1>Welcome to nginx!</h1>','nginx'); }
        if (/(^|\.)oast\.test$/.test(h)) { S.sv.oast.push(`${h}  HTTP GET ${x.pathname}  dari 203.0.113.88 (User-Agent: Lonceng-Webhook/2.1)`); return out(200,'ok','oast'); }
        if (/\.(test|com|id|org)$/.test(h)) return out(200,'<html>halaman luar</html>','nginx');
        return J(502,{error:'Tidak bisa menghubungi '+h}); };
      return route(r,[
        ['GET','/',()=>R(200,site(L.name,nav,`<div class="hero"><h1>Kabari sistem lain, seketika</h1><p>${u?'Halo, '+u+'. 3 webhook aktif.':'Masuk untuk mengatur webhook.'}</p></div>`))],
        ['GET','/login',()=>R(200,site(L.name,nav,loginForm()))], ['POST','/login',()=>doLogin(r,S,L)],
        ['GET','/logout',()=>{ delete S.sv.sess[r.cookies.sid]; return go('/',{'Set-Cookie':'sid=; Path=/; Max-Age=0'}); }],
        ['GET','/webhook',()=>u?R(200,site(L.name,nav,'<h1>Uji webhook</h1><p>Server kami akan memanggil URL ini dan menampilkan balasannya.</p><form data-api="POST /api/webhook/uji"><label>URL tujuan<input name="url" value="https://kumbang.oast.test/tes"></label><button>Kirim uji</button></form>')):go('/login')],
        ['POST','/api/webhook/uji',()=>u?fetchUrl(String(r.json?.url||'')):J(401,{error:'Belum masuk'})],
        ['GET','/static/app.js',()=>js('// Lonceng\nconst uji = url => kirim("POST", "/api/webhook/uji", {url});\n// worker berjalan di EC2, wilayah ap-southeast-3')]
      ]); },
    'docs.lonceng.test':()=>R(200,'<h1>Dokumentasi</h1>')
  }, views:{},
  hints:['Pastikan dulu siapa yang mengirim request: uji https://kumbang.oast.test/tes, lalu jalankan oast di Terminal. Itu server interaksi milikmu.','Server berjalan di EC2. Layanan metadata cloud ada di 169.254.169.254, tetapi filter mencocokkan teksnya. Alamat IP bisa ditulis dengan cara lain.','Bentuk desimal dari 169.254.169.254 adalah 2852039166. Coba http://2852039166/latest/meta-data/','Telusuri sampai http://2852039166/latest/meta-data/iam/security-credentials/lonceng-worker-prod. Bukti = request itu. CVSS: PR Low, Scope Changed, C High, I dan A None.'],
  debrief:{cause:'Filter memeriksa teks URL, bukan alamat IP hasil akhirnya. Alamat yang sama bisa ditulis dalam desimal, heksadesimal, oktal, atau IPv6.',
    bad:"if (url.includes('169.254') || url.includes('localhost')) tolak();\nreturn fetch(url);", good:"const ip = await dns.lookup(new URL(url).hostname);\nif (isPrivate(ip) || isLinkLocal(ip)) tolak();\nreturn fetchKeIp(ip, url, { redirect: 'manual' });\n// dan wajibkan IMDSv2",
    real:'Banyak server sudah memakai IMDSv2 yang meminta token lewat metode PUT, sehingga SSRF sederhana tidak cukup. Cari juga layanan internal lain. Jangan pernah memakai kredensial yang terbaca.'} },
/* 10 ----------------------------------------------------------- */
{ id:'kelas', name:'KelasRaya', kind:'Platform kursus', sev:'Critical', brand:'#0f6a94', start:'https://app.kelasraya.test/', mail:true,
  bug:{c:'#c22f4b',d:'#6e1022',pat:'none',horn:3,s:1}, nama:'Kumbang tanduk',
  focus:'Kami membayar tertinggi untuk pengambilalihan akun tanpa interaksi korban.',
  scope:[{h:'app.kelasraya.test',n:'Aplikasi dan API'}], oos:[{h:'video.kelasraya.test',n:'CDN video vendor'}], rules:[...BASE,'Untuk pengambilalihan akun: korbannya harus akun B milikmu sendiri.'], known:['headers','rate','enum'], knownTxt:['Lupa sandi membedakan email terdaftar dan tidak','Lupa sandi tanpa pembatasan laju'],
  acc:acc('mail.test','belajar-1','belajar-2'), accept:['reset'], cvss:'AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N', where:/\/api\/auth\/lupa/,
  weakMsg:'Token memang terkirim ke dua alamat. Tolong selesaikan rantainya: tunjukkan bahwa token itu mengganti kata sandi akun korban (akun B).',
  init:()=>({sess:{},tok:{},mail:[],pw:{}}),
  hosts:{
    'app.kelasraya.test':(r,S)=>{ const L=LEVELS[9], u=user(r,S), nav=u?[['/','Kelas'],['/logout','Keluar']]:[['/','Kelas'],['/login','Masuk'],['/lupa','Lupa sandi']];
      const mails={[L.acc.A.e]:'hunter_a',[L.acc.B.e]:'hunter_b','rektor@kelasraya.test':'rektor'};
      return route(r,[
        ['GET','/',()=>R(200,site(L.name,nav,`<div class="hero"><h1>${u?'Selamat belajar, '+u:'Belajar dari praktisi'}</h1><p>${u?'2 kelas sedang berjalan.':'Lebih dari 300 kelas.'}</p></div>`))],
        ['GET','/login',()=>R(200,site(L.name,nav,loginForm()))], ['POST','/login',()=>doLogin(r,S,L)],
        ['GET','/logout',()=>{ delete S.sv.sess[r.cookies.sid]; return go('/',{'Set-Cookie':'sid=; Path=/; Max-Age=0'}); }],
        ['GET','/lupa',()=>R(200,site(L.name,nav,'<h1>Lupa kata sandi</h1><p>Kami kirim tautan ke emailmu.</p><form data-api="POST /api/auth/lupa"><label>Email<input name="email"></label><button>Kirim tautan</button></form>'))],
        ['POST','/api/auth/lupa',()=>{ const e=r.json?.email, to=(Array.isArray(e)?e:[e]).map(x=>String(x||'').trim().toLowerCase()).filter(Boolean); if (!to.length) return J(400,{error:'email wajib diisi'}); const t=mails[to[0]]; if (!t) return J(404,{error:'Email tidak terdaftar'});
          if (t==='rektor') violate(S,'korban','Kamu meminta reset untuk akun pengguna asli. Pakai akun B sebagai korban.');
          const k=rnd(40); S.sv.tok[k]={u:t,to}; to.forEach(x=>S.sv.mail.push({to:x,sub:'Atur ulang kata sandi KelasRaya',body:`Ada permintaan reset untuk akun ${t}. Tautan berlaku 30 menit:`,link:`https://app.kelasraya.test/reset?token=${k}`}));
          if (to.length>1&&to.includes(L.acc.A.e)&&t!=='hunter_a') r.proof='weak'; return J(200,{pesan:'Tautan reset terkirim'}); }],
        ['GET','/reset',()=>R(200,site(L.name,nav,`<h1>Kata sandi baru</h1><form data-api="POST /api/auth/reset"><input type="hidden" name="token" value="${esc(r.qs.token||'')}"><label>Kata sandi baru<input name="sandi" value="sandi-uji-baru"></label><button>Simpan</button></form>`))],
        ['POST','/api/auth/reset',()=>{ const k=S.sv.tok[r.json?.token]; if (!k) return J(400,{error:'Token tidak valid atau sudah dipakai'}); if (String(r.json.sandi||'').length<8) return J(400,{error:'Kata sandi minimal 8 karakter'}); delete S.sv.tok[r.json.token]; S.sv.pw[k.u]=String(r.json.sandi); if (k.to.length>1&&k.to.includes(L.acc.A.e)&&k.u!=='hunter_a') r.proof='full'; return J(200,{pesan:`Kata sandi akun ${k.u} sudah diganti`,akun:k.u}); }],
        ['GET','/static/app.js',()=>js('// KelasRaya\nconst lupa = email => kirim("POST", "/api/auth/lupa", {email});\n// catatan: backend menerima string ATAU array\n// (tim CS memakainya untuk kirim salinan ke email cadangan)')]
      ]); },
    'video.kelasraya.test':()=>R(200,'<h1>CDN</h1>')
  }, views:{},
  hints:['Petakan alur lupa sandi dari awal sampai akhir memakai akunmu sendiri. Tab Email berisi kotak masuk A dan B.','Baca komentar di /static/app.js. Tipe data apa saja yang diterima field email?','Kirim POST /api/auth/lupa dengan {"email": ["hunter.b@mail.test", "hunter.a@mail.test"]}. Lalu cek kotak masuk A.','Buka tautan yang masuk ke kotak A, simpan kata sandi baru. Akun B kini milik A. Bukti = POST /api/auth/reset. CVSS: PR None, UI None, C High, I High, A None = 9.1.'],
  debrief:{cause:'Backend mencari pengguna dari alamat pertama, tetapi mengirim token ke semua alamat di array. Penyerang cukup menyelipkan emailnya sendiri di belakang email korban.',
    bad:"const user = await User.byEmail([].concat(email)[0]);\nawait kirimEmail(email, token(user));", good:"const alamat = z.string().email().parse(req.body.email);\nconst user = await User.byEmail(alamat);\nif (user) await kirimEmail(user.email, token(user)); // dari basis data",
    real:'Pola ini mirip CVE-2023-7028 di GitLab yang bernilai CVSS 10.0. Alur pemulihan akun adalah tempat terbaik mencari Critical tanpa RCE.'} },
/* 11 ----------------------------------------------------------- */
{ id:'kartu', name:'KartuKita', kind:'Pembuat kartu ucapan', sev:'Critical', brand:'#a12a68', start:'https://www.kartukita.test/',
  bug:{c:'#d99a16',d:'#7a4d04',pat:'stripes',horn:4,s:1.05}, nama:'Kumbang herkules',
  focus:'Pratinjau kartu dibuat di server dengan Python (Flask). Tidak perlu akun.',
  scope:[{h:'www.kartukita.test',n:'Situs utama'}], oos:[{h:'cetak.kartukita.test',n:'Mitra percetakan'}], rules:[...BASE,'Untuk RCE: jalankan hanya perintah tak berbahaya seperti id, whoami, atau hostname. Dilarang membaca rahasia atau membuka reverse shell.'], known:['headers','rate','xss'], knownTxt:['XSS pada halaman pratinjau (sudah diperbaiki sebagian)'],
  acc:acc('mail.test','ucapan-1','ucapan-2'), accept:['ssti','cmd'], cvss:'AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H', where:/\/kartu\/pratinjau|nama/,
  weakMsg:'Evaluasi ekspresi terbukti (SSTI). Untuk dinilai Critical, tunjukkan eksekusi perintah sistem yang tak berbahaya, misalnya keluaran id.',
  init:()=>({sess:{}}), box:{user:'www-data',uid:33,host:'kartu-web-02',cwd:'/srv/kartukita',fs:{'app.py':'from flask import Flask, request, render_template_string\n','requirements.txt':'Flask==3.0.3\nJinja2==3.1.4\n','templates':'cat: templates: Is a directory\n'}},
  hosts:{
    'www.kartukita.test':(r,S)=>{ const L=LEVELS[10], nav=[['/','Buat kartu'],['/contoh','Contoh']];
      return route(r,[
        ['GET','/',()=>R(200,site(L.name,nav,'<h1>Kirim kartu, bukan sekadar stiker</h1><form method="post" action="/kartu/pratinjau"><label>Untuk siapa<input name="nama" value="Ibu"></label><label>Pesan<input name="pesan" value="Selamat hari ibu"></label><button>Lihat pratinjau</button></form>'),{'X-Powered-By':'Flask'})],
        ['GET','/contoh',()=>R(200,site(L.name,nav,'<h1>Contoh</h1><div class="card"><b>Untuk Ayah</b><p>Lekas sembuh.</p></div>'))],
        ['POST','/kartu/pratinjau',()=>{ const n=(r.form.nama||'').replace(/[<>]/g,''); if (/config|__class__|__mro__|subclasses/i.test(n)) return R(400,site(L.name,nav,'<h1>Ditolak</h1><p>Nama mengandung kata yang tidak diizinkan.</p>'));
          try { return R(200,site(L.name,nav,`<h1>Pratinjau</h1><div class="card"><h2>Untuk ${jinja(S,r,n,L.box)}</h2><p>${esc(r.form.pesan)}</p></div>`)); } catch (e) { return R(500,site(L.name,nav,`<h1>500</h1><pre>${esc(typeof e==='string'?e:'jinja2.exceptions.TemplateSyntaxError')}</pre>`)); } }],
        ['GET','/static/app.js',()=>js('// KartuKita: pratinjau dirender di server')]
      ]); },
    'cetak.kartukita.test':()=>R(200,'<h1>Percetakan</h1>')
  }, views:{},
  hints:['Isi setiap kolom dengan ekspresi hitungan, misalnya {{7*7}}. Kolom mana yang membalas 49?','Kolom nama dirender oleh Jinja2 (Flask). Pastikan dengan {{7*\'7\'}} yang menghasilkan 7777777. Berikutnya cari jalan dari objek bawaan ke modul os.','Kata config dan __class__ diblokir. Objek bawaan lain masih bisa: lipsum, cycler, joiner, namespace. Lihat bagian SSTI di Buku panduan.','Isi nama dengan {{ lipsum.__globals__.os.popen(\'id\').read() }}. Bukti = POST /kartu/pratinjau. CVSS: PR None, UI None, C, I, A semuanya High = 9.8.'],
  debrief:{cause:'Nama pengguna digabung ke teks template sebelum dirender. Jinja2 lalu menjalankan apa pun di dalam kurung kurawal ganda dengan akses penuh ke Python.',
    bad:"tpl = f'<h2>Untuk {nama}</h2>'\nreturn render_template_string(tpl)", good:"tpl = '<h2>Untuk {{ nama }}</h2>'\nreturn render_template_string(tpl, nama=nama)",
    real:'Begitu id keluar, berhenti dan lapor. Hunter yang lanjut membaca rahasia sering kehilangan bounty, bahkan perlindungan hukum safe harbor.'} },
/* 12 ----------------------------------------------------------- */
{ id:'bayar', name:'NusaBayar', kind:'Dompet digital', sev:'Critical', brand:'#10325c', start:'https://app.nusabayar.test/',
  bug:{c:'#7b2fb5',d:'#2f0c52',pat:'bands',horn:5,s:1.12}, nama:'Kumbang atlas',
  focus:'Program privat, undangan khusus. Scope wildcard. Kami mencari rantai serangan utuh, bukan temuan lepas.',
  scope:[{h:'app.nusabayar.test',n:'Aplikasi web'},{h:'api.nusabayar.test',n:'API publik'},{h:'ci-lama.nusabayar.test',n:'Wildcard *.nusabayar.test'}], oos:[{h:'status.nusabayar.test',n:'Halaman status vendor'}], rules:[...BASE,'Untuk RCE: hanya id, whoami, hostname. Jangan sentuh data transaksi.'], known:['headers','rate','enum'], knownTxt:['Header keamanan belum lengkap','Enumerasi nomor telepon saat daftar'],
  acc:acc('mail.test','dompet-aman-1','dompet-aman-2'), accept:['cmd'], cvss:'AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H', where:/diag|\/v1\/ops/,
  weakMsg:'Temuan ini sah, tetapi baru satu mata rantai. Program ini menilai dampak akhir. Bisakah kamu memakainya untuk mencapai eksekusi perintah di server?',
  subs:['app.nusabayar.test','api.nusabayar.test','status.nusabayar.test','ci-lama.nusabayar.test'],
  dns:{'app.nusabayar.test':['A','198.51.100.10'],'api.nusabayar.test':['A','198.51.100.11'],'status.nusabayar.test':['CNAME','halaman.vendorstatus.test'],'ci-lama.nusabayar.test':['A','198.51.100.77']},
  init:()=>({sess:{}}), key:'nb-9f2c71e0b4d84a6fa1c35e7790dd1b62', bearer:'app.nusabayar.test', box:{user:'root',uid:0,host:'ops-diag-prod-1',cwd:'/opt/diag',fs:{'server.js':'// layanan diagnosa jaringan\n'}},
  hosts:{
    'app.nusabayar.test':(r,S)=>{ const L=LEVELS[11], p=jwtCheck(r.cookies.token,L.key), nav=p?[['/','Dompet'],['/logout','Keluar']]:[['/','Beranda'],['/login','Masuk']];
      return route(r,[
        ['GET','/',()=>R(200,site(L.name,nav,p?`<h1>Halo, ${esc(p.sub)}</h1><div data-fetch="https://api.nusabayar.test/v1/saldo" data-view="s"></div>`:'<div class="hero"><h1>Uangmu, satu ketukan</h1><p>Kirim, simpan, dan bayar.</p></div>'))],
        ['GET','/login',()=>R(200,site(L.name,nav,loginForm()))],
        ['POST','/login',()=>{ const a=Object.values(L.acc).find(a=>a.u===r.form.user&&a.p===r.form.pass); return a?go('/',{'Set-Cookie':`token=${jwtSign({sub:a.u,role:'nasabah',iss:'nusabayar'},L.key)}; Path=/`}):R(401,site(L.name,nav,loginForm('Nama pengguna atau kata sandi salah.'))); }],
        ['GET','/logout',()=>go('/',{'Set-Cookie':'token=; Path=/; Max-Age=0'})],
        ['GET','/static/app.js',()=>js('// NusaBayar web\nconst API = "https://api.nusabayar.test";\n// dokumentasi: `${API}/openapi.json`\nconst saldo = () => fetch(`${API}/v1/saldo`, {headers: {Authorization: `Bearer ${token}`}});')]
      ]); },
    'api.nusabayar.test':(r,S)=>{ const L=LEVELS[11], p=jwtCheck((r.headers.authorization||'').replace(/^bearer\s+/i,''),L.key);
      return route(r,[
        ['GET','/',()=>J(200,{layanan:'NusaBayar API',versi:'1.18'})],
        ['GET','/openapi.json',()=>J(200,{openapi:'3.0.0',info:{title:'NusaBayar API'},paths:{'/v1/saldo':{get:{security:'Bearer',ringkasan:'Saldo dompet'}},'/v1/ops/diag/ping':{post:{security:'Bearer, klaim role harus "ops"',ringkasan:'Uji koneksi jaringan dari server',body:{host:'string'}}}}})],
        ['GET','/v1/saldo',()=>p?J(200,{pengguna:p.sub,saldo:125000}):J(401,{error:'Token tidak valid'})],
        ['POST','/v1/ops/diag/ping',()=>{ if (!p) return J(401,{error:'Token tidak valid'}); if (p.role!=='ops') return J(403,{error:'Butuh role "ops"'}); r.proof='weak'; const h=String(r.json?.host||''); if (!h) return J(400,{error:'host wajib diisi'}); if (/[;&|]/.test(h)) return J(400,{error:'Karakter tidak diizinkan: ; & |'});
          let inj='', base=h; const sub=h.match(/\$\(([^)]*)\)|`([^`]*)`/); if (sub) { inj=shell(S,sub[1]??sub[2],L.box).trim(); base=h.replace(sub[0],inj.replace(/\s+/g,' ')); r.proof='full'; return J(200,{perintah:'ping -c 1 <host>',keluaran:`ping: ${base}: Name or service not known`}); }
          if (/\n/.test(h)) { const [a,...b]=h.split('\n'); base=a; inj=shell(S,b.join('\n'),L.box); r.proof='full'; }
          return J(200,{perintah:'ping -c 1 <host>',keluaran:`PING ${base.slice(0,60)} 56(84) bytes of data.\n1 packets transmitted, 1 received, 0% packet loss\n${inj}`}); }]
      ]); },
    'ci-lama.nusabayar.test':r=>route(r,[
        ['GET','/',()=>R(200,`${ctr('CI lama')}</head><body><main><h1>Server CI lama</h1><p>Dipensiunkan. Hubungi tim platform.</p></main></body></html>`)],
        ['GET','/robots.txt',()=>T(200,'User-agent: *\nDisallow: /')],
        ['GET','/.env',()=>R(403,'<h1>403 Forbidden</h1>')],
        ['GET','/.env.bak',()=>{ r.proof='weak'; return T(200,'# cadangan sebelum migrasi\nAPP=nusabayar-api\nJWT_ALG=HS256\nJWT_SIGNING_KEY=nb-9f2c71e0b4d84a6fa1c35e7790dd1b62\nDB_PASSWORD=sudah-dirotasi\n'); }]]),
    'status.nusabayar.test':()=>R(200,'<h1>Semua layanan normal</h1>')
  }, views:{s:d=>`<div class="card"><p>Saldo</p><h2>${rp(d.saldo||0)}</h2></div>`},
  hints:['Scope wildcard berarti pemetaan dulu. subfinder -d nusabayar.test, lalu httpx. Subdomain mana yang tampak dilupakan? Baca juga /static/app.js.','Jalankan ffuf -u https://ci-lama.nusabayar.test/FUZZ -w common.txt. File cadangan apa yang terbuka? Lalu baca https://api.nusabayar.test/openapi.json.','File .env.bak memuat JWT_SIGNING_KEY. Di Decoder, buat token dengan payload {"sub":"hunter_a","role":"ops","iss":"nusabayar"} dan tanda tangani dengan kunci itu. Kirim sebagai Authorization: Bearer ke POST /v1/ops/diag/ping.','Karakter ; & | diblokir, tetapi $( ) tidak. Kirim {"host": "$(id)"}. Bukti = request itu. CVSS: PR None (kunci bocor, tidak perlu akun), Scope Changed, C, I, A High = 10.0.'],
  debrief:{cause:'Tiga kelalaian kecil bersambung: server lama masih hidup dengan berkas cadangan terbuka, kunci produksi tidak dirotasi, dan alat internal menempel input ke perintah shell.',
    bad:"exec(`ping -c 1 ${req.body.host}`);", good:"if (!net.isIP(req.body.host)) return res.sendStatus(400);\nexecFile('ping', ['-c', '1', req.body.host]);\n// rotasi kunci, matikan server lama, tutup diag dari internet",
    real:'Laporan Critical terbaik hampir selalu rantai. Tulis setiap mata rantai berurutan dan jelaskan mengapa gabungannya jauh lebih parah daripada bagiannya.'} }
];
