/* Musik dan bunyi, semuanya disintesis di browser. */
const Suara=(()=>{
let ac=null, mus, efk, latar, t0=0, langkah=0, kaset=0;
let tempat='judul', duduk=false, kipas=true;
const aktif={musik:true,efek:true,latar:true};
const volume={musik:65,efek:80,latar:70};
const lapis={};

const KASET=[{n:'Hujan sore',bpm:68,ak:[[57,60,64,67],[53,57,60,64],[48,55,59,64],[55,59,62,65]],mel:[72,74,76,79,81]},{n:'Kos lantai dua',bpm:78,ak:[[50,57,60,65],[55,59,65,69],[48,55,59,64],[57,60,64,67]],mel:[69,72,74,77,79]},{n:'Fokus panjang',bpm:60,ak:[[45,52,59,60],[41,48,55,57],[48,55,62,64],[43,50,57,59]],mel:[76,79,83],pelan:1}];
const hz=n=>440*2**((n-69)/12); let bising;

// Satu graf untuk seluruh sesi. Hujan mengikuti cuaca, terpisah dari kaset.
function siap() {
  if (ac) {
    if (ac.state==='suspended'&&!document.hidden) ac.resume().catch(()=>{});
    return;
  }
  const A=window.AudioContext||window.webkitAudioContext;
  if (!A) return;
  try { ac=new A(); } catch { return; }
  const mst=ac.createDynamicsCompressor();
  mst.connect(ac.destination);
  mus=ac.createGain(); efk=ac.createGain(); latar=ac.createGain();
  mus.gain.value=efk.gain.value=latar.gain.value=0;
  const lp=ac.createBiquadFilter();
  lp.type='lowpass';
  lp.frequency.value=1900;
  mus.connect(lp).connect(mst);
  efk.connect(mst);
  latar.connect(mst);

  bising=ac.createBuffer(1,ac.sampleRate*6,ac.sampleRate);
  const d=bising.getChannelData(0);
  let l=0;
  for (let i=0;i<d.length;i++) {
    l=.96*l+.04*(Math.random()*2-1);
    d[i]=l*6;
  }
  // Lembutkan sambungan enam detik agar tidak terdengar seperti ketukan.
  for (let i=0;i<256;i++) {
    d[i]*=i/256;
    d[d.length-1-i]*=i/256;
  }
  function derau(nama,hz,laju,gerak) {
    const sumber=ac.createBufferSource(), f=ac.createBiquadFilter(), g=ac.createGain();
    sumber.buffer=bising;
    sumber.loop=true;
    sumber.playbackRate.value=laju;
    f.type='bandpass';
    f.frequency.value=hz;
    f.Q.value=.76;
    g.gain.value=0;
    if (gerak) {
      // Perubahan perlahan saat kepala kipas berayun atau angin bergeser.
      const ayun=ac.createOscillator(), lebar=ac.createGain();
      ayun.frequency.value=gerak;
      lebar.gain.value=hz*.23;
      ayun.connect(lebar).connect(f.frequency);
      ayun.start();
    }
    sumber.connect(f).connect(g).connect(latar);
    sumber.start(0,Math.random()*5);
    lapis[nama]=g.gain;
  }
  derau('atap',1620,1.22,.097);
  derau('angin',340,.78,.064);
  derau('kipas',134,.57,.08);
  t0=ac.currentTime+.1;
  campur();
  suasana();
  setInterval(putar,120);
}
function campur() {
  if (!ac) return;
  const set=(g,k,maks)=>{
    const nilai=aktif[k]?maks*volume[k]/100:0;
    g.gain.setTargetAtTime(nilai,ac.currentTime,.025);
  };
  set(mus,'musik',.34);
  set(efk,'efek',.7);
  set(latar,'latar',1);
}
function suasana() {
  if (!ac) return;
  const kos=tempat==='kamar', kantor=tempat==='kantor', judul=tempat==='judul';
  const hujan=judul || Hari.cuaca()===2;
  const jarak=duduk?.48:1;
  const atap=hujan?(kantor?.028:kos||judul?.064:.115):0;
  const angin=judul?.018:kos?.009:kantor?.013:.042;
  const mesinAC=kantor?.024:kos&&kipas?.052:0;
  for (const [k,v] of Object.entries({atap,angin,kipas:mesinAC})) {
    lapis[k].setTargetAtTime(v*jarak,ac.currentTime,.24);
  }
}
function ruang(nama,fokus=false,menyala) {
  tempat=nama;
  duduk=fokus;
  if (menyala!==undefined) kipas=!!menyala;
  suasana();
}
function atur(a) {
  for (const k of Object.keys(aktif)) {
    aktif[k]=!a.senyap && a[k];
    volume[k]=a.volume[k];
  }
  if (kaset!==a.kaset) {
    kaset=a.kaset;
    langkah=0;
  }
  campur();
}
document.addEventListener('visibilitychange',()=>{
  if (!ac) return;
  if (document.hidden) ac.suspend().catch(()=>{});
  else ac.resume().catch(()=>{});
});
function nada(f,t,d,v,tipe='triangle',ke=mus) { const o=ac.createOscillator(), g=ac.createGain(); o.type=tipe; o.frequency.value=f; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+.012); g.gain.exponentialRampToValueAtTime(.0008,t+d); o.connect(g).connect(ke); o.start(t); o.stop(t+d+.05); return o; }
function des(t,d,v,f,ke=mus) { const s=ac.createBufferSource(), g=ac.createGain(), q=ac.createBiquadFilter(); s.buffer=bising; q.type='bandpass'; q.frequency.value=f; g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.001,t+d); s.connect(q).connect(g).connect(ke); s.start(t,Math.random()); s.stop(t+d+.05); }
function putar() { if (!ac||ac.state!=='running'||!aktif.musik||document.hidden) { if (ac) t0=Math.max(t0,ac.currentTime+.1); return; } const K=KASET[kaset], q=60/K.bpm/2; if (t0<ac.currentTime) t0=ac.currentTime+.05; while (t0<ac.currentTime+.4) { const s=langkah%32, a=K.ak[Math.floor(s/8)], ay=s%2?q*.12:0, t=t0+ay; if (s%8===0) { a.forEach((n,i)=>nada(hz(n),t+i*.03,q*7.5,.11,'triangle')); nada(hz(a[0]-12),t,q*6,.26,'sine'); } if (s%8===5) a.slice(1).forEach(n=>nada(hz(n),t,q*2.4,.06)); if (!K.pelan) { if (s%8===0||s%8===5) { const o=nada(120,t,.22,.5,'sine'); o.frequency.exponentialRampToValueAtTime(42,t+.16); } if (s%8===4) des(t,.16,.32,1700); if (s%2) des(t,.05,.1,6500); } if (Math.random()<(K.pelan?.14:.24)) nada(hz(K.mel[Math.floor(Math.random()*K.mel.length)]),t,q*3,.075,'sine'); langkah++; t0+=q; } }
/* mesin motor: satu nada rendah yang naik mengikuti kecepatan. 0 mematikan */ let ms=null; function mesin(v) { if (!ac) return; if (!v||!aktif.efek) { if (ms) { ms.g.gain.setTargetAtTime(0,ac.currentTime,.08); const m=ms; ms=null; setTimeout(()=>m.o.forEach(o=>o.stop()),400); } return; } if (!ms) { const g=ac.createGain(), f=ac.createBiquadFilter(), o=[ac.createOscillator(),ac.createOscillator()]; f.type='lowpass'; f.frequency.value=420; g.gain.value=0; o[0].type='sawtooth'; o[1].type='square'; o.forEach(x=>{ x.connect(f); x.start(); }); f.connect(g).connect(efk); ms={g,f,o}; } const t=ac.currentTime; ms.o[0].frequency.setTargetAtTime(48+v*62,t,.09); ms.o[1].frequency.setTargetAtTime(24+v*31,t,.09); ms.f.frequency.setTargetAtTime(260+v*420,t,.1); ms.g.gain.setTargetAtTime(.05+v*.045,t,.1); }
const E={ bata:t=>{ des(t,.07,1,900,efk); nada(210,t,.07,.3,'square',efk); des(t+.07,.05,.7,1300,efk); }, tok:t=>{ nada(760,t,.04,.12,'square',efk); des(t,.03,.3,2400,efk); }, aduk:t=>{ des(t,.22,1.1,620,efk); des(t+.1,.16,.7,950,efk); }, minum:t=>{ for (let i=0;i<3;i++) { const o=nada(300+i*40,t+i*.16,.1,.22,'sine',efk); o.frequency.linearRampToValueAtTime(420+i*40,t+i*.16+.08); } }, tabrak:t=>{ des(t,.25,1.6,380,efk); nada(110,t,.2,.5,'square',efk); }, gubrak:t=>{ nada(70,t,.16,.8,'sine',efk); des(t,.12,1.2,260,efk); }, klik:t=>nada(620,t,.05,.12,'triangle',efk), ketik:t=>des(t,.03,.35,2600+Math.random()*900,efk), ketik2:t=>{ des(t,.035,.6,1500+Math.random()*500,efk); nada(190,t,.04,.12,'square',efk); }, benar:(t,n=0)=>{ [0,4,7].forEach((x,i)=>nada(hz(72+Math.min(n,14)+x),t+i*.07,.32,.2,'triangle',efk)); }, salah:t=>{ nada(196,t,.2,.2,'triangle',efk); nada(174,t+.11,.3,.2,'triangle',efk); }, cap:t=>{ const o=nada(130,t,.25,1,'sine',efk); o.frequency.exponentialRampToValueAtTime(38,t+.18); des(t,.09,1.3,500,efk); }, naik:t=>{ [60,64,67,72,76,79].forEach((n,i)=>nada(hz(n+7),t+i*.08,.5,.16,'triangle',efk)); }, uang:t=>{ nada(1320,t,.12,.14,'sine',efk); nada(1760,t+.08,.35,.14,'sine',efk); }, pintu:t=>{ des(t,.2,.5,320,efk); nada(90,t+.16,.16,.4,'sine',efk); }, meong:t=>{ const o=nada(520,t,.5,.12,'sawtooth',efk); o.frequency.linearRampToValueAtTime(860,t+.14); o.frequency.linearRampToValueAtTime(430,t+.48); } };

// Bunyi benda di kos dan slip upah. Variasi kecil mencegah langkah terasa mekanis.
E.langkah=t=>{
  const f=220+Math.random()*95;
  des(t,.085,.31,f,efk);
  des(t+.052,.105,.11,f*2.8,efk);
};
E.kursi=t=>{
  des(t,.19,.32,270,efk);
  des(t+.09,.18,.19,515,efk);
  des(t+.22,.1,.27,143,efk);
};
E.kertas=t=>{
  des(t,.115,.34,2100,efk);
  des(t+.055,.22,.27,1350,efk);
};
E.saklar=t=>{
  des(t,.028,.37,1220,efk);
  des(t+.026,.035,.25,530,efk);
};
E.dengkur=t=>{
  for (let i=0;i<24;i++) {
    const v=.1+.15*Math.sin(i*Math.PI/24);
    des(t+i*.041,.06,v,105+Math.random()*20,efk);
  }
};
return {
  siap,KASET,aktif,mesin,atur,ruang,
  main(n,...a) {
    if (ac&&ac.state==='running'&&aktif.efek&&!document.hidden) E[n]?.(ac.currentTime+.005,...a);
  }
};
})();
