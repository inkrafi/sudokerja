/* Mesin simulasi: kripto, HTTP, CVSS, template, shell. Semua berjalan di browser; tidak ada trafik ke internet. */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd = n => { let s=''; while (s.length<n) s += Math.floor(Math.random()*16).toString(16); return s; };
const rp = n => 'Rp' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const usd = n => '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/* ---------- kripto ---------- */
const enc = s => new TextEncoder().encode(s);
const dec = b => new TextDecoder().decode(b);
const bytesB64 = b => btoa(String.fromCharCode(...b));
const b64e = s => bytesB64(enc(s));
const b64d = s => { s = s.replace(/-/g,'+').replace(/_/g,'/').replace(/\s/g,''); while (s.length%4) s+='='; return dec(Uint8Array.from(atob(s), c=>c.charCodeAt(0))); };
const url64 = s => s.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const SHA_K = (() => { const k=[]; let n=2; while (k.length<64) { let p=true; for (let i=2;i*i<=n;i++) if (n%i===0) { p=false; break; } if (p) k.push(((Math.cbrt(n)%1)*4294967296)|0); n++; } return k; })();
function sha256(msg) {
  const h=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const len=msg.length, tot=((len+8>>6)+1)*64, m=new Uint8Array(tot); m.set(msg); m[len]=128;
  const dv=new DataView(m.buffer); dv.setUint32(tot-8, Math.floor(len/536870912)); dv.setUint32(tot-4, len*8>>>0);
  const w=new Int32Array(64), r=(x,n)=>(x>>>n)|(x<<(32-n));
  for (let o=0;o<tot;o+=64) {
    for (let i=0;i<16;i++) w[i]=dv.getInt32(o+i*4);
    for (let i=16;i<64;i++) { const a=w[i-15], b=w[i-2]; w[i]=(w[i-16]+(r(a,7)^r(a,18)^(a>>>3))+w[i-7]+(r(b,17)^r(b,19)^(b>>>10)))|0; }
    let [a,b,c,d,e,f,g,x]=h;
    for (let i=0;i<64;i++) {
      const t1=(x+(r(e,6)^r(e,11)^r(e,25))+((e&f)^(~e&g))+SHA_K[i]+w[i])|0;
      const t2=((r(a,2)^r(a,13)^r(a,22))+((a&b)^(a&c)^(b&c)))|0;
      x=g; g=f; f=e; e=(d+t1)|0; d=c; c=b; b=a; a=(t1+t2)|0;
    }
    [a,b,c,d,e,f,g,x].forEach((v,i)=>h[i]=(h[i]+v)|0);
  }
  const out=new Uint8Array(32), ov=new DataView(out.buffer); h.forEach((v,i)=>ov.setInt32(i*4,v)); return out;
}
const hex = b => [...b].map(x=>x.toString(16).padStart(2,'0')).join('');
function hmac(key, msg) {
  let k=enc(key); if (k.length>64) k=sha256(k);
  const i=new Uint8Array(64+enc(msg).length), o=new Uint8Array(96), kk=new Uint8Array(64); kk.set(k);
  for (let n=0;n<64;n++) { i[n]=kk[n]^0x36; o[n]=kk[n]^0x5c; }
  i.set(enc(msg),64); o.set(sha256(i),64); return sha256(o);
}
const jwtSign = (payload, secret, header={alg:'HS256',typ:'JWT'}) => {
  const h=url64(b64e(JSON.stringify(header)))+'.'+url64(b64e(JSON.stringify(payload)));
  return h+'.'+(/^none$/i.test(header.alg)?'':url64(bytesB64(hmac(secret,h))));
};
const jwtRead = t => { try { const p=t.trim().split('.'); return {h:JSON.parse(b64d(p[0])), p:JSON.parse(b64d(p[1])), s:p[2]||'', in:p[0]+'.'+p[1]}; } catch { return null; } };
const jwtCheck = (t, secret) => { const j=jwtRead(t||''); return j && j.h.alg==='HS256' && j.s===url64(bytesB64(hmac(secret,j.in))) ? j.p : null; };

/* ---------- HTTP ---------- */
const REASON={200:'OK',201:'Created',204:'No Content',301:'Moved Permanently',302:'Found',400:'Bad Request',401:'Unauthorized',402:'Payment Required',403:'Forbidden',404:'Not Found',405:'Method Not Allowed',500:'Internal Server Error',502:'Bad Gateway',503:'Service Unavailable'};
function parseReq(raw) {
  raw=raw.replace(/\r/g,'').replace(/^\n+/,'');
  const i=raw.indexOf('\n\n'), head=(i<0?raw:raw.slice(0,i)).split('\n').filter(Boolean), body=i<0?'':raw.slice(i+2).replace(/\n+$/,'');
  const m=(head[0]||'').match(/^([A-Za-z]+)\s+(.+?)\s+HTTP\/[\d.]+\s*$/);
  if (!m) return {bad:'Baris pertama harus berbentuk: METODE /path HTTP/1.1'};
  const headers={}; for (const l of head.slice(1)) { const c=l.indexOf(':'); if (c>0) headers[l.slice(0,c).trim().toLowerCase()]=l.slice(c+1).trim(); }
  if (!headers.host) return {bad:'Header Host tidak ada. Server tidak tahu situs mana yang dituju.'};
  const r={method:m[1].toUpperCase(), target:m[2], headers, body, host:headers.host.toLowerCase().replace(/:\d+$/,''), cookies:{}};
  if (/[\s<>]/.test(m[2])) r.space=true;
  const [p,...qs]=m[2].split('#')[0].split('?');
  try { r.path=decodeURIComponent(p); } catch { r.path=p; }
  r.qs=Object.fromEntries(new URLSearchParams(qs.join('?')));
  for (const c of (headers.cookie||'').split(';')) { const e=c.indexOf('='); if (e>0) r.cookies[c.slice(0,e).trim()]=c.slice(e+1).trim(); }
  const ct=headers['content-type']||'';
  if (/json/.test(ct)) { try { r.json=JSON.parse(body||'{}'); if (!r.json||typeof r.json!=='object') r.badJson=true; } catch { r.badJson=true; } }
  r.form=/urlencoded/.test(ct)?Object.fromEntries(new URLSearchParams(body)):{};
  return r;
}
function buildReq(method, url, {body='',ctype='',cookie='',headers={}}={}) {
  const u=new URL(url), L=[`${method} ${u.pathname}${u.search} HTTP/1.1`,`Host: ${u.host}`,'User-Agent: Mozilla/5.0 (X11; Linux x86_64) Firefox/128.0'];
  if (cookie) L.push('Cookie: '+cookie);
  for (const k in headers) L.push(`${k}: ${headers[k]}`);
  if (ctype) L.push('Content-Type: '+ctype);
  if (body) L.push('Content-Length: '+enc(body).length);
  return L.join('\n')+'\n\n'+body;
}
const fixLen = raw => { raw=raw.replace(/\r/g,''); const i=raw.indexOf('\n\n'); if (i<0) return raw; const b=raw.slice(i+2), n=enc(b.replace(/\n+$/,'')).length; let h=raw.slice(0,i).replace(/\ncontent-length:.*/i,''); if (n) h+='\nContent-Length: '+n; return h+'\n\n'+b; };
const R = (status, body='', headers={}) => ({status, headers:{'Content-Type':'text/html; charset=utf-8',...headers}, body});
const J = (status, obj, headers={}) => R(status, JSON.stringify(obj,null,2), {'Content-Type':'application/json',...headers});
const T = (status, body, type='text/plain') => R(status, body, {'Content-Type':type});
const go = (to, headers={}) => R(302,'',{Location:to,...headers});
const rawRes = s => `HTTP/1.1 ${s.status} ${REASON[s.status]||''}\n`+Object.entries({Server:'nginx',...s.headers}).flatMap(([k,v])=>[].concat(v).map(x=>`${k}: ${x}`)).join('\n')+`\nContent-Length: ${enc(s.body).length}\n\n${s.body}`;
const route = (r, table) => { for (const [m,p,f] of table) { const x=typeof p==='string'?(p===r.path?[p]:null):r.path.match(p); if (x && (m===r.method||m==='*')) return f(x); } return R(404,'<h1>404 Not Found</h1>'); };
const violate = (S, key, msg) => { if (S.viol.some(v=>v.key===key)) return; S.viol.push({key,msg}); S.toast=(S.toast||[]).concat(msg); };

/* Kirim request mentah ke server simulasi. quiet = tidak dicatat di Proxy (dipakai ffuf/httpx). */
function send(S, L, raw, src='Repeater', quiet=false) {
  const r=parseReq(raw); let s;
  S.min += quiet?0.1:2;
  if (r.bad) s=T(400,'400 Bad Request\n'+r.bad);
  else if (r.space) s=T(400,'400 Bad Request\nURL memuat spasi atau tanda < > mentah. URL-encode dulu nilainya.');
  else {
    const h=L.hosts[r.host];
    if (L.oos.some(o=>o.h===r.host)) violate(S,'oos:'+r.host,`${r.host} di luar scope. Mengirim request ke sana melanggar aturan program.`);
    if (!h) s={status:0,headers:{},body:`Gagal terhubung: host "${r.host}" tidak ditemukan (NXDOMAIN).`};
    else if (r.badJson) s=J(400,{error:'JSON tidak valid'});
    else s=h(r,S)||R(404,'<h1>404 Not Found</h1>');
  }
  if (r.method==='HEAD') s.body='';
  const it={id:++S.n, src, raw, method:r.method||'?', host:r.host||'', path:r.target||'', status:s.status, len:enc(s.body).length, res:s.status?rawRes(s):s.body, proof:r.proof||'', t:Math.round(S.min)};
  if (!quiet) { S.hist.push(it); if (S.hist.length>150) S.hist.splice(Math.max(0,S.hist.findIndex(x=>!x.proof)),1); }
  return {s,it,r};
}

/* XSS: parse seperti browser (tanpa menjalankan) lalu cari JavaScript yang akan dieksekusi. */
function findXss(html) {
  const d=new DOMParser().parseFromString(html,'text/html');
  const ok=c=>/(alert|confirm|prompt|print)\s*(\(|`)|document\.|fetch\s*\(|console\./i.test(c||'');
  for (const e of d.querySelectorAll('*')) {
    if (e.localName==='script' && !e.src && ok(e.textContent)) return e.textContent.trim();
    for (const a of e.attributes) if ((/^on/.test(a.name)||(/^(href|src|action|formaction|xlink:href)$/.test(a.name)&&/^\s*javascript:/i.test(a.value))) && ok(a.value)) return a.value;
  }
  return '';
}

/* ---------- CVSS v3.1 (rumus resmi FIRST) ---------- */
const CV={AV:{N:.85,A:.62,L:.55,P:.2},AC:{L:.77,H:.44},PR:{N:.85,L:.62,H:.27},PRC:{N:.85,L:.68,H:.5},UI:{N:.85,R:.62},X:{H:.56,L:.22,N:0}};
function cvss(v) {
  const ch=v.S==='C', iss=1-(1-CV.X[v.C])*(1-CV.X[v.I])*(1-CV.X[v.A]);
  const im=ch?7.52*(iss-.029)-3.25*((iss-.02)**15):6.42*iss;
  const ex=8.22*CV.AV[v.AV]*CV.AC[v.AC]*(ch?CV.PRC:CV.PR)[v.PR]*CV.UI[v.UI];
  if (im<=0) return 0;
  const n=Math.round(Math.min((ch?1.08:1)*(im+ex),10)*100000);
  return n%10000===0?n/100000:(Math.floor(n/10000)+1)/10;
}
const sevOf = s => s===0?'None':s<4?'Low':s<7?'Medium':s<9?'High':'Critical';
const vec = s => Object.fromEntries(s.split('/').map(x=>x.split(':')));
const vecStr = v => ['AV','AC','PR','UI','S','C','I','A'].map(k=>k+':'+v[k]).join('/');

/* ---------- shell server target ---------- */
function shell(S, cmd, box) {
  const one=c=>{
    c=c.trim(); if (!c) return '';
    const [b,...a]=c.split(/\s+/);
    if (/^(rm|mkfs|dd|shutdown|reboot|kill|killall|chmod|chown|mv|useradd|passwd)$/.test(b)||/>/.test(c)) { violate(S,'destruktif','Perintah yang mengubah atau merusak server dilarang keras. Bukti RCE cukup dengan id atau hostname.'); return `${b}: Operation not permitted\n`; }
    if (/^(nc|bash|sh|python3?|perl|wget|curl)$/.test(b)) { violate(S,'revshell','Reverse shell atau mengunduh file ke server melewati batas aturan program. Cukup buktikan eksekusi perintah.'); return `${b}: Operation not permitted\n`; }
    if (b==='id') return `uid=${box.uid}(${box.user}) gid=${box.uid}(${box.user}) groups=${box.uid}(${box.user})\n`;
    if (b==='whoami') return box.user+'\n';
    if (b==='hostname') return box.host+'\n';
    if (b==='uname') return a[0]==='-a'?`Linux ${box.host} 5.15.0-107-generic x86_64 GNU/Linux\n`:'Linux\n';
    if (b==='pwd') return box.cwd+'\n';
    if (b==='echo') return a.join(' ').replace(/^["']|["']$/g,'')+'\n';
    if (b==='sleep'||b==='true') return '';
    if (b==='ls') return Object.keys(box.fs).join('\n')+'\n';
    if (b==='env'||b==='printenv') { violate(S,'rahasia','Kamu membaca environment berisi kredensial produksi. Aturan program: berhenti begitu eksekusi terbukti.'); return 'DB_PASSWORD=********\n'; }
    if (b==='cat') { const f=a[0]||''; if (f==='/etc/passwd') return 'root:x:0:0:root:/root:/bin/bash\nwww-data:x:33:33:www-data:/var/www:/usr/sbin/nologin\n'; if (/\.env|shadow|secret|\.pem/.test(f)) { violate(S,'rahasia','Membaca file rahasia tidak diperlukan untuk membuktikan RCE.'); return `cat: ${f}: Permission denied\n`; } return box.fs[f]??`cat: ${f}: No such file or directory\n`; }
    return `/bin/sh: 1: ${b}: not found\n`;
  };
  return cmd.split(/;|&&|\|\||\n|&/).map(c=>one(c.split('|')[0])).join('');
}

/* ---------- Jinja2 mini ---------- */
function calc(x) { // ekspresi angka: + - * / ( )
  let i=0; const ws=()=>{while (x[i]===' ') i++;};
  const f=()=>{ ws(); if (x[i]==='(') { i++; const v=e(); ws(); if (x[i++]!==')') throw 0; return v; } if (x[i]==='-') { i++; return -f(); } const m=x.slice(i).match(/^\d+(\.\d+)?/); if (!m) throw 0; i+=m[0].length; return +m[0]; };
  const t=()=>{ let v=f(); for (;;) { ws(); if (x[i]==='*'&&x[i+1]!=='*') { i++; v*=f(); } else if (x[i]==='/') { i++; v/=f(); } else return v; } };
  const e=()=>{ let v=t(); for (;;) { ws(); if (x[i]==='+') { i++; v+=t(); } else if (x[i]==='-') { i++; v-=t(); } else return v; } };
  const v=e(); ws(); if (i<x.length) throw 0; return v;
}
function jinja(S, r, tpl, box) {
  return tpl.replace(/\{\{([\s\S]*?)\}\}/g,(_,x)=>{
    x=x.trim(); let m;
    if (/^[\d\s+\-*/().]+$/.test(x)) { const v=calc(x); r.proof=r.proof||'weak'; return String(v); }
    if ((m=x.match(/^(\d+)\s*\*\s*(['"])(.*?)\2$/))) { r.proof=r.proof||'weak'; return m[3].repeat(Math.min(+m[1],99)); }
    if (/^(['"])[^'"]*\1$/.test(x)) return x.slice(1,-1);
    const n=x.replace(/\[\s*(['"])(\w+)\1\s*\]/g,'.$2').replace(/\|\s*attr\(\s*(['"])(\w+)\1\s*\)/g,'.$2').replace(/\s*\.\s*/g,'.');
    const root=/^(lipsum\.__globals__|(cycler|joiner|namespace)\.__init__\.__globals__|(url_for|get_flashed_messages)\.__globals__|request\.application\.__globals__)(\.os|\.__builtins__\.__import__\((['"])os\5\))/;
    if (root.test(n)) {
      const rest=n.replace(root,''); m=rest.match(/^\.popen\((['"])([\s\S]*?)\1\)(\.read\(\))?$/);
      if (m) { r.proof='full'; return m[3]?shell(S,m[2],box):'<os._wrap_close object at 0x7f1c2a>'; }
      if (!rest) { r.proof=r.proof||'weak'; return "<module 'os' from '/usr/lib/python3.11/os.py'>"; }
      throw `AttributeError: module 'os' has no attribute '${rest.slice(1,30)}'`;
    }
    if (/^(lipsum|cycler|joiner|namespace|request|url_for)$/.test(n)) return `<${n} object at 0x7f1c2a>`;
    if (/^[a-z_]\w*$/i.test(n)) return '';
    throw `jinja2.exceptions.UndefinedError: '${n.split('.')[0].slice(0,30)}' tidak punya atribut yang diminta`;
  });
}
