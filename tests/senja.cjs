/* node --test tests/senja.cjs
   Jalankan skrip asli sesuai index.html. DOM, Web Audio dan GPU diganti
   tiruan kecil. Geometri, ekonomi, teks, data simpanan dan logika UI asli. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const file = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const noop = () => {};

function game() {
  const elements = new Map(), events = {}, intervals = [], audio = [];
  const ctx = new Proxy({
    createRadialGradient: () => ({addColorStop:noop}),
    createLinearGradient: () => ({addColorStop:noop}),
    measureText: s => ({width:s.length*12})
  }, {get:(o,k) => o[k] ?? noop});
  function element(key) {
    if (!elements.has(key)) elements.set(key, {
      dataset:{}, style:{}, classList:{add:noop,remove:noop,toggle:noop},
      addEventListener:noop, setAttribute:noop, removeAttribute:noop, focus:noop, querySelector:element, querySelectorAll:()=>[],
      getContext:kind=>kind==='2d'?ctx:null,
      showModal(){ this.open=true; }, close(){ this.open=false; }
    });
    return elements.get(key);
  }
  const document = {
    body:element('body'), documentElement:element('html'),
    querySelector:element, querySelectorAll:()=>[], createElement:()=>element(Symbol()),
    addEventListener(k,fn){ (events[k]??=[]).push(fn); }
  };
  const sandbox = {
    document,console,performance,innerWidth:1280,innerHeight:720,devicePixelRatio:1,
    setTimeout:fn=>queueMicrotask(fn),clearTimeout:noop,setInterval:fn=>intervals.push(fn),
    requestAnimationFrame:()=>1,cancelAnimationFrame:noop,
    localStorage:{setItem:noop,getItem:()=>null},
    matchMedia:()=>({matches:false}),addEventListener:noop
  };
  sandbox.window=sandbox;
  const vmGame=vm.createContext(sandbox);
  const run=(code,filename)=>vm.runInContext(code,vmGame,{filename});
  for (const [,name] of file('index.html').matchAll(/<script src="([^"]+)" defer/g)) {
    run(file(name),name);
  }
  return {sandbox,run,element,events,intervals,audio,document};
}

test('Menu, simpanan lama, profil dan pemasang tanpa WebGL atau audio',async()=>{
  const {run,element}=game();
  const menu=element('#judul');
  assert.match(menu.innerHTML,/Mulai dari nol/);
  await run('Pasang.A.mainringan()');
  assert.match(element('#dlg').innerHTML,/Nama panggilan/);
  run("G=Main.rapikan({nama:'<tes>',atur:{musik:false,efek:false,ringan:true}}); Alur.awal()");
  assert.equal(run('G.atur.latar'),false);
  assert.match(menu.innerHTML,/&lt;tes&gt;/);
  assert.match(menu.innerHTML,/Lanjutkan tanpa 3D/);
  await run('Alur.masuk()');
  assert.equal(run('Alur.ada3'),false);
  assert.match(element('#isi').innerHTML,/Flashdisk/);
  run("Pasang.A.pbios('usb'); Pasang.A.pbios('coba')");
  assert.match(element('#isi').innerHTML,/Simulasi Ubuntu/);
  assert.equal(run('Main.rapikan({atur:{kaset:-1.8,volume:{musik:200}}}).atur.volume.musik'),100);
  assert.equal(run('Main.rapikan({atur:{kaset:-1.8}}).atur.kaset'),1);
});

function fakeAudio(audio) {
  const param=()=>({value:0,setTargetAtTime(v){this.value=v;},setValueAtTime:noop,
    linearRampToValueAtTime:noop,exponentialRampToValueAtTime:noop});
  const node=()=>({connect(n){ this.to=n; return n; }, start:noop,stop:noop,gain:param(),frequency:param(),playbackRate:param(),Q:param()});
  return class {
    sampleRate=8000; currentTime=0; state='running'; destination=node(); gains=[]; sources=[];
    constructor(){audio.push(this);}
    createDynamicsCompressor=node; createBiquadFilter=node; createOscillator=node;
    createGain(){const g=node(); this.gains.push(g.gain); return g;}
    createBufferSource(){const n=node(); this.sources.push(n); return n;}
    createBuffer(_,n){return {getChannelData:()=>new Float32Array(n)};}
    async resume(){this.state='running';}
    async suspend(){this.state='suspended';}
  };
}

test('Mixer independen, satu graf, cuaca, mode fokus dan tab latar',()=>{
  const {run,sandbox,audio,events,element,document,intervals}=game();
  sandbox.AudioContext=fakeAudio(audio);
  run('Alur.awal()');
  assert.equal(audio.length,0);
  run('Pasang.A.audio(); Suara.siap()');
  assert.equal(audio.length,1);
  assert.equal(intervals.length,1);
  const ac=audio[0], [music,sfx,room]=ac.gains;
  const [rain,wind,fan]=ac.sources.filter(s=>s.loop).map(s=>s.to.to.gain);
  assert.ok(rain.value>0);
  run("Suara.ruang('kamar',false,true)");
  assert.equal(rain.value,0);
  const before=fan.value;
  run("Suara.ruang('kamar',true)");
  assert.ok(fan.value>0 && fan.value<before);
  run("Suara.ruang('kamar',false,false)");
  assert.equal(fan.value,0);
  run("while(Hari.cuaca()!==2 && G.hari<100) G.hari++; Suara.ruang('ojol')");
  assert.ok(rain.value>0 && wind.value>0);
  const input={dataset:{volume:'musik'},valueAsNumber:0,previousElementSibling:{}};
  element('.mixer').oninput({target:input});
  assert.equal(music.value,0);
  assert.ok(sfx.value>0 && room.value>0);
  run('G.atur.senyap=true; Alur.terapkan()');
  assert.ok([music,sfx,room].every(p=>p.value===0));
  run('G=Main.rapikan(JSON.parse(JSON.stringify(G))); G.atur.senyap=false; Alur.terapkan()');
  assert.equal(music.value,0);
  assert.ok(sfx.value>0 && room.value>0);
  for (const hidden of [true,false]) {
    document.hidden=hidden;
    events.visibilitychange.forEach(fn=>fn());
    assert.equal(ac.state,hidden?'suspended':'running');
  }
});

test('Geometri kamar, lampu meja, kipas dan monitor tambahan',async()=>{
  const {run,sandbox}=game();
  const three=require('../three.min.js');
  sandbox.THREE={...three,
    WebGLRenderer:class {shadowMap={}; setPixelRatio(){} setSize(){} render(){}},
    PMREMGenerator:class {fromScene(){return {texture:new three.Texture()};} dispose(){}}
  };
  run(file('dunia.js'),'dunia.js');
  assert.ok(await run('Dunia.siapkan()'));
  run("G.siap=true; G.beli.monitor=1; Dunia.masuk('kamar')");
  const {scene}=run('Dunia.alat');
  const lights=scene.children.filter(o=>o.isPointLight);
  assert.equal(lights.length,2);
  const points=run('Dunia._.titik');
  const lamp=points.find(p=>p.t()==='Matikan lampu meja');
  lamp.f();
  assert.equal(lights.filter(o=>o.visible).length,1);
  assert.equal(lamp.t(),'Nyalakan lampu meja');
  lamp.f();
  assert.ok(lights.every(o=>o.visible));
  const fan=points.find(p=>p.t()==='Matikan kipas');
  fan.f();
  assert.equal(fan.t(),'Nyalakan kipas');
  scene.traverse(o=>{
    if (o.isMesh) assert.ok(o.geometry.attributes.position.array.every(Number.isFinite));
  });
});

test('Draf CV memisahkan latihan dan riwayat kerja pemain',()=>{
  const {run}=game();
  const cv=run("G.misi.d1={b:3}; Main.cari('cv').karya()[0][1]");
  assert.match(cv,/Latihan di simulator/);
  assert.doesNotMatch(cv,/Pekerja harian\. Bangunan/);
});

test('Laptop menampilkan durasi tugas, progres dan kontrol suara',async()=>{
  const {run,element}=game();
  run("G.siap=true; G.nama='Rani'; G.atur.ringan=true");
  await run('Alur.masuk()');
  assert.match(element('#isi').innerHTML,/Kos 07 · [^<]+menit/);
  assert.match(element('#isi').innerHTML,/Mulai misi/);
  assert.match(element('#jam').textContent,/19\.00/);
  run("Desk.buka('atur')");
  assert.match(element('#isi').innerHTML,/Atur volume dan suara/);
  run("Desk.buka('kelas')");
  assert.match(element('#isi').innerHTML,/Pakai uang game/);
});
