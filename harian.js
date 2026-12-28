/* Kerja harian: aturan main kuli dan ojol, uang, dan tenaga. Bagian atas berkas ini tidak menyentuh layar,
   jadi versi 3D, versi ringan, dan pengujinya memakai aturan yang sama persis. */
const acakBenih=b=>{ let s=(b*7919+17)%2147483647||1; return ()=>(s=s*16807%2147483647)/2147483647; };

/* ---------- kuli: dua tukang tidak boleh berhenti ---------- */
/* 1 ember adukan cukup untuk 12 bata. Tangan membawa 10 bata atau 1 ember, arco 30 bata atau 3 ember. */
const TEMPAT_KULI={bata:[-5.4,1.1],aduk:[3.4,1.7],ember:[1.7,1.5],air:[-1.6,5.2],arco:[.2,3.1],semen:[5.7,.5],t0:[-2.3,-2.3],t1:[2.3,-2.3]};
function Kuli({hujan=0,tenaga=80,baru=false}={}) {
  const dur=hujan===2?95:150, K={ t:0, dur, hujan, bak:0, bawa:null, arco:false, tenaga:52+tenaga*.48, lancar:0, rekor:0, basah:false, terpal:hujan===1?'nanti':'tidak', baru, minum:0, jalan:0,
    T:[{n:'Pak Slamet',mulai:0,bata:0,aduk:0,jadi:0,diam:0,kurang:{bata:0,aduk:0}},{n:'Kang Ujang',mulai:hujan===2?24:38,bata:0,aduk:0,jadi:0,diam:0,kurang:{bata:0,aduk:0}}],
    laju:.7, kabar:[] };
  const EMBER=12, STOK=40, S=k=>K.kabar.push(k);
  K.aktif=i=>K.t>=K.T[i].mulai; K.arcoAda=()=>K.t>=(hujan===2?38:56);
  K.jam=()=>7+(hujan===2?5:9)*Math.min(1,K.t/dur);
  K.target=()=>K.T.reduce((a,x)=>a+Math.max(0,dur-x.mulai)*K.laju,0);
  K.jadi=()=>K.T.reduce((a,x)=>a+x.jadi,0);
  K.cepat=()=>(K.arco?.92:1)*(K.tenaga<22?.62:K.tenaga<45?.85:1);
  K.butuh=i=>{ const x=K.T[i]; return !K.aktif(i)?'':x.bata<=0?'bata':x.aduk<=0?'adukan':''; };
  K.maju=dt=>{ if (K.t>=dur) return; const lalu=K.t; K.t=Math.min(dur,K.t+dt); let semua=true;
    K.T.forEach((x,i)=>{ if (!K.aktif(i)) return; if (lalu<x.mulai&&i) S('ujang'); const b=K.butuh(i); if (b) { if (K.t-x.mulai>9||x.jadi) { x.diam+=dt; x.kurang[b==='bata'?'bata':'aduk']+=dt; } if (x.jadi) semua=false; if (!x.minta) { x.minta=1; if (x.jadi) S('minta'+i); } return; } x.minta=0; const n=Math.min(K.laju*dt,x.bata,x.aduk); x.bata-=n; x.aduk-=n; x.jadi+=n; });
    if (semua&&K.T[0].jadi) { K.lancar+=dt; K.rekor=Math.max(K.rekor,K.lancar); } else K.lancar=0;
    const ar=hujan===2?38:56; if (lalu<ar&&K.t>=ar) S('arco'); if (K.terpal==='nanti'&&K.t>=96) { K.terpal='perlu'; S('gerimis'); } if (K.terpal==='perlu'&&K.t>=110) { K.terpal='basah'; K.basah=true; S('basah'); }
    if (lalu<dur*.55&&K.t>=dur*.55&&hujan!==2) { K.tenaga=Math.min(100,K.tenaga+18); S('siang'); } if (K.t>=dur) S('usai');
    K.tenaga=Math.max(0,K.tenaga-dt*(K.jalan?(K.bawa?(K.arco?.38:.62):.16):.05)); };
  K.ambil=j=>{ if (K.bawa) return false; if (j==='bata') { K.bawa={j,n:K.arco?30:10}; return true; } if (K.bak<1) return false; const n=Math.min(K.bak,K.arco?3:1); K.bak-=n; K.bawa={j:'aduk',n}; return true; };
  K.muat=i=>{ const x=K.T[i], b=K.bawa; if (!b||!K.aktif(i)) return 0; return b.j==='bata'?Math.min(b.n,Math.max(0,Math.ceil(STOK-x.bata))):Math.min(b.n,Math.max(0,Math.ceil((STOK+8-x.aduk)/EMBER))); };
  K.taruh=i=>{ const n=K.muat(i), x=K.T[i], b=K.bawa; if (!n) return 0; if (b.j==='bata') x.bata+=n; else x.aduk+=n*EMBER; b.n-=n; if (b.n<=0) K.bawa=null; return n; };
  K.bolehAduk=()=>!K.bawa&&K.bak<=4; K.adukJadi=()=>{ K.bak=Math.min(8,K.bak+4); K.tenaga=Math.max(0,K.tenaga-4); };
  K.teguk=()=>{ K.tenaga=Math.min(100,K.tenaga+30); K.minum++; };
  K.tutup=()=>{ if (K.terpal==='perlu') K.terpal='aman'; };
  K.ganti=()=>{ if (!K.arcoAda()||K.bawa) return false; K.arco=!K.arco; return true; };
  /* saran langkah berikutnya: dipakai panah penunjuk dan tulisan di kiri atas */
  K.saran=()=>{ const A=[0,1].filter(K.aktif), R=(i,j)=>K.T[i][j]/K.laju; if (K.terpal==='perlu') return {st:'semen',t:'Gerimis! Tutup semen pakai terpal'}; if (K.tenaga<20&&!K.bawa) return {st:'air',t:'Tenagamu habis. Minum dulu di dekat Pak Darto'};
    if (K.bawa) { const j=K.bawa.j, i=A.slice().sort((a,b)=>R(a,j)-R(b,j)).find(i=>K.muat(i)); return i===undefined?{st:'t0',t:'Stok kedua tukang penuh. Tunggu sebentar'}:{st:'t'+i,t:`Antar ${j==='bata'?'bata':'adukan'} ke ${K.T[i].n}`}; }
    if (K.arcoAda()&&!K.arco) return {st:'arco',t:'Ambil arco. Sekali jalan muat tiga kali lipat'};
    const bt=Math.min(...A.map(i=>R(i,'bata'))), ad=Math.min(...A.map(i=>R(i,'aduk'))); if (bt<=ad&&bt<30) return {st:'bata',t:'Ambil bata di tumpukan merah'}; if (K.bak<(K.arco?2:1)&&K.bolehAduk()) return {st:'aduk',t:'Buat adukan: semen, pasir, air'}; if (ad<34&&K.bak) return {st:'ember',t:`Ambil ${K.arco?'3 ember':'seember'} adukan`}; if (K.bak<=4) return {st:'aduk',t:'Stok aman. Siapkan adukan berikutnya'}; return {st:'bata',t:'Ambil bata untuk persediaan'}; };
  K.hasil=(penuh=true)=>{ const s=Math.min(1,K.jadi()/K.target()), k=['bata','aduk'].map(j=>K.T.reduce((a,x)=>a+x.kurang[j],0)), bagian=K.t/dur, dasar=hujan===2?75000:130000, bonus=!penuh||K.basah?0:s>=.85?20000:s>=.7?10000:s>=.55?5000:0; return {job:'kuli',skor:s,jadi:Math.round(K.jadi()),target:Math.round(K.target()),diam:Math.round(k[0]+k[1]),sebab:k[0]>k[1]?'bata':'adukan',rekor:Math.round(K.rekor),arco:K.arco,basah:K.basah,baris:[[hujan===2?'Upah setengah hari, proyek berhenti karena hujan':penuh?'Upah kuli harian, makan siang ditanggung':'Upah sebagian, pulang lebih awal',penuh?dasar:Math.round(dasar*bagian*.9/5000)*5000],...(bonus?[['Bonus dari Pak Darto, tembok cepat naik',bonus]]:[]),['Angkot pulang pergi',-10000]],capek:Math.round((hujan===2?24:40)*(penuh?1:Math.max(.3,bagian)))}; };
  return K;
}

/* ---------- ojol: kota kecil sebagai graf ---------- */
/* titik: [x, y dalam meter, nama]. Satu meter di sini mewakili 20 meter, supaya satu perjalanan setengah menit. */
const KOTA=(()=>{ const N=[[0,0,'Pasar'],[62,0,'Kampus'],[126,-4,'Stasiun'],[188,2,'Rumah Sakit'],[0,58,'Kos'],[64,60,'Alun-alun'],[126,54,'Mal'],[190,60,'Perumahan'],[4,118,'SMA 3'],[62,122,'Kelurahan'],[128,116,'Kantor Pajak'],[188,118,'Terminal']];
  const R=[[0,1,'biasa','Jl. Kenanga'],[1,2,'biasa','Jl. Kenanga'],[2,3,'gang','Gang Mangga'],[4,5,'besar','Jl. Raya Merdeka'],[5,6,'besar','Jl. Raya Merdeka'],[6,7,'besar','Jl. Raya Merdeka'],[8,9,'biasa','Jl. Melati'],[9,10,'gang','Gang Rambutan'],[10,11,'biasa','Jl. Melati'],[0,4,'biasa','Jl. Pasar'],[1,5,'biasa','Jl. Kampus'],[2,6,'gang','Gang Nangka'],[3,7,'biasa','Jl. Sehat'],[4,8,'gang','Gang Sawo'],[5,9,'biasa','Jl. Kelurahan'],[6,10,'besar','Jl. Pemuda'],[7,11,'biasa','Jl. Terminal'],[1,6,'besar','Jl. Pahlawan'],[5,10,'besar','Jl. Veteran'],[0,5,'gang','Gang Kelinci']].map(([a,b,j,n],i)=>({i,a,b,j,n,p:Math.hypot(N[a][0]-N[b][0],N[a][1]-N[b][1])}));
  return {N,R,lampu:[5,6,10],cari:(a,b)=>R.find(r=>r.a===a&&r.b===b||r.a===b&&r.b===a)}; })();
const LAJU={besar:[12.5,8,4.2],biasa:[10.5,7,4.2],gang:[6.5,6.5,6.5]}, KM=.02, MENIT=.4; // satu detik bermain = 0,4 menit
function Ojol({hujan=0,benih=1,tenaga=80}={}) {
  const r=acakBenih(benih), O={ hujan, di:4, macet:[], tutup:-1, ke:0, order:[], menit:0, jumlah:3, lubang:0, tolak:0, tamu:'' };
  const lepas=(l)=>l[Math.floor(r()*l.length)];
  const aduk=()=>{ O.macet=KOTA.R.map(e=>{ const x=r(); return e.j==='besar'?(x<.55?2:x<.85?1:0):e.j==='biasa'?(x<.12?2:x<.45?1:0):0; }); const g=KOTA.R.filter(e=>e.j==='gang'); O.tutup=r()<.55?lepas(g).i:-1; };
  O.laju=e=>LAJU[e.j][O.macet[e.i]]*(hujan===2?.92:1);
  O.waktu=L=>{ let t=1.5; for (let i=1;i<L.length;i++) { const e=KOTA.cari(L[i-1],L[i]); t+=e.p/O.laju(e); if (i<L.length-1) t+=1+(KOTA.lampu.includes(L[i])?2.2:0); } return t; };
  O.panjang=L=>{ let p=0; for (let i=1;i<L.length;i++) p+=KOTA.cari(L[i-1],L[i]).p; return p; };
  /* Dijkstra: cara aplikasi peta mencari jalan. Bobotnya boleh jarak, boleh waktu */
  O.rute=(a,b,bobot)=>{ const D=KOTA.N.map(()=>1/0), dari=[], sisa=new Set(KOTA.N.keys()); D[a]=0; while (sisa.size) { let u=-1; for (const x of sisa) if (u<0||D[x]<D[u]) u=x; sisa.delete(u); if (u===b||D[u]===1/0) break; for (const e of KOTA.R) { if (e.i===O.tutup||e.a!==u&&e.b!==u) continue; const v=e.a===u?e.b:e.a, d=D[u]+bobot(e,v); if (d<D[v]) { D[v]=d; dari[v]=u; } } } if (D[b]===1/0) return null; const L=[b]; while (L[0]!==a) L.unshift(dari[L[0]]); return L; };
  const wk=(e,v)=>e.p/O.laju(e)+1+(KOTA.lampu.includes(v)?2.2:0);
  O.pilihan=(a,b)=>{ const L=[O.rute(a,b,e=>e.p),O.rute(a,b,wk)], pakai=new Set(L.flatMap(l=>l.slice(1).map((x,i)=>KOTA.cari(l[i],x).i))); L.push(O.rute(a,b,(e,v)=>wk(e,v)*(pakai.has(e.i)?2.6:1))); const s=new Set(); return L.filter(l=>l&&!s.has(l.join())&&s.add(l.join())).map(l=>({l,m:O.panjang(l),km:O.panjang(l)*KM,t:O.waktu(l)})).filter((x,i,A)=>x.m<A[0].m*2.1).sort((x,y)=>x.m-y.m); };
  const NAMA=['Sari','Bimo','Ratih','Dimas','Ayu','Yoga','Lina','Fajar','Wulan','Reza'];
  /* tawaran: urutan pertama sengaja yang terpendek paling lambat, urutan kedua kebalikannya */
  O.tawar=()=>{ const jenis=lepas(['penumpang','penumpang','makanan','paket']), nama=lepas(NAMA); let c=null; for (let i=0;i<260;i++) { aduk(); const jarak=KOTA.R.filter(e=>e.i!==O.tutup&&(e.a===O.di||e.b===O.di)), e=lepas(jarak), dari=r()<.35?O.di:(e.a===O.di?e.b:e.a), ke=Math.floor(r()*12); if (ke===dari||ke===O.di) continue; const P=O.pilihan(dari,ke); if (P.length<2||P[0].m<112||P[0].m>255) continue; const cepat=P.slice().sort((x,y)=>x.t-y.t)[0], beda=P[0].t/cepat.t; const mau=O.order.length===0?beda>1.22:O.order.length===1?beda===1&&P[1].t/P[0].t>1.12:true; c={dari,ke,P,cepat}; if (mau) break; }
    const jemput=(c.dari===O.di?70:O.panjang(O.rute(O.di,c.dari,e=>e.p)))*KM*(.35+r()*.75), km=c.P[0].km, kali=hujan===2?1.25:1, ongkos=Math.round((km<=4?10500:10500+(km-4)*2650)*kali/500)*500; O.kini={...c,jenis,nama:'Kak '+nama,jemput,km,ongkos,menitJemput:jemput*2.4+1,rng:r()}; /* order kedua bisa jadi seseorang yang nanti kamu temui lagi */ if (O.tamu&&O.order.length===1) { const n=ORANG[O.tamu].n; Object.assign(O.kini,{jenis:'penumpang',tokoh:O.tamu,nama:/^(Pak|Bu) /.test(n)?n:'Kak '+n}); } return O.kini; };
  O.lewati=()=>{ O.tolak++; O.menit+=3; return O.tawar(); };
  /* hasil satu perjalanan. d: {detik, nabrak, lubang, langgar} */
  O.sampai=(pil,d)=>{ const w=O.kini, menit=d.detik*MENIT, ideal=w.cepat.t*1.12*MENIT, telat=Math.max(0,menit/ideal-1.12); O.lubang+=d.lubang; const b=Math.max(2,Math.min(5,5-d.nabrak*.6-d.lubang*.2-d.langgar*.8-Math.min(1.2,telat*1.6))), tip=b>=4.75&&w.rng>.35?w.rng>.75?5000:2000:0; const x={...w,pil,menit,bintang:Math.round(b*10)/10,tip,tercepat:pil.t<=w.cepat.t*1.03,hemat:(pil.t-w.cepat.t)*MENIT,...d}; O.order.push(x); O.menit+=menit+w.menitJemput; O.di=w.ke; return x; };
  O.hasil=(penuh=true)=>{ const n=O.order.length||0, kotor=O.order.reduce((a,x)=>a+x.ongkos,0), tip=O.order.reduce((a,x)=>a+x.tip,0), ef=n?O.order.reduce((a,x)=>a+Math.min(1.05,x.cepat.t*1.12*MENIT/x.menit),0)/n:.8, bt=n?O.order.reduce((a,x)=>a+x.bintang,0)/n:4.5, sisa=penuh?Math.max(6,Math.round((9.6+(hujan===2?1:0))*Math.min(1.06,.42+ef*.62)*(.72+bt*.056))):0, rata=n?kotor/n:11500, lain=Math.round(sisa*rata/500)*500, semua=kotor+lain, bensin=penuh?35000:12000, bocor=O.lubang>=3; return {job:'ojol',skor:Math.min(1,ef),n,sisa,bintang:Math.round(bt*10)/10,cepat:O.order.filter(x=>x.tercepat).length,order:O.order,tolak:O.tolak,baris:[[`${n} order di jam sibuk, yang kamu jalani tadi`,kotor],...(tip?[['Tip dari penumpang',tip]]:[]),...(sisa?[[`${sisa} order sampai sore, dihitung dari caramu bekerja`,lain]]:[]),['Potongan aplikasi 8%',-Math.round(semua*.08/100)*100],['Bensin',-bensin],...(bocor?[['Tambal ban, kebanyakan kena lubang',-18000]]:[]),...(penuh?[['Parkir dan es teh',-6000]]:[])],capek:30}; };
  O.menitAwal=6.5*60; O.jam=()=>(O.menitAwal+O.menit)/60; return O;
}

/* ---------- hari, uang, dan tenaga ---------- */
const MAKAN=[['telur','Nasi telur, masak sendiri',8000,8,'Rice cooker, telur dua, kecap. Hemat, tapi cepat lapar lagi.'],['tempe','Warteg: sayur, tahu, tempe',13000,15,'Nasinya boleh nambah setengah.'],['ayam','Warteg: nasi ayam',20000,22,'Tenaga paling cepat pulih.']];
const LANGIT=['cerah','mendung','hujan'];
const Hari={
  cuaca:(h=G.hari)=>{ if (h<=2) return 0; const x=acakBenih(h*13+5); x(); const v=x(); return v<.6?0:v<.82?1:2; },
  pagi:()=>G.siap&&G.jam<11&&G.kerjaHari!==G.hari,
  wajib:()=>Hari.pagi()&&!Object.keys(G.kerja).length,
  catat(t,n) { G.uang=Math.max(0,G.uang+n); G.kas.push([G.hari,t,n]); if (G.kas.length>40) G.kas.splice(0,G.kas.length-40); },
  lemah:()=>G.tenaga<25,
  terima(h) { const net=h.baris.reduce((a,x)=>a+x[1],0), nama=JOB[h.job].n; Hari.catat(nama,net); G.kerjaHari=G.hari; G.jam=h.job==='kuli'&&h.capek<30?14:17; G.tenaga=Math.max(0,G.tenaga-h.capek); G.kali[h.job]=(G.kali[h.job]||0)+1; G.upah=net; Main.capkan('harian'); if (Object.keys(JOB).every(k=>G.kali[k])) Main.capkan('serba'); Main.simpan(); return net; },
  makan(id) { const m=MAKAN.find(x=>x[0]===id); Hari.catat('Makan malam',-Math.min(G.uang,m[2])); G.tenaga=Math.min(100,G.tenaga+m[3]); G.jam=Math.max(18,G.jam); Main.simpan(); },
  libur() { Hari.catat('Makan seharian di kos',-Math.min(G.uang,25000)); G.kerjaHari=G.hari; G.tenaga=Math.min(100,G.tenaga+28); G.jam=9; Main.simpan(); },
  cepat(job) { if (Usaha.buat[job]) return Usaha.cepat(job); const c=Hari.cuaca(); if (job==='kuli') { const d=c===2; return {job,kilat:1,skor:.8,baris:[[d?'Upah setengah hari, proyek berhenti karena hujan':'Upah kuli harian, makan siang ditanggung',d?75000:130000],['Angkot pulang pergi',-10000]],capek:d?24:40}; } const n=c===2?13:12, k=n*(c===2?14000:11500); return {job,kilat:1,skor:.8,baris:[[`${n} order dari pagi sampai sore`,k],['Potongan aplikasi 8%',-Math.round(k*.08/100)*100],['Bensin',-35000],['Parkir dan es teh',-6000]],capek:30}; },
  kosTelat:()=>G.siap&&G.hari>=G.kos,
  bayarKos(minggu) { const h=minggu?160000:600000; if (G.uang<h) return false; Hari.catat(minggu?'Kos seminggu':'Kos sebulan',-h); G.kos=Math.max(G.kos,G.hari)+(minggu?7:30); G.tempo=0; Main.simpan(); return true; },
  tempo() { G.kos=G.hari+3; G.tempo++; Main.simpan(); }
};
const JOB={kuli:{n:'Kuli bangunan',w:'darto'},ojol:{n:'Driver ojol',w:'ojol'},warung:{n:'Jaga warung',w:'yati'},gudang:{n:'Kurir gudang'},katering:{n:'Cuci piring katering'},servis:{n:'Bantu servis HP'}};
/* pekerjaan dibuka satu per satu supaya hari-hari pertama tidak membingungkan */
const BUKA={kuli:2,ojol:2,warung:3,gudang:4,katering:5,servis:6};

/* pelajaran IT yang terselip di pekerjaan hari itu: judul, isi, istilah, lalu satu pertanyaan */
const SELIP={
kuli:[
  h=>({j:'Kenapa tukang bisa berhenti?',t:`${h.diam>3?`Hari ini tukang berhenti sekitar ${h.diam} detik, paling sering karena kehabisan <b>${h.sebab}</b>. Menambah ${h.sebab==='bata'?'adukan':'bata'} sebanyak apa pun tidak akan menolong.`:'Hari ini tukang hampir tidak pernah berhenti, karena kamu selalu mengisi yang paling dulu habis.'} Bagian paling lambat menentukan kecepatan semuanya. Di IT namanya <b>bottleneck</b>.`,q:'Aplikasi terasa lambat karena basis datanya kewalahan. Mana yang paling menolong?',o:['Mengganti warna tombolnya','Memperbaiki kueri yang membebani basis data','Menambah gambar supaya menarik'],b:1,k:'Betul. Cari dulu bagian yang paling lambat, baru perbaiki. Memperbaiki bagian lain tidak terasa.'}),
  h=>({j:'Sepuluh bata, atau tiga puluh sekaligus?',t:`Dengan tangan, 30 bata berarti tiga kali bolak-balik. Dengan arco, cukup sekali. ${h.arco?'Kamu sudah merasakan bedanya.':'Tadi arcomu menganggur, besok coba dipakai.'} Yang mahal bukan batanya, tetapi <b>perjalanannya</b>. Di IT namanya <b>batching</b>.`,q:'Programmu harus menyimpan 1.000 baris ke server. Cara tercepat?',o:['Kirim satu per satu, 1.000 kali','Kirim berkelompok, misalnya 100 baris sekali kirim','Kirim semuanya lewat foto'],b:1,k:'Tepat. Setiap perjalanan ke server punya ongkos. Dikelompokkan, ongkosnya dibayar 10 kali saja.'}),
  h=>({j:'Tumpukan kecil di samping tukang',t:`Stok di samping tukang membuatnya tetap bekerja walau kamu sedang jauh. ${h.rekor>25?`Rekor lancarmu hari ini ${h.rekor} detik.`:'Tanpa stok, terlambat sedikit saja langsung terasa.'} Di IT ini disebut <b>antrean</b> atau <b>buffer</b>: dua bagian dengan kecepatan berbeda tidak perlu saling menunggu.`,q:'Pesanan masuk 500 sekaligus, padahal sistem hanya sanggup 50 per menit. Sebaiknya?',o:['Tolak 450 pesanan','Masukkan ke antrean, lalu proses sesuai kemampuan','Matikan sistemnya'],b:1,k:'Benar. Antrean menahan lonjakan tanpa kehilangan pesanan.'})],
ojol:[
  h=>({j:'Terdekat belum tentu tercepat',t:`Kamu memilih rute tercepat di ${h.cepat} dari ${h.n} order. Aplikasi peta melakukan hal yang sama: setiap ruas jalan diberi angka <b>waktu</b>, bukan cuma jarak, lalu dicari jumlah terkecilnya. Peta jalan seperti ini disebut <b>graf</b>, dan salah satu cara mencarinya bernama <b>Dijkstra</b>.`,q:'Supaya rute yang dipilih menghindari macet, angka di setiap ruas sebaiknya berisi apa?',o:['Panjang jalannya saja','Perkiraan waktu tempuh saat ini','Jumlah huruf di nama jalannya'],b:1,k:'Tepat. Ganti bobotnya, jawabannya ikut berubah, padahal petanya sama.'}),
  h=>({j:'Rupiah per menit',t:`Ongkos besar tidak selalu menguntungkan kalau jemputnya jauh. Yang adil dibandingkan adalah <b>ongkos dibagi semua waktunya</b>, termasuk menjemput. Di IT ini disebut memilih <b>metrik</b>: ukuran yang salah membuat keputusan yang salah.`,q:'Order A Rp15.000 selesai 25 menit. Order B Rp11.000 selesai 12 menit. Mana yang lebih menguntungkan per menit?',o:['Order A, karena ongkosnya lebih besar','Order B, sekitar Rp900 per menit','Sama saja'],b:1,k:'Betul. A hanya Rp600 per menit, B sekitar Rp917.'}),
  h=>({j:'Peta yang basi',t:`Macet pagi ini berbeda dengan macet lima menit lalu. Kalau aplikasi menyimpan data lama terlalu lama, rutenya salah. Data simpanan sementara disebut <b>cache</b>, dan setiap cache butuh <b>batas umur</b>.`,q:'Data mana yang paling aman disimpan lama di cache?',o:['Kemacetan saat ini','Nama jalan','Posisi driver'],b:1,k:'Benar. Nama jalan jarang berubah. Kemacetan dan posisi driver berubah tiap menit.'})]
};
if (typeof module!=='undefined') module.exports={Kuli,Ojol,KOTA,TEMPAT_KULI,LAJU,MENIT,KM,Hari,SELIP,MAKAN};
