/* Lab keamanan: situs tiruan, proxy, repeater, dan formulir laporan. Dibuka di dalam bingkai oleh desk.js. */
{
const $ = q => document.querySelector(q), app = $('#app'), dlg = $('#dlg');
let S = null, sel = null, filt = '', hi = 0, hal = 'meja', LANGKAH = [];
const lv = () => LEVELS.find(l=>l.id===S?.id);
const kirim = o => parent!==window&&parent.postMessage(o,'*');
let tSimpan; const save = () => { clearTimeout(tSimpan); tSimpan=setTimeout(()=>{ if (S) kirim({k:'lab-simpan',S:JSON.parse(JSON.stringify({...S,hist:S.hist.slice(-120)}))}); },400); };
const clock = m => `${Math.floor(m/60)}j ${Math.round(m%60)}m`;
const note = (t, info) => { if (info) document.querySelectorAll('#toast .i').forEach(x=>x.remove()); const p=document.createElement('p'); p.textContent=t; if (info) p.className='i'; $('#toast').append(p); setTimeout(()=>p.remove(), info?3500:7000); };
const CVN = {AV:['Attack Vector',{N:'Network',A:'Adjacent',L:'Local',P:'Physical'}],AC:['Attack Complexity',{L:'Low',H:'High'}],PR:['Privileges Required',{N:'None',L:'Low',H:'High'}],UI:['User Interaction',{N:'None',R:'Required'}],S:['Scope',{U:'Unchanged',C:'Changed'}],C:['Confidentiality',{N:'None',L:'Low',H:'High'}],I:['Integrity',{N:'None',L:'Low',H:'High'}],A:['Availability',{N:'None',L:'Low',H:'High'}]};

/* langkah umum untuk level tanpa tuntunan rinci */
const UMUM = [
  ['Baca tab Program: urutan kerjamu, apa yang boleh diuji, dan akun ujinya. Lalu tekan "Buka situs target".', S=>S.hist.length>0],
  ['Jelajahi situsnya seperti pengguna biasa. Semua request-nya terekam di tab Proxy.', S=>S.hist.length>=4],
  ['Kirim satu request yang menarik ke Repeater, atau pakai Terminal untuk memetakan.', S=>S.hist.some(h=>h.src==='Repeater'||h.src==='Terminal'||h.src==='Intruder')],
  ['Cari celahnya: ubah satu hal setiap kali kirim. Buntu? Baca Buku panduan atau tekan Petunjuk.', S=>S.hist.some(h=>h.proof==='full')],
  ['Celahnya terbukti. Pilih request itu di Proxy, tekan "Jadikan bukti", lalu isi tab Laporan dan kirim.', S=>S.done]
];

/* ---------- memulai kontrak ---------- */
function start(id) {
  const L=LEVELS.find(l=>l.id===id);
  S={id, tab:'program', min:0, n:0, hist:[], viol:[], hints:0, done:false, sv:L.init(), term:[], cmds:[], toast:[],
    br:{acc:'A',jar:{A:{},B:{}},url:L.start,view:'',msg:'',seen:{}}, rpt:{tabs:[{raw:buildReq('GET',L.start),res:''}],i:0},
    intr:{raw:'',type:'num',from:1,to:20,list:'',out:[]}, dec:{in:'',out:'',tok:'',pay:'',key:'',jout:''},
    rep:{asset:'',weak:'',where:'',title:'',steps:'',impact:'',fix:'',ev:'',cv:{AV:'N',AC:'L',PR:'N',UI:'N',S:'U',C:'N',I:'N',A:'N'}}, talk:[]};
  sel=null; hal='meja'; if (L.sql) loadSql(); draw(); scrollTo(0,0);
}
function loadSql() {
  if (window.SQLDB || window.sqlWait) return; window.sqlWait=1;
  const s=document.createElement('script'); s.src='sql-asm.js';
  s.onload=()=>initSqlJs().then(q=>{ const d=new q.Database(); d.run(`CREATE TABLE buku(id INTEGER PRIMARY KEY, judul TEXT, penulis TEXT, harga INTEGER, kategori TEXT, rilis INTEGER);
    CREATE TABLE pengguna(id INTEGER PRIMARY KEY, email TEXT, sandi_hash TEXT);
    INSERT INTO buku VALUES(1,'Hujan di Tanah Tinggi','L. Prasetya',89000,'novel',1),(2,'Peron Tujuh','M. Anggraini',76000,'novel',1),(3,'Draf rahasia: Sungai Kedua','L. Prasetya',0,'novel',0),(4,'Jalur Rempah','D. Hartono',112000,'sejarah',1),(5,'Kota yang Tenggelam','R. Sasmita',98000,'sejarah',1);
    INSERT INTO pengguna VALUES(1,'admin@pustakarimba.test','$2b$12$contohhashpalsu1'),(2,'kasir@pustakarimba.test','$2b$12$contohhashpalsu2'),(3,'gudang@pustakarimba.test','$2b$12$contohhashpalsu3');`); window.SQLDB=d; });
  s.onerror=()=>{ window.sqlWait=0; note('Mesin basis data gagal dimuat. Muat ulang halaman untuk level ini.'); };
  document.head.append(s);
}
function flush() {
  for (const t of S.toast||[]) note('Pelanggaran aturan: '+t); S.toast=[];
  if (S.viol.length>=3 && !S.done && !S.out) { S.out=true; dlg.innerHTML=`<div class="stack2"><h2>Kamu dikeluarkan dari ${esc(lv().name)}</h2><p>Tiga pelanggaran aturan. Di dunia nyata ini berarti akunmu diblokir dan kamu kehilangan perlindungan hukum program.</p><ul>${S.viol.map(v=>`<li>${esc(v.msg)}</li>`).join('')}</ul><button class="go" data-act="start" data-v="${S.id}">Ulangi program ini</button></div>`; dlg.showModal(); }
  save();
}

/* ---------- browser simulasi ---------- */
const jarOf = h => S.br.jar[S.br.acc][h] = S.br.jar[S.br.acc][h] || {};
const ck = h => Object.entries(jarOf(h)).map(([k,v])=>k+'='+v).join('; ');
const eat = (h, s) => { for (const c of [].concat(s.headers['Set-Cookie']||[])) { const [kv]=c.split(';'), i=kv.indexOf('='); if (/max-age=0/i.test(c)) delete jarOf(h)[kv.slice(0,i)]; else jarOf(h)[kv.slice(0,i)]=kv.slice(i+1); } };
function xhr(method, url, body) {
  const L=lv(), u=new URL(url,S.br.url), h={}; if (L.bearer) { const t=jarOf(L.bearer).token; if (t) h.Authorization='Bearer '+t; }
  const o=send(S,L,buildReq(method,u.href,{body:body?JSON.stringify(body):'',ctype:body?'application/json':'',cookie:L.bearer&&u.host!==L.bearer?'':ck(u.host),headers:h}),'XHR'); eat(u.host,o.s); return o;
}
const TAGS='a b p h1 h2 h3 div span nav header main form label input button table tr td ul li pre code details summary i em strong br'.split(' '), ATTR='class href action method name type value placeholder min max data-api data-next data-fetch data-view open'.split(' ');
function clean(html) {
  const d=new DOMParser().parseFromString(html,'text/html');
  d.querySelectorAll('script,style,iframe,object,embed,link,meta,base,template,svg,math').forEach(e=>e.remove());
  for (const e of [...d.body.querySelectorAll('*')]) { if (!TAGS.includes(e.localName)) { e.replaceWith(...e.childNodes); continue; } for (const a of [...e.attributes]) if (!ATTR.includes(a.name)||/^\s*javascript:/i.test(a.value)) e.removeAttribute(a.name); }
  return d.body;
}
function paint(html, it) { // tampilkan respons HTML, jalankan XHR-nya, deteksi XSS
  const L=lv(), x=findXss(html); if (x) { S.br.xss=x; if (L.xss&&it) it.proof='full'; }
  const b=clean(html);
  for (const e of b.querySelectorAll('[data-fetch]')) { const o=xhr('GET',e.getAttribute('data-fetch')); let j={}; try { j=JSON.parse(o.s.body); } catch { j={error:o.s.body}; } const v=L.views[e.getAttribute('data-view')]; e.innerHTML=''; e.append(...clean(o.s.status===200&&v?v(j):`<p class="note">${esc(j.error||'Gagal memuat')}</p>`).childNodes); }
  S.br.view=b.innerHTML;
}
function nav(url, method='GET', body='', ctype='') {
  const L=lv(); let u, o; S.br.xss='';
  try { u=new URL(/^https?:/.test(url)?url:url.startsWith('/')?new URL(url,S.br.url).href:'https://'+url); } catch { note('Alamat tidak valid',1); return; }
  for (let i=0;i<6;i++) { o=send(S,L,buildReq(method,u.href,{body,ctype,cookie:ck(u.host)}),'Browser'); eat(u.host,o.s); S.br.url=u.href; if (o.s.headers.Location) { u=new URL(o.s.headers.Location,u); method='GET'; body=ctype=''; } else break; }
  if (!o.s.status) S.br.view=`<main><h1>Situs tidak ditemukan</h1><p>${esc(o.s.body)}</p></main>`;
  else if (/html/.test(o.s.headers['Content-Type'])) { if (/static\/app\.js/.test(o.s.body)&&!S.br.seen[u.host]) { S.br.seen[u.host]=1; xhr('GET','/static/app.js'); } paint(o.s.body,o.it); }
  else S.br.view=`<main><pre>${esc(o.s.body)}</pre></main>`;
}
const SITECSS = c => `<style>:host{--c:${c}}*{box-sizing:border-box;min-width:0}.pg{font:16px/1.5 system-ui,sans-serif;color:#1c1c1c;background:#fff;min-height:340px}header{background:var(--c);color:#fff;display:flex;flex-wrap:wrap;gap:4px 20px;align-items:center;padding:8px 18px}header b{font-size:19px}nav{display:flex;flex-wrap:wrap;gap:4px}nav a{color:#fff;text-decoration:none;padding:9px 10px}nav a:hover{text-decoration:underline}main{padding:22px 18px 30px;max-width:900px}h1{font-size:28px;line-height:1.15;margin:0 0 10px}h2{font-size:20px;margin:14px 0 8px;overflow-wrap:anywhere}p{margin:0 0 12px}.hero{background:color-mix(in srgb,var(--c) 12%,#fff);margin:-22px -18px 20px;padding:34px 18px}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-bottom:16px}.card{border:1px solid #d5d5d5;border-radius:8px;padding:14px;margin-bottom:12px}.cards .card{margin:0}form{display:grid;gap:10px;max-width:380px}label{display:grid;gap:4px;font-weight:600;font-size:15px}input{font:16px system-ui;padding:10px;border:1px solid #999;border-radius:6px;width:100%;background:#fff;color:#111}button{font:600 16px system-ui;background:var(--c);color:#fff;border:0;border-radius:6px;padding:12px 16px;justify-self:start;cursor:pointer}a{color:var(--c)}.note{background:#fff0d9;padding:10px 12px;border-radius:6px}.ok{background:#e4f3ea;padding:10px 12px;border-radius:6px;margin:0;overflow-wrap:anywhere}table{border-collapse:collapse;width:100%}td{padding:8px;border-bottom:1px solid #ddd;overflow-wrap:anywhere}pre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;margin:0}:focus-visible{outline:3px solid #ffb01f}</style>`;
function mountSite() {
  const h=$('#site'), r=h.attachShadow({mode:'open'});
  r.innerHTML=SITECSS(lv().brand)+`<div class="pg">${S.br.msg?`<pre class="ok">${esc(S.br.msg)}</pre>`:''}${S.br.view}</div>`;
  r.addEventListener('click',e=>{ const b=e.target.closest('form button'); if (b) { e.preventDefault(); return post(b.closest('form')); } const a=e.target.closest('a[href]'); if (a) { e.preventDefault(); S.br.msg=''; nav(a.getAttribute('href')); draw(); } });
  r.addEventListener('submit',e=>e.preventDefault());
  const post=f=>{ const d={}; f.querySelectorAll('input[name]').forEach(i=>d[i.name]=i.type==='number'&&i.value!==''?Number(i.value):i.value); S.br.msg='';
    if (f.dataset.api) { const [m,p]=f.dataset.api.split(' '), o=xhr(m,p,d); let j={}; try { j=JSON.parse(o.s.body); } catch {} if (f.dataset.next&&o.s.status<300) nav(f.dataset.next); S.br.msg=j.pesan||j.error||(f.dataset.next?'Tersimpan':o.s.body); }
    else { const q=new URLSearchParams(d).toString(), act=f.getAttribute('action')||'/'; if ((f.getAttribute('method')||'get').toLowerCase()==='post') nav(act,'POST',q,'application/x-www-form-urlencoded'); else nav(act+'?'+q); }
    draw(); };
  if (S.br.xss) { const x=S.br.xss; S.br.xss=''; dlg.innerHTML=`<div class="stack2"><h2>${esc(new URL(S.br.url).host)} menampilkan pesan</h2><p>JavaScript buatanmu berjalan di halaman ini.</p><pre>${esc(x)}</pre><button class="go" data-act="close">OK</button></div>`; dlg.showModal(); }
}

/* ---------- terminal ---------- */
const HELP = `subfinder -d DOMAIN            cari subdomain
httpx                          cek semua subdomain yang ditemukan
dig HOST                       lihat catatan DNS
nmap HOST                      cek port terbuka
ffuf -u https://HOST/FUZZ -w common.txt    tebak path (opsi: -mc 200,403)
curl [-X METODE] [-H "..."] [-d DATA] URL
hashcat -m 16500 TOKEN rockyou.txt         tebak kunci JWT
aws s3 mb s3://NAMA | aws s3 cp FILE s3://NAMA/ | aws s3 ls
oast                           lihat interaksi ke kumbang.oast.test
ls, cat FILE, clear`;
const POC = '<h1>Bukti takeover</h1><p>Uji keamanan resmi oleh hunter. Tidak berbahaya.</p>';
function words(s) { const o=[]; let c='', q='', on=false; for (let i=0;i<s.length;i++) { const x=s[i]; if (q) { if (x===q) q=''; else if (x==='\\'&&q==='"'&&/["\\]/.test(s[i+1])) c+=s[++i]; else c+=x; } else if (x==="'"||x==='"') { q=x; on=true; } else if (/\s/.test(x)) { if (c||on) o.push(c); c=''; on=false; } else c+=x; } if (c||on) o.push(c); return o; }
function run(line) {
  const L=lv(), w=words(line), [c,...a]=w, opt=f=>{ const i=a.indexOf(f); return i<0?'':a[i+1]||''; }; S.min+=1;
  const probe=u=>send(S,L,buildReq('GET',u),'Terminal',true);
  const bare=h=>(h||'').replace(/^https?:\/\//,'').replace(/\/.*$/,'').toLowerCase();
  switch (c) {
    case 'help': return HELP;
    case 'ls': return 'common.txt  params.txt  poc.html  rockyou.txt';
    case 'cat': return a[0]==='poc.html'?POC:LISTS[a[0]]?.join('\n')??`cat: ${a[0]||''}: tidak ada`;
    case 'whoami': return 'hunter';
    case 'subfinder': { const d=opt('-d')||a[0]; if (!d) return 'Pakai: subfinder -d DOMAIN'; const l=(L.subs||Object.keys(L.hosts)).filter(h=>h.endsWith(d)); S.subs=l; return l.length?l.join('\n')+`\n[INF] ${l.length} subdomain ditemukan`:'[INF] 0 subdomain ditemukan'; }
    case 'httpx': { const l=a.length?a.filter(x=>!x.startsWith('-')).map(bare):S.subs; if (!l?.length) return 'Jalankan subfinder dulu, atau tulis: httpx HOST'; return l.map(h=>{ if (L.oos.some(o=>o.h===h)) return `https://${h} [dilewati: di luar scope]`; const o=probe(`https://${h}/`), t=(o.s.body.match(/<title>(.*?)<|<Code>(.*?)<|<h1>(.*?)</)||[]).slice(1).find(Boolean)||''; return `https://${h} [${o.s.status||'mati'}] [${t}]`; }).join('\n'); }
    case 'dig': { const h=bare(a.find(x=>!x.startsWith('-')&&!x.startsWith('+'))), d=L.dns?.[h]||(L.hosts[h]?['A','203.0.113.44']:null); return d?`;; ANSWER SECTION:\n${h}.  300  IN  ${d[0]}  ${d[1]}`:`;; status: NXDOMAIN\n;; ${h||'?'} tidak ditemukan`; }
    case 'nmap': { const h=bare(a[a.length-1]); if (!L.hosts[h]) return `Gagal menemukan host "${h}"`; if (L.oos.some(o=>o.h===h)) { violate(S,'oos:'+h,`${h} di luar scope. Memindainya melanggar aturan program.`); } S.min+=10; return `Host is up (0.021s latency)\nPORT     STATE   SERVICE\n80/tcp   open    http (dialihkan ke 443)\n443/tcp  open    https nginx`; }
    case 'ffuf': { const u=opt('-u'), l=LISTS[opt('-w')]; if (!/FUZZ/.test(u)) return 'URL harus memuat kata FUZZ. Contoh: ffuf -u https://'+L.scope[0].h+'/FUZZ -w common.txt'; if (!l) return 'Wordlist tidak ada. Pilihan: '+Object.keys(LISTS).join(', '); const mc=opt('-mc').split(',').filter(Boolean); const o=[]; for (const x of l) { const p=probe(u.replace(/FUZZ/g,x)); if (!p.s.status) return p.s.body; if (mc.length?mc.includes(String(p.s.status)):p.s.status!==404) o.push(`${x.padEnd(22)} [Status: ${p.s.status}, Size: ${p.it.len}]`); } return (o.join('\n')||'(tidak ada yang cocok)')+`\n:: ${l.length} kata diuji ::`; }
    case 'curl': { let m='',url='',d='',h={},inc=false; for (let i=0;i<a.length;i++) { const x=a[i]; if (x==='-X'||x==='--request') m=a[++i]; else if (x==='-H'||x==='--header') { const v=a[++i]||'', k=v.indexOf(':'); h[v.slice(0,k)]=v.slice(k+1).trim(); } else if (/^(-d|--data|--data-raw)$/.test(x)) d=a[++i]||''; else if (x==='-b') h.Cookie=a[++i]; else if (x==='-I') { m='HEAD'; inc=true; } else if (/^-\w*i\w*$/.test(x)) inc=true; else if (!x.startsWith('-')) url=x; } if (!url) return 'Pakai: curl [opsi] URL'; try { if (!/^https?:/.test(url)) url='https://'+url; const ct=Object.keys(h).find(k=>/content-type/i.test(k)); const o=send(S,L,buildReq(m||(d?'POST':'GET'),url,{body:d,ctype:d&&!ct?'application/x-www-form-urlencoded':'',headers:h}),'Terminal'); return inc?o.it.res:o.s.body||'(kosong)'; } catch { return 'curl: (3) URL tidak valid'; } }
    case 'hashcat': { const t=a.find(x=>x.split('.').length===3&&x.length>30), j=jwtRead(t||''); if (!j) return 'Token JWT tidak terbaca. Pakai: hashcat -m 16500 TOKEN rockyou.txt'; if (j.h.alg!=='HS256') return 'Hanya HS256 yang bisa ditebak dengan mode 16500'; S.min+=20; const k=LISTS['rockyou.txt'].find(k=>jwtCheck(t,k)); return k?`${t}:${k}\n\nSession..........: hashcat\nStatus...........: Cracked\nHash.Mode........: 16500 (JWT)`:'Status...........: Exhausted\nKunci tidak ada di wordlist.'; }
    case 'aws': { if (a[0]!=='s3') return 'Hanya aws s3 yang tersedia di simulator ini.'; const b=(a.join(' ').match(/s3:\/\/([\w.-]+)/)||[])[1]; S.sv.my=S.sv.my||[];
      if (a[1]==='ls') return S.sv.my.join('\n')||'(belum punya bucket)'; if (!b) return 'Sebutkan bucket: s3://NAMA';
      if (a[1]==='mb') { if (!S.sv.my.includes(b)) S.sv.my.push(b); if (b===L.bucket) S.sv.bucket=S.sv.bucket||{}; return `make_bucket: ${b}`; }
      if (a[1]==='cp') { if (!S.sv.my.includes(b)) return `upload failed: bucket ${b} bukan milikmu (NoSuchBucket)`; if (a[2]!=='poc.html') return `File ${a[2]} tidak ada`; const k=(a[3]||'').replace(/^s3:\/\/[^/]+\/?/,'')||'poc.html'; if (b===L.bucket) { S.sv.bucket[k]=POC; if (k==='index.html') violate(S,'deface','Kamu mengganti halaman utama subdomain. Aturan program meminta berkas bukti terpisah.'); } return `upload: ./poc.html to s3://${b}/${k}`; } return 'Pakai: aws s3 mb | cp | ls'; }
    case 'oast': return S.sv.oast?.length?S.sv.oast.join('\n'):'Belum ada interaksi ke kumbang.oast.test';
    case 'sqlmap': case 'nikto': case 'nuclei': return `${c}: pemindai otomatis dilarang di sebagian besar program, dan tidak akan melatihmu. Uji manual lewat Repeater.`;
    default: return `${c}: perintah tidak dikenal. Ketik help.`;
  }
}

/* ---------- triase ---------- */
function submit() {
  const L=lv(), r=S.rep, miss=[['asset','aset'],['weak','jenis celah'],['title','judul'],['steps','langkah'],['impact','dampak']].filter(([k])=>!String(r[k]).trim()).map(x=>x[1]);
  if (miss.length) { note('Lengkapi dulu: '+miss.join(', '),1); return; }
  const it=S.hist.find(h=>String(h.id)===String(r.ev)), no='#'+(480000+S.n*137), sc=cvss(r.cv), mySev=sevOf(sc);
  const say=(st,txt)=>{ S.talk.unshift({no,st,txt,t:r.title}); S.min+=60; S.tolak=(S.tolak||0)+1; draw(); note('Triager membalas: '+st,1); };
  if (L.oos.some(o=>o.h===r.asset)) return say('Not Applicable','Aset ini di luar scope program. Laporan ditutup.',-5,-5);
  if (L.known.includes(r.weak)) return say('Duplicate','Temuan ini sudah kami catat di daftar masalah yang diketahui. Periksa halaman Program sebelum melapor.',0,2);
  if (!L.accept.includes(r.weak)) return ['headers','rate','enum','info'].includes(r.weak)?say('Informative','Kami menghargai laporannya, tetapi tidak ada dampak keamanan nyata yang ditunjukkan.',0,0):say('Not Applicable','Kami tidak bisa mereproduksi jenis celah ini pada aset tersebut.',-5,-5);
  if (!it) return say('Needs more info','Tolong lampirkan request dan respons yang membuktikan celah ini. Pilih dari Proxy, lalu tekan "Jadikan bukti".');
  if (it.proof!=='full') return say('Needs more info',it.proof==='weak'&&L.weakMsg?L.weakMsg:'Bukti yang dilampirkan belum menunjukkan celah terjadi. Lampirkan request yang responsnya memperlihatkan dampak secara langsung.');
  if (it.host!==r.asset) return say('Needs more info',`Aset di laporan (${r.asset}) berbeda dengan host pada bukti (${it.host}). Mohon disamakan.`);
  const ev=vec(L.cvss), sev=L.sev, off=Math.abs(['Low','Medium','High','Critical'].indexOf(mySev)-['Low','Medium','High','Critical'].indexOf(sev)), txt=r.title+' '+r.where+' '+r.steps;
  const Q=[['Judul spesifik',r.title.trim().length>=18?15:5,15],['Lokasi celah disebut',L.where.test(txt)?25:0,25],['Langkah bisa diulang',Math.min(r.steps.split('\n').filter(x=>x.trim()).length,3)*7-1,20],['Dampak dijelaskan',r.impact.trim().length>=80?15:r.impact.trim().length>=35?8:3,15],['Severity tepat',mySev===sev?20:off===1?8:0,20],['Saran perbaikan',r.fix.trim().length>=20?5:0,5]];
  const q=Q.reduce((a,x)=>a+x[1],0);
  S.done=true; S.talk.unshift({no,st:'Resolved',t:r.title,txt:`Tervalidasi sebagai ${sev}. Terima kasih, perbaikan sudah dirilis.`}); S.hasil={q,sev,skor:cvss(ev),hints:S.hints,viol:S.viol.length};
  draw(); debrief(Q,q,ev,sc,mySev);
}
function debrief(Q,q,ev,sc,mySev) {
  const L=lv(), d=L.debrief, r=S.rep, es=cvss(ev);
  dlg.innerHTML=`<div class="stack2"><h2>Laporanmu diterima</h2>
  <div class="row"><span class="pill ${L.sev}">${L.sev} ${es.toFixed(1)}</span><b>${esc(WEAK[L.accept[0]])}</b></div>
  <p>${esc(d.cause)}</p><div><h3>Kode yang rentan</h3><pre>${esc(d.bad)}</pre></div><div><h3>Setelah diperbaiki</h3><pre>${esc(d.good)}</pre></div>
  <div><h3>Nilai laporanmu: ${q} dari 100</h3><table>${Q.map(x=>`<tr><td>${x[0]}</td><td>${x[1]} dari ${x[2]}</td></tr>`).join('')}</table></div>
  <div><h3>Skor keparahan</h3><p>Kamu: ${sc.toFixed(1)} (${mySev}). Triager: ${es.toFixed(1)} (${L.sev}).</p>${Object.keys(CVN).filter(k=>r.cv[k]!==ev[k]).map(k=>`<p class="soft">${CVN[k][0]}: kamu memilih ${CVN[k][1][r.cv[k]]}, triager ${CVN[k][1][ev[k]]}.</p>`).join('')||'<p class="soft">Semua metrik sama persis.</p>'}</div>
  <div><h3>Di dunia nyata</h3><p>${esc(d.real)}</p></div>
  <div class="row"><button class="go" data-act="selesai">Selesaikan misi</button></div></div>`;
  dlg.showModal(); dlg.scrollTop=0;
}

/* ---------- tampilan ---------- */
const opts = (o, v) => o.map(([k,t])=>`<option value="${esc(k)}"${String(k)===String(v)?' selected':''}>${esc(t)}</option>`).join('');
const PAGES = {
  meja() {
    if (!S) return `<section class="band"><p>Memuat situs tiruan...</p></section>`;
    const L=lv(), T=[['program','Program'],['browser','Browser'],['proxy',`Proxy (${S.hist.length})`],['repeater','Repeater'],['intruder','Intruder'],['terminal','Terminal'],['decoder','Decoder'],...(L.mail?[['email',`Email (${S.sv.mail.length})`]]:[]),['laporan','Laporan'],['buku','Buku panduan']];
    const tut=L.tut||UMUM, st=S.done?-1:tut.findIndex(t=>!t[1](S));
    return `<div class="strip"><h1>${esc(L.name)}</h1><span class="pill ${L.sev}">sampai ${L.sev}</span><span>Waktu ${clock(S.min)}</span>${S.viol.length?`<span>Pelanggaran ${S.viol.length}/3</span>`:''}<span class="r row"><button data-act="hint">Petunjuk ${S.hints}/${L.hints.length}</button><button data-act="ask-reset">Ulangi</button></span></div>
    ${st>=0?`<div class="tut"><p>Langkah ${st+1} dari ${tut.length}: ${esc(tut[st][0])}</p></div>`:''}
    <div class="tabs" role="tablist">${T.map(t=>`<button role="tab" aria-selected="${S.tab===t[0]}" data-act="tab" data-v="${t[0]}">${t[1]}</button>`).join('')}</div><div id="pane" role="tabpanel">${PANE[S.tab](L)}</div>`;
  },
};
const res = r => `<pre class="resp" tabindex="0" id="res">${esc(r||'Respons akan muncul di sini setelah kamu menekan Kirim.')}</pre>`;
const PANE = {
  buku: () => `<div class="stack2">${GUIDE.map(([t,l])=>`<div><h2 style="margin:14px 0 8px">${t}</h2>${l.map(x=>`<details><summary>${x.t}</summary><div class="in">${x.h}</div></details>`).join('')}</div>`).join('')}</div>`,
  program: L => `<div class="two"><div class="stack2"><h2>${esc(L.kind)}</h2><p><b>Pesan dari tim:</b> ${esc(L.focus)}</p>${LANGKAH.length?`<h3>Urutan kerjamu</h3><ol>${LANGKAH.map(x=>`<li>${x}</li>`).join('')}</ol>`:''}<div class="row"><button class="go" data-act="visit">Buka situs target</button></div><h3>Dalam scope</h3><table>${L.scope.map(s=>`<tr><td><code>${s.h}</code></td><td>${esc(s.n)}</td></tr>`).join('')}</table><h3>Di luar scope</h3><table>${L.oos.map(s=>`<tr><td><code>${s.h}</code></td><td>${esc(s.n)}</td></tr>`).join('')}</table><h3>Akun uji</h3><table><tr><th>Akun</th><th>Pengguna dan sandi</th><th>Email</th></tr>${['A','B'].map(k=>`<tr><td>${k}</td><td><code>${L.acc[k].u}</code><br><code>${esc(S.sv.pw?.[L.acc[k].u]||L.acc[k].p)}</code></td><td><code>${L.acc[k].e}</code></td></tr>`).join('')}</table></div>
    <div class="stack2"><h3>Aturan</h3><ul>${L.rules.map(r=>`<li>${esc(r)}</li>`).join('')}</ul><h3>Sudah diketahui, akan ditutup sebagai duplikat</h3><ul>${L.knownTxt.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></div></div>`,
  browser: () => `<div><form class="bar" id="addr"><input id="url" class="mono" aria-label="Alamat" value="${esc(S.br.url)}" autocomplete="off" spellcheck="false"><button class="go">Buka</button></form><div class="row" style="margin-bottom:10px"><div class="seg" role="group" aria-label="Kontainer akun">${['A','B'].map(k=>`<button aria-pressed="${S.br.acc===k}" data-act="acc" data-v="${k}" style="padding-inline:14px">Akun ${k}</button>`).join('')}</div>${/type="password"/.test(S.br.view)?'<button class="go" data-act="fill">Isi otomatis</button>':''}<button data-act="reload">Muat ulang</button></div><div id="site"></div></div>`,
  proxy: L => { const l=S.hist.filter(h=>!filt||(h.method+h.host+h.path+h.status).toLowerCase().includes(filt.toLowerCase())).slice().reverse(), h=S.hist.find(x=>x.id===sel)||null;
    return `<div class="stack2">${S.hist.length?`<input id="filt" aria-label="Saring" placeholder="Saring path, host, atau status" value="${esc(filt)}"><div class="hbox"><table class="hist"><tr><th>No</th><th>Metode</th><th>Path</th><th>Status</th><th class="x">Ukuran</th><th class="x">Asal</th></tr>${l.map(x=>`<tr data-act="sel" data-v="${x.id}" class="${sel===x.id?'on':''}"><td><button aria-label="Pilih request ${x.id}">${x.id}</button></td><td>${esc(x.method)}</td><td>${L.scope.length>1||L.oos.some(o=>o.h===x.host)?`<span class="soft">${esc(x.host)}</span>`:''}${esc(x.path)}</td><td>${x.status||'gagal'}</td><td class="x">${x.len}</td><td class="x">${x.src}</td></tr>`).join('')}</table></div>`:'<p>Belum ada trafik. Buka situs target di tab Browser, semua request-nya akan terekam di sini.</p>'}
    ${h?`<div class="row"><button class="go" data-act="torep">Ke Repeater</button><button data-act="tointr">Ke Intruder</button><button data-act="ev">Jadikan bukti</button></div><div class="two"><div><h3 style="margin-bottom:6px">Request</h3><pre class="resp" tabindex="0">${esc(h.raw)}</pre></div><div><h3 style="margin-bottom:6px">Respons</h3><pre class="resp" tabindex="0">${esc(h.res)}</pre></div></div>`:S.hist.length?'<p class="soft">Pilih satu baris untuk melihat isi request dan respons.</p>':''}</div>`; },
  repeater: () => { const t=S.rpt.tabs[S.rpt.i]; return `<div class="stack2"><div class="row">${S.rpt.tabs.map((_,i)=>`<button data-act="rtab" data-v="${i}" aria-pressed="${i===S.rpt.i}"${i===S.rpt.i?' class="go"':''}>${i+1}</button>`).join('')}<button data-act="radd">Tab baru</button></div><div class="two"><div class="stack2"><label>Request<textarea id="req" spellcheck="false" autocapitalize="off">${esc(t.raw)}</textarea></label><div class="row"><button class="go" data-act="send">Kirim</button><button data-act="enc">URL-encode pilihan</button></div></div><div class="stack2"><label for="res">Respons</label>${res(t.res)}<div class="row"><button data-act="show"${t.id?'':' disabled'}>Tampilkan di Browser</button><button data-act="ev2"${t.id?'':' disabled'}>Jadikan bukti</button></div></div></div></div>`; },
  intruder: () => { const n=S.intr; return `<div class="two"><div class="stack2"><label>Template request <small>Apit bagian yang diganti dengan tanda §, misalnya /api/data/§1§</small><textarea id="iraw" rows="10" spellcheck="false">${esc(n.raw)}</textarea></label><div class="row"><button data-act="mark">Tandai pilihan dengan §</button></div><label>Jenis payload<select id="itype">${opts([['num','Deret angka'],['list','Daftar sendiri'],['params.txt','params.txt'],['common.txt','common.txt']],n.type)}</select></label>${n.type==='num'?`<div class="row"><label style="flex:1">Dari<input id="ifrom" type="number" value="${esc(n.from)}"></label><label style="flex:1">Sampai<input id="ito" type="number" value="${esc(n.to)}"></label></div>`:n.type==='list'?`<label>Satu payload per baris<textarea id="ilist" rows="5">${esc(n.list)}</textarea></label>`:''}<div><button class="go" data-act="attack">Mulai serangan</button></div><p class="soft">Maksimal 60 request sekali jalan, supaya server target tidak terganggu.</p></div><div class="stack2"><h3>Hasil</h3>${n.out.length?`<div class="hbox" style="max-height:560px"><table class="hist"><tr><th>Payload</th><th>Status</th><th>Ukuran</th></tr>${n.out.map(o=>`<tr data-act="sel2" data-v="${o.id}"><td><button>${esc(o.p)}</button></td><td>${o.s}</td><td>${o.l}</td></tr>`).join('')}</table></div><p class="soft">Cari baris yang status atau ukurannya berbeda. Klik untuk membukanya di Proxy.</p>`:'<p>Kirim request dari Proxy ke sini, tandai posisinya, lalu mulai.</p>'}</div></div>`; },
  terminal: () => `<div><div id="term" tabindex="0" aria-label="Keluaran terminal"><pre>Ketik help untuk daftar perintah.</pre>${S.term.map(t=>`<pre><span class="c">$ ${esc(t.c)}</span>\n${esc(t.o)}</pre>`).join('')}</div><form id="tform"><input id="cmd" aria-label="Perintah" placeholder="subfinder -d ${lv().scope[0].h.split('.').slice(-2).join('.')}" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="go">Jalankan</button></form></div>`,
  decoder: () => { const d=S.dec; return `<div class="two"><div class="stack2"><h2>Teks</h2><label>Masukan<textarea id="din" rows="5" spellcheck="false">${esc(d.in)}</textarea></label><div class="row">${[['ub','URL-decode'],['ue','URL-encode'],['bd','Base64-decode'],['be','Base64-encode'],['sh','SHA-256']].map(x=>`<button data-act="dec" data-v="${x[0]}">${x[1]}</button>`).join('')}</div><label>Hasil<textarea id="dout" rows="5" readonly>${esc(d.out)}</textarea></label></div>
    <div class="stack2"><h2>JWT</h2><label>Token<textarea id="jtok" rows="4" spellcheck="false">${esc(d.tok)}</textarea></label><div><button data-act="jread">Baca token</button></div><label>Payload<textarea id="jpay" rows="5" spellcheck="false">${esc(d.pay)}</textarea></label><label>Kunci rahasia<input id="jkey" class="mono" value="${esc(d.key)}" autocomplete="off"></label><div class="row"><button class="go" data-act="jsign">Tanda tangani HS256</button><button data-act="jnone">Buat alg none</button></div><label>Token baru<textarea id="jout" rows="4" readonly>${esc(d.jout)}</textarea></label></div></div>`; },
  email: L => `<div class="two">${['A','B'].map(k=>{ const m=S.sv.mail.filter(m=>m.to===L.acc[k].e).reverse(); return `<div class="stack2"><h2>Kotak masuk ${k}</h2><p class="soft">${L.acc[k].e}</p>${m.map(x=>`<div class="msg"><b>${esc(x.sub)}</b><p>${esc(x.body)}</p><button data-act="mail" data-v="${esc(x.link)}" style="margin-top:8px">Buka tautan reset</button></div>`).join('')||'<p>Belum ada email.</p>'}</div>`; }).join('')}</div>`,
  laporan: L => { const r=S.rep, s=cvss(r.cv), e=S.hist.find(h=>String(h.id)===String(r.ev)), DH={AV:'Dari mana celah bisa diserang? Lewat internet = Network.',AC:'Perlu keberuntungan atau kondisi khusus? Biasanya Low.',PR:'Perlu akun untuk menyerang? None = tanpa akun, Low = akun biasa, High = admin.',UI:'Korban harus mengeklik sesuatu? Kalau ya, Required.',S:'Dampak keluar dari sistem yang rentan (mis. ke browser korban atau akun cloud)? Kalau ya, Changed.',C:'Seberapa banyak data rahasia bisa terbaca?',I:'Seberapa banyak data bisa diubah?',A:'Apakah layanan bisa dimatikan?'}; return `<div class="two"><div class="stack2"><h2>Laporan ke ${esc(L.name)}</h2><details class="howto"><summary>Belum paham cara mengisi? Buka panduan tiap kolom</summary><div class="in"><p>Laporan yang baik membuat orang lain bisa mengulang temuanmu dalam 5 menit, lalu memperbaikinya. Isi dari atas ke bawah. Ini contoh laporan yang baik (celah lain, sekadar menunjukkan bentuknya):</p><pre>Aset        : www.contoh.test
Jenis celah : SQL injection
Endpoint    : GET /api/cari parameter q
Judul       : SQL injection di /api/cari membocorkan seluruh basis data
Langkah     : 1. Buka /api/cari?q=buku
              2. Ubah q jadi: buku' UNION SELECT 1,sqlite_version()-- -
              3. Respons menampilkan versi database
Dampak      : Penyerang tanpa akun bisa membaca seluruh data pengguna
              hanya dengan mengubah parameter q.
Perbaikan   : Pakai query berparameter (prepared statement).</pre><p class="soft">Masih bingung jenis celahnya apa? Buka tab Buku panduan, bagian "Jenis celah", lalu cocokkan dengan gejala yang kamu lihat. Atau tekan Petunjuk di atas.</p></div></details><label>Aset <small>Host tempat celah berada. Harus sama persis dengan host pada buktimu.</small><select id="r-asset" data-r="asset">${opts([['','Pilih aset'],...L.scope.map(x=>[x.h,x.h]),...L.oos.map(x=>[x.h,x.h])],r.asset)}</select></label><label>Jenis celah <small>Nama baku celahnya (kategori). Ragu? Cocokkan gejalanya di tab Buku panduan.</small><select id="r-weak" data-r="weak">${opts([['','Pilih jenis'],...Object.entries(WEAK)],r.weak)}</select></label><label>Endpoint atau parameter <small>Alamat tepat yang rentan, mis. GET /api/pesanan/{id}.</small><input id="r-where" data-r="where" value="${esc(r.where)}" placeholder="GET /api/contoh, parameter id"></label><label>Judul <small>Satu kalimat: [jenis celah] di [lokasi] membuat [akibat].</small><input id="r-title" data-r="title" value="${esc(r.title)}" placeholder="SQL injection di /api/cari membocorkan basis data"></label><label>Langkah reproduksi <small>Urutan agar orang lain bisa mengulang. Satu langkah per baris: mulai login, request apa, hasilnya apa.</small><textarea class="t" id="r-steps" data-r="steps" rows="6" placeholder="1. Masuk sebagai akun A&#10;2. Kirim GET /api/...&#10;3. Respons 200 menampilkan data milik orang lain">${esc(r.steps)}</textarea></label><label>Dampak <small>Kenapa ini berbahaya: siapa dirugikan, data apa yang bocor atau berubah.</small><textarea class="t" id="r-impact" data-r="impact" rows="4" placeholder="Siapa pun yang punya akun bisa membaca data seluruh pengguna hanya dengan mengganti angka ID.">${esc(r.impact)}</textarea></label><label>Saran perbaikan <small>Opsional. Cara menambalnya, singkat saja.</small><textarea class="t" id="r-fix" data-r="fix" rows="2" placeholder="Periksa kepemilikan objek di server sebelum menampilkannya.">${esc(r.fix)}</textarea></label></div><div class="stack2"><h2>Severity (CVSS)</h2><p class="soft">Seberapa parah celahnya. Jawab 8 pertanyaan di bawah, skornya dihitung otomatis. Panduan lengkap ada di tab Buku panduan.</p><div class="score"><b id="cvn">${s.toFixed(1)}</b><span class="pill ${sevOf(s)}">${sevOf(s)}</span><code>CVSS:3.1/${vecStr(r.cv)}</code></div><div class="cv">${Object.entries(CVN).map(([k,[n,o]])=>`<fieldset><legend>${n}</legend><small class="cvh">${esc(DH[k])}</small><div class="seg">${Object.entries(o).map(([v,t])=>`<button data-act="cv" data-k="${k}" data-v="${v}" aria-pressed="${r.cv[k]===v}">${t}</button>`).join('')}</div></fieldset>`).join('')}</div><h2>Bukti</h2>${e?`<p>Request nomor ${e.id}: <code>${esc(e.method)} ${esc(e.host+e.path)}</code>, status ${e.status}.</p>`:'<p>Belum ada. Pilih request di Proxy atau Repeater, lalu tekan "Jadikan bukti".</p>'}<div><button class="go" data-act="submit"${S.done||S.out?' disabled':''}>Kirim laporan</button></div>${S.talk.length?`<div><h2>Balasan triager</h2>${S.talk.map(t=>`<div class="msg"><b>${esc(t.st)}</b><span class="soft">${t.no} ${esc(t.t)}</span><p>${esc(t.txt)}</p></div>`).join('')}</div>`:''}</div></div>`; }
};
function draw() {
  const h='meja';
  const tx=$('.tabs')?.scrollLeft||0, bx=$('.hbox')?.scrollTop||0;
  app.innerHTML=PAGES[h]();
  if (h==='meja'&&S) { const tb=$('.tabs'); tb.scrollLeft=tx; const on=tb.querySelector('[aria-selected=true]'); if (on.offsetLeft+on.offsetWidth>tb.scrollLeft+tb.clientWidth||on.offsetLeft<tb.scrollLeft) tb.scrollLeft=on.offsetLeft-40; if ($('.hbox')) $('.hbox').scrollTop=bx; if (S.tab==='browser') mountSite(); if (S.tab==='terminal') $('#term').scrollTop=1e6; flush(); } 
}
const toTab = t => { S.tab=t; draw(); };
const evid = id => { const h=S.hist.find(x=>x.id===id); S.rep.ev=id; if (h&&lv().scope.some(s=>s.h===h.host)) S.rep.asset=h.host; if (h&&!S.rep.where) S.rep.where=h.method+' '+h.path.split('?')[0]; note('Bukti dilampirkan ke laporan',1); toTab('laporan'); };
const ask = (t,b,act,v='') => { dlg.innerHTML=`<div class="stack2"><h2>${t}</h2><p>${b}</p><div class="row"><button class="go" data-act="${act}" data-v="${v}">Ya, lanjutkan</button><button data-act="close">Batal</button></div></div>`; dlg.showModal(); };

const ACT = {
  start(v) { dlg.open&&dlg.close(); start(v); },
  close() { dlg.close(); }, selesai() { dlg.open&&dlg.close(); kirim({k:'lab-selesai',hasil:S.hasil,rep:S.rep,sev:lv().sev,S}); },
  tab(v) { S.tab=v; if (v==='browser'&&!S.br.view) nav(lv().start); draw(); }, visit() { S.tab='browser'; S.br.msg=''; nav(S.br.view?S.br.url:lv().start); draw(); },
  acc(v) { S.br.acc=v; S.br.msg=''; nav(lv().start); draw(); }, reload() { S.br.msg=''; nav(S.br.url); draw(); },
  fill() { const r=$('#site').shadowRoot, a=lv().acc[S.br.acc], u=r.querySelector('[name=user]'), p=r.querySelector('[name=pass]'); if (u) u.value=a.u; if (p) { p.value=S.sv.pw?.[a.u]||a.p; p.closest('form').querySelector('button').focus(); } },
  sel(v) { sel=+v; draw(); }, sel2(v) { sel=+v; filt=''; toTab('proxy'); },
  torep() { const h=S.hist.find(x=>x.id===sel); S.rpt.tabs.push({raw:h.raw,res:'',id:0}); if (S.rpt.tabs.length>8) S.rpt.tabs.shift(); S.rpt.i=S.rpt.tabs.length-1; toTab('repeater'); },
  tointr() { S.intr.raw=S.hist.find(x=>x.id===sel).raw; S.intr.out=[]; toTab('intruder'); }, ev() { evid(sel); }, ev2() { evid(S.rpt.tabs[S.rpt.i].id); },
  rtab(v) { S.rpt.i=+v; draw(); }, radd() { S.rpt.tabs.push({raw:buildReq('GET',lv().start),res:''}); if (S.rpt.tabs.length>8) S.rpt.tabs.shift(); S.rpt.i=S.rpt.tabs.length-1; draw(); },
  send() { const t=S.rpt.tabs[S.rpt.i]; t.raw=fixLen(t.raw); const o=send(S,lv(),t.raw,'Repeater'); t.res=o.it.res; t.id=o.it.id; draw(); },
  enc() { const e=$('#req'), a=e.selectionStart, b=e.selectionEnd; if (a===b) return note('Pilih dulu teks yang mau di-encode',1); e.setRangeText(encodeURIComponent(e.value.slice(a,b)).replace(/'/g,'%27')); S.rpt.tabs[S.rpt.i].raw=e.value; save(); },
  show() { const h=S.hist.find(x=>x.id===S.rpt.tabs[S.rpt.i].id); if (!h) return; const i=h.res.indexOf('\n\n'), body=h.res.slice(i+2); S.br.msg=''; S.br.url='https://'+h.host+h.path; if (/content-type: text\/html/i.test(h.res.slice(0,i))) paint(body,h); else S.br.view=`<main><pre>${esc(body)}</pre></main>`; toTab('browser'); },
  mark() { const e=$('#iraw'), a=e.selectionStart, b=e.selectionEnd; e.setRangeText('§'+e.value.slice(a,b)+'§'); S.intr.raw=e.value; save(); },
  attack() { const n=S.intr; if (!/§[\s\S]*?§/.test(n.raw)) return note('Tandai posisi payload dengan § di kedua sisi',1); let l=n.type==='num'?Array.from({length:Math.max(0,Math.min(60,n.to-n.from+1))},(_,i)=>String(+n.from+i)):n.type==='list'?n.list.split('\n').filter(Boolean):LISTS[n.type]; l=l.slice(0,60); if (!l.length) return note('Payload masih kosong',1); n.out=l.map(p=>{ const o=send(S,lv(),fixLen(n.raw.replace(/§[\s\S]*?§/g,()=>p)),'Intruder'); return {p,s:o.s.status,l:o.it.len,id:o.it.id}; }); draw(); },
  dec(v) { const d=S.dec; try { d.out=v==='ub'?decodeURIComponent(d.in.replace(/\+/g,' ')):v==='ue'?encodeURIComponent(d.in).replace(/'/g,'%27'):v==='bd'?b64d(d.in):v==='be'?b64e(d.in):hex(sha256(enc(d.in))); } catch { d.out='Tidak bisa diproses: format masukan tidak cocok'; } draw(); },
  jread() { const j=jwtRead(S.dec.tok.replace(/^token=/,'')); if (!j) return note('Token tidak terbaca. Salin seluruh nilainya, tiga bagian dipisah titik',1); S.dec.pay=JSON.stringify(j.p,null,2); draw(); },
  jsign() { try { S.dec.jout=jwtSign(JSON.parse(S.dec.pay),S.dec.key); draw(); } catch { note('Payload harus JSON yang valid',1); } }, jnone() { try { S.dec.jout=jwtSign(JSON.parse(S.dec.pay),'',{alg:'none',typ:'JWT'}); draw(); } catch { note('Payload harus JSON yang valid',1); } },
  mail(v) { S.tab='browser'; S.br.msg=''; nav(v); draw(); },
  cv(v,e) { S.rep.cv[e.dataset.k]=v; draw(); $(`[data-k="${e.dataset.k}"][data-v="${v}"]`)?.focus(); }, submit,
  hint() { if (!S) return; const L=lv(); dlg.innerHTML=`<div class="stack2"><h2>Petunjuk</h2>${S.hints?`<ol>${L.hints.slice(0,S.hints).map(h=>`<li>${esc(h)}</li>`).join('')}</ol>`:'<p>Coba dulu sendiri. Panduan boleh dibaca gratis, kapan saja.</p>'}<div class="row">${S.hints<L.hints.length?`<button class="go" data-act="more">Buka petunjuk ${S.hints+1}</button>`:''}<button data-act="close">Kembali bekerja</button></div></div>`; if (!dlg.open) dlg.showModal(); },
  more() { S.hints++; S.min+=30; draw(); ACT.hint(); },
  'ask-reset'() { ask('Ulangi program ini?','Riwayat request, petunjuk terbuka, dan draf laporan akan dihapus.','start',S.id); },
};
document.addEventListener('click',e=>{ const b=e.target.closest('[data-act]'); if (b&&!b.disabled) ACT[b.dataset.act](b.dataset.v,b); });
document.addEventListener('input',e=>{ const t=e.target, v=t.value; if (!S) return; const M={req:()=>S.rpt.tabs[S.rpt.i].raw=v,iraw:()=>S.intr.raw=v,ifrom:()=>S.intr.from=+v,ito:()=>S.intr.to=+v,ilist:()=>S.intr.list=v,din:()=>S.dec.in=v,jtok:()=>S.dec.tok=v,jpay:()=>S.dec.pay=v,jkey:()=>S.dec.key=v};
  if (t.dataset.r) S.rep[t.dataset.r]=v; else if (M[t.id]) M[t.id](); else if (t.id==='filt') { filt=v; draw(); const f=$('#filt'); f.focus(); f.setSelectionRange(v.length,v.length); return; } else return; save(); });
document.addEventListener('change',e=>{ if (e.target.id==='itype') { S.intr.type=e.target.value; draw(); } });
document.addEventListener('submit',e=>e.preventDefault());
document.addEventListener('click',e=>{ const f=e.target.closest('#addr button,#tform button')?.form; if (!f) return; e.preventDefault(); if (f.id==='addr') { S.br.msg=''; nav($('#url').value.trim()); draw(); } if (f.id==='tform') { const c=$('#cmd').value.trim(); if (!c) return; S.cmds.push(c); hi=0; if (c==='clear') S.term=[]; else S.term.push({c,o:run(c)}); S.term=S.term.slice(-40); draw(); $('#cmd').focus(); } });
document.addEventListener('keydown',e=>{ if (e.target.id==='cmd'&&(e.key==='ArrowUp'||e.key==='ArrowDown')) { e.preventDefault(); hi=Math.max(0,Math.min(S.cmds.length,hi+(e.key==='ArrowUp'?1:-1))); e.target.value=hi?S.cmds[S.cmds.length-hi]:''; } if (e.target.id==='req'&&(e.ctrlKey||e.metaKey)&&e.key==='Enter') { e.preventDefault(); ACT.send(); } });
addEventListener('message',e=>{ if (e.source!==parent||e.data?.k!=='lab') return; const d=e.data; LANGKAH=d.langkah||[]; if (d.tema) document.documentElement.dataset.theme=d.tema; document.documentElement.dataset.warna=d.warna==='merah'?'merah':'biru'; if (d.S&&d.S.id===d.id) { S=d.S; if (lv().sql) loadSql(); draw(); } else start(d.id); });
if (parent===window) start(LEVELS.some(l=>l.id===location.hash.slice(1))?location.hash.slice(1):'kedai'); else kirim({k:'lab-siap'});
}
