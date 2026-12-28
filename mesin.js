/* Mesin latihan: menjalankan jawaban pemain dan memeriksanya. Satu fungsi per jenis alat. */
const Mesin=(()=>{
const muat={}; const skrip=f=>muat[f]||(muat[f]=new Promise((ok,no)=>{ const s=document.createElement('script'); s.src=f; s.onload=ok; s.onerror=()=>{ delete muat[f]; no(Error('Gagal memuat '+f+'. Periksa koneksi lalu coba lagi.')); }; document.head.append(s); }));
const tampil=v=>{ const s=v===null?'None':typeof v==='string'?`"${v}"`:JSON.stringify(v); return s&&s.length>90?s.slice(0,88)+'…':s; };
const samaJs=(a,b)=>{ if (typeof a==='number'&&typeof b==='number') return Math.abs(a-b)<1e-6; if (a===null||b===null||typeof a!=='object'||typeof b!=='object') return a===b; if (Array.isArray(a)!==Array.isArray(b)) return false; const x=Object.keys(a), y=Object.keys(b); return x.length===y.length&&x.every(k=>k in b&&samaJs(a[k],b[k])); };

/* ---------- Python ---------- */
function py(m,kode) {
  let modNow={}; const mulai=()=>Py.jalankan(kode,{mods:modNow=m.modul?m.modul(Py):{},files:{...(m.berkas||{})}}); let r=mulai(); const G=n=>r.env.v[n];
  const p={ kodeSumber:kode, get out() { return r.out; }, get files() { return r.files; }, grafik:()=>r.grafik, ada:n=>G(n)!==undefined, ambil:n=>Py.toJs(G(n)), segar() { r=mulai(); if (globalThis.AI_TIRUAN) AI_TIRUAN.panggil=0; },
    kode(src,n) { const q=Py.jalankan(src,{env:r.env,mods:modNow,files:r.files}); if (q.err) throw q.err; return n?Py.toJs(r.env.v[n]):undefined; },
    panggil(n,...a) { if (G(n)===undefined) throw {type:'NameError',msg:`fungsi ${n} belum ada`,saran:'Jangan ganti nama fungsinya, ya.'}; r.env.v.__a=a.map(Py.toPy); const q=Py.jalankan(`__h = ${n}(*__a)`,{env:r.env,files:r.files}); if (q.err) throw q.err; return Py.toJs(r.env.v.__h); },
    sama(n,a,h) { const x=p.panggil(n,...a); return samaJs(x,h)||`${n}(${a.map(tampil).join(', ')}) menghasilkan ${tampil(x)}, seharusnya ${tampil(h)}.`; },
    kira(n,a,h,t=1e-6) { const x=p.panggil(n,...a); return typeof x==='number'&&Math.abs(x-h)<=t||`${n}(${a.map(tampil).join(', ')}) menghasilkan ${tampil(x)}, seharusnya ${tampil(h)}.`; } };
  return {out:r.out,err:r.err,p,gambar:m.gambar?.()}; }
const nilai=(cek,p)=>cek.map(([n,f])=>{ try { const v=f(p); return {n,ok:v===true,k:typeof v==='string'?v:''}; } catch (e) { if (e?.type) return {n,ok:false,k:`${e.type}: ${e.msg}${e.saran?'. '+e.saran:''}`}; if (e instanceof Error) return {n,ok:false,k:''}; return {n,ok:false,k:''}; } });

/* ---------- SQL ---------- */
let SQL=null; async function siapSql() { if (SQL) return SQL; if (typeof initSqlJs==='undefined') await skrip('sql-asm.js'); return SQL=await initSqlJs(); }
async function sql(m,q) { const S=await siapSql(), db=new S.Database(); try { db.run((m.kosong?'':DATA_TOKO())+(m.siapSql||'')); if (m.jalanSql) { const o=m.jalanSql(db,q); return {...o,C:nilai(m.cek,o.S)}; } const go=t=>{ const st=db.exec(t), l=st[st.length-1]; return {kolom:l?.columns||[],baris:l?.values||[],banyak:st.length}; }; let r, err=null; try { r=go(q); } catch (e) { err=sqlErr(e.message); } const h=go(m.solusi); return {r,err,h,go}; } finally { setTimeout(()=>db.close(),0); } }
const sqlErr=t=>{ let s=''; if (/no such column: (.+)/.test(t)) s='Nama kolom itu tidak ada. Lihat daftar tabel di samping, atau mungkin teksnya lupa diberi tanda petik tunggal.'; else if (/no such table/.test(t)) s='Nama tabelnya salah ketik. Lihat daftar tabel.'; else if (/syntax error/.test(t)) s='Ada bagian yang tidak dimengerti di dekat kata itu. Periksa koma dan urutannya: SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.'; else if (/ambiguous/.test(t)) s='Kolom itu ada di dua tabel. Tulis nama tabelnya, misalnya p.id.'; else if (/misuse of aggregate/.test(t)) s='SUM atau COUNT tidak boleh ada di WHERE. Pakai HAVING.'; return {type:'SQL',msg:t,saran:s}; };
function bandingSql(m,o) { // daftar periksa untuk kueri
  const {r,err,h}=o, C=[]; const nm=x=>x.kolom.map(k=>k.toLowerCase()); const put=(n,ok,k)=>C.push({n,ok:!!ok,k:ok?'':k||''});
  put('Kueri bisa dijalankan',!err,err?err.msg:''); const R=err?{kolom:[],baris:[]}:r; put(`Kolomnya: ${h.kolom.join(', ')}`,nm(R).join()===nm(h).join(),err?'':`Kolommu: ${R.kolom.join(', ')||'tidak ada'}. Pakai AS untuk memberi nama.`); put(`Jumlah baris: ${h.baris.length}`,R.baris.length===h.baris.length&&!err,err?'':`Hasilmu ${R.baris.length} baris.`);
  const s=b=>b.map(x=>typeof x==='number'?Math.round(x*100)/100:x).join('|'), A=R.baris.map(s), B=h.baris.map(s), set=[...A].sort().join('\n')===[...B].sort().join('\n'); put('Isi datanya tepat',!err&&set,err||R.baris.length!==h.baris.length?'':'Jumlah barisnya cocok, tetapi ada nilai yang berbeda. Periksa syarat WHERE atau hitungannya.'); if (m.urut) put(m.urut,set&&!err&&A.join('\n')===B.join('\n'),set?'Datanya benar, tinggal urutannya.':''); return C; }

/* ---------- Web ---------- */
const jaga=src=>{ let o='', i=0; const n=src.length; while (i<n) { const c=src[i]; if (c==='/'&&src[i+1]==='/') { const e=src.indexOf('\n',i); const j=e<0?n:e; o+=src.slice(i,j); i=j; continue; } if (c==='/'&&src[i+1]==='*') { const e=src.indexOf('*/',i+2), j=e<0?n:e+2; o+=src.slice(i,j); i=j; continue; } if (c==='"'||c==="'"||c==='`') { let j=i+1; while (j<n&&src[j]!==c) j+=src[j]==='\\'?2:1; o+=src.slice(i,j+1); i=j+1; continue; } const m=/^(for|while)\b\s*(?:await\s*)?\(/.exec(src.slice(i,i+20)); if (m&&!/[\w$.]/.test(src[i-1]||' ')) { let d=0, j=i+m[0].length-1; for (;j<n;j++) { if (src[j]==='(') d++; else if (src[j]===')'&&!--d) break; } let k=j+1; while (/\s/.test(src[k]||'')) k++; if (src[k]==='{') { o+=jaga(src.slice(i+0,i+1))+src.slice(i+1,k+1)+' __jaga();'; i=k+1; continue; } } o+=c; i++; } return o; };
/* web(m, berkas, kotak) memasang pratinjau di kotak dan mengembalikan hasil pemeriksaan */
function bingkai(kotak,lebar) { return new Promise((ok,no)=>{ const f=document.createElement('iframe'); f.setAttribute('sandbox','allow-scripts allow-forms'); f.title='Pratinjau hasil kerjamu'; if (lebar) f.style.width=lebar+'px'; let t; const h=e=>{ if (e.source!==f.contentWindow||e.data?.k!=='siap') return; clearTimeout(t); removeEventListener('message',h); ok(f); }; addEventListener('message',h); t=setTimeout(()=>{ removeEventListener('message',h); no(Error('Pratinjau tidak bisa dibuka di sini. Muat ulang halaman lalu coba lagi.')); },6000); f.src='preview.html'; kotak.append(f); }); }
async function web(m,F,kotak,{uji=false,log=()=>{},lebar=0}={}) { const f=await bingkai(kotak,lebar); [...kotak.querySelectorAll('iframe')].forEach(x=>x!==f&&x.remove());
  return new Promise(ok=>{ const err=[], t=setTimeout(()=>selesai(null,'Kodenya terlalu lama berjalan. Mungkin ada perulangan tanpa akhir.'),9000); const selesai=(c,e)=>{ clearTimeout(t); if (uji) removeEventListener('message',h); ok({c,err:e||err[0]||null,f}); };
    const h=e=>{ if (e.source!==f.contentWindow) return; const d=e.data; if (d.k==='log') log(d.t,d.j); else if (d.k==='galat') { err.push(d.t); log(d.t,'galat'); } else if (d.k==='lebar') { f.style.width=d.w+'px'; setTimeout(()=>f.contentWindow.postMessage({k:'lebar-ok'},'*'),80); } else if (d.k==='hasil') selesai(d.c); else if (d.k==='jalan'&&!uji) selesai(null); }; addEventListener('message',h); if (!uji) f._lepas=()=>removeEventListener('message',h);
    f.contentWindow.postMessage({k:'mulai',html:F.html||'',css:F.css||'',js:jaga((m.pra||'')+'\n'+(F.js||'')),uji:uji?m.cek.map(([n,g])=>[n,g.toString()]):null},'*'); }); }

/* ---------- Tinjau ---------- */
const cocokTinjau=(m,sudah)=>m.temuan.map((t,i)=>({n:`Masalah ${i+1} dari ${m.temuan.length}`,ok:!!sudah[i],k:''}));

/* ---------- Rapat: keadaan S = {t:[pertanyaan], j:[jawaban per babak], s:[catatan yang sudah tepat]} ---------- */
const bulat=(l,n)=>Array.isArray(l)?[...new Set(l.filter(i=>Number.isInteger(i)&&i>=0&&i<n))]:[];
const rapatRapi=(m,S)=>{ const R=m.rapat; return {t:bulat(S?.t,R.tanya?.length||0).slice(0,R.jatah),j:(Array.isArray(S?.j)?S.j:[]).slice(0,R.babak?.length||0).filter((v,i)=>R.babak[i].o[v]),s:R.simpul.map((_,i)=>S?.s?.[i]?1:0)}; };
const rapatUkur=(m,S)=>m.rapat.ukur.map(([,mulai],i)=>Math.max(0,Math.min(100,S.j.reduce((a,v,b)=>a+m.rapat.babak[b].o[v].d[i],mulai))));
function rapatStatus(m,S) { const R=m.rapat; if (R.babak) { if (S.j.length<R.babak.length) return {}; const u=rapatUkur(m,S), k=R.ukur.filter(([,,min],i)=>u[i]<min).map(x=>x[0].toLowerCase()); return k.length?{gagal:`Yang belum cukup: ${k.join(' dan ')}. Baca lagi catatan di bawah setiap jawabanmu, lalu coba sekali lagi.`}:{selesai:1}; }
  const tahu=new Set(S.t.map(i=>R.tanya[i].f)), kurang=R.topik.filter(([k])=>!tahu.has(k)).map(x=>x[1].toLowerCase()); return !kurang.length?{selesai:1}:S.t.length>=R.jatah?{gagal:`Kamu belum mengetahui: ${kurang.join('; ')}. Pertanyaan yang mengarahkan atau berandai-andai menghabiskan waktu tanpa memberi fakta.`}:{}; }
function rapat(m,S) { const R=m.rapat, st=rapatStatus(m,S), C=[]; if (R.babak) { const u=rapatUkur(m,S), habis=S.j.length>=R.babak.length; R.ukur.forEach(([n,,min],i)=>C.push({n:`${n} minimal ${min}`,ok:habis&&u[i]>=min,k:habis?`Berakhir di ${u[i]}.`:''})); } else { const tahu=new Set(S.t.map(i=>R.tanya[i].f)); R.topik.forEach(([k,n])=>C.push({n:'Tahu '+n.toLowerCase(),ok:tahu.has(k),k:''})); } R.simpul.forEach((x,i)=>C.push({n:'Catatan: '+x.n.toLowerCase(),ok:!!st.selesai&&!!S.s[i],k:''})); return C; }

/* ---------- Papan rancang: keadaan {p:[pilihan per bagian], h:sudah dijalankan} ---------- */
const koma=(v,d)=>v.toFixed(d).replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'').replace('.',',');
const satuan=(s,v)=>s==='persen'?koma(v,1)+'%':s==='detik'?koma(v,1)+' detik':s==='juta'?(v>0&&v<1?'Rp'+Math.round(v*1000)+' ribu':'Rp'+koma(v,2)+' juta'):koma(v,1)+(s?' '+s:'');
const rancangRapi=(m,r)=>{ const R=m.rancang; return {p:R.slot.map((s,i)=>s.o[r?.p?.[i]]?r.p[i]:R.awal[i]),h:r?.h?1:0}; };
function rancang(m,p) { const R=m.rancang, q=Object.fromEntries(R.slot.map((s,i)=>[s.id,p[i]])), H=R.skenario.map((_,i)=>R.hitung(q,i)), C=[]; R.skenario.forEach((sk,i)=>R.ukur.forEach(u=>{ const b=Array.isArray(u.batas)?u.batas[i]:u.batas, v=H[i][u.id]; if (b!==null) C.push({n:`${u.n} ${u.min?'minimal':'paling banyak'} ${satuan(u.sat,b)}${R.skenario.length>1?' ('+sk.n.toLowerCase()+')':''}`,ok:u.min?v>=b:v<=b,k:`Hasilmu ${satuan(u.sat,v)}.`}); })); return {q,H,C}; }
return {skrip,py,nilai,sql,siapSql,bandingSql,web,jaga,cocokTinjau,tampil,rapat,rapatRapi,rapatUkur,rapatStatus,rancang,rancangRapi,satuan};
})();
if (typeof module!=='undefined') module.exports=Mesin;
