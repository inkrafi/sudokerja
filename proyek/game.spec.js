import {test,expect} from '@playwright/test'
import fs from 'node:fs/promises'

const btn=(p,a,v)=>p.locator(`[data-a="${a}"]${v===undefined?'':`[data-v="${v}"]`}`)
const k=(p,a,v)=>p.locator(`[data-k="${a}"]${v===undefined?'':`[data-v="${v}"]`}`)
const next=p=>btn(p,'planjut').click()
const noOverlay=p=>expect(p.locator('#pudar')).not.toHaveClass(/\bon\b/)
async function dismissCaps(p){
  for(let i=0;i<12;i++){
    await p.waitForTimeout(700);
    if(!await p.locator('#capbaru').isVisible())return
    await p.locator('#capbaru [data-a=tutupcap]').click()
  }
}
async function start(p,seed){
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  // Permainan harus tetap bekerja dengan huruf bawaan tanpa koneksi eksternal.
  await p.route('https://fonts.googleapis.com/**',r=>r.abort())
  if(seed)await p.addInitScript(s=>{if(window===window.top&&!localStorage.getItem('kamar-3x4-1'))localStorage.setItem('kamar-3x4-1',JSON.stringify({v:2,...s}))},seed)
  await p.goto('/')
  await expect(p.getByRole('heading',{name:'sudo kerja'})).toBeVisible()
  return errors
}
const viewportOK=p=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)
const nav=(p,a)=>p.locator('#dok [data-a='+a+']').click()

test.describe('Perangkat sentuh',()=>{
test.use({hasTouch:true,isMobile:true,viewport:{width:390,height:844}})
test('Pemula HP: nama, keamanan installer, terminal, kasus ulang dan backup',async({page:p})=>{
  await p.setViewportSize({width:390,height:844})
  const errors=await start(p)
  expect(await viewportOK(p)).toBeTruthy()
  await btn(p,'mainringan').click()
  await p.locator('#nama').fill('Pemula Uji')
  await expect(p.locator('#dlg')).toBeVisible()
  await p.screenshot({path:'test-results/profil-hp.png'})
  await btn(p,'simpanfoto').click()
  await noOverlay(p)
  await btn(p,'pbios','ssd').click()
  await expect(p.locator('#bpesan')).toContainText('Tidak ada sistem operasi')
  await btn(p,'pbios','usb').click()
  await btn(p,'pbios','coba').click()
  for(const v of ['id','us','kos']){
    await btn(p,'popsi',v).click()
    await next(p)
  }
  await btn(p,'popsi','pokok').click()
  await p.locator('input[data-p=drv]').click()
  await next(p)
  await expect(p.locator('#isi h1')).toHaveText('Kalau ini laptop keluarga?')
  await btn(p,'popsi','hapus').click()
  await expect(btn(p,'planjut')).toBeDisabled()
  await btn(p,'popsi','coba').click()
  await next(p)
  await expect(p.locator('#isi h1')).toHaveText('SSD kosong di simulator')
  await btn(p,'popsi','hapus').click()
  await next(p)
  await next(p)
  await btn(p,'popsi','jkt').click()
  await next(p)
  await btn(p,'pselesai').click({timeout:15000})
  await dismissCaps(p)
  await btn(p,'mulai','d1').click()
  await expect(p.locator('.bekal')).toBeVisible()
  await k(p,'ajar').click()
  await k(p,'lanjut').click()
  await k(p,'lanjut').click()
  await k(p,'jawab','0').click()
  await expect(k(p,'lanjut')).toBeDisabled()
  await k(p,'jawab','1').click()
  await k(p,'lanjut').click()
  await k(p,'sisi','alat').click()
  const term=p.getByRole('textbox',{name:'Ketik perintah lalu Enter'})
  for(const s of ['whoami','sudo apt update','sudo apt upgrade','cat /etc/os-release']){
    await term.fill(s)
    await term.press('Enter')
  }
  await k(p,'sisi','tugas').click()
  await expect(p.locator('#periksa')).toContainText('4 dari 4')
  await k(p,'kirim').click()
  await dismissCaps(p)
  expect(await p.evaluate(()=>G.misi.d1.b)).toBe(3)
  await btn(p,'buku','d1').click()
  const dialog=p.locator('#dlg')
  await expect(dialog).toBeVisible()
  const c=await p.evaluate(()=>Catatan.baca('d1'))
  const jawab=async v=>{
    if(c.b==='#')await dialog.getByRole('textbox',{name:'Jawaban angka'}).fill(v)
    else await dialog.getByLabel(v,{exact:true}).check()
    await dialog.getByRole('button',{name:'Periksa jawaban'}).click()
  }
  await jawab(c.b==='#'?'0':c.b)
  await expect(dialog.locator('.hasil-kasus')).toContainText('Coba lagi')
  await jawab(c.a)
  await expect(dialog.locator('.hasil-kasus')).toContainText('Kasus kedua terbuka')
  await dialog.locator('[data-cat=teks]').fill('Uji terminal: update dulu, upgrade sesudah.')
  await dialog.getByRole('button',{name:'Selesai',exact:true}).click()
  await p.clock.setFixedTime(new Date(await p.evaluate(()=>G.buku.d1.t+3*86400000+2000)))
  await nav(p,'misi')
  await expect(p.locator('.bekal summary')).toContainText('1 kasus baru')
  await btn(p,'buku','d1').click()
  await expect(dialog).toContainText('Kasus 2 dari 2')
  const c2=await p.evaluate(()=>Catatan.baca('d1',1))
  if(c2.b==='#')await dialog.getByRole('textbox',{name:'Jawaban angka'}).fill(c2.a)
  else await dialog.getByLabel(c2.a,{exact:true}).check()
  await dialog.getByRole('button',{name:'Periksa jawaban'}).click()
  await expect(dialog.locator('.hasil-kasus')).toContainText('Tepat')
  await dialog.getByRole('button',{name:'Selesai',exact:true}).click()
  await nav(p,'atur')
  await btn(p,'ambilkode').click()
  const saved=await p.locator('#kode').inputValue()
  expect(saved.length).toBeGreaterThan(100)
  expect(await p.evaluate(s=>Desk.bacaB(s).buku.d1.ulang,saved)).toBeTruthy()
  await p.waitForTimeout(350)
  await p.reload()
  await expect(p.locator('#judul')).toContainText('Pemula Uji')
  expect(await viewportOK(p)).toBeTruthy()
  await p.setViewportSize({width:844,height:390})
  await expect(p.locator('#judul [data-a=mainringan]')).toBeVisible()
  expect(await viewportOK(p)).toBeTruthy()
  expect(errors).toEqual([])
})

test('Kamar 3D pada layar sentuh: geser pandangan, tombol interaksi, rotasi layar',async({page:p})=>{
  const errors=await start(p,{nama:'Uji Sentuh',siap:true,atur:{nyaman:true}})
  await btn(p,'main').tap()
  await expect(p.locator('#gl')).toBeVisible({timeout:20000})
  await noOverlay(p)
  await expect(p.locator('#tuas')).toBeVisible()
  expect(await p.evaluate(()=>Alur.ada3&&Dunia.alat.sentuh)).toBeTruthy()
  const before=await p.evaluate(()=>Dunia.alat.P.yaw)
  const cdp=await p.context().newCDPSession(p)
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:320,y:300}]})
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:250,y:300}]})
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
  expect(await p.evaluate(()=>Math.abs(Dunia.alat.P.yaw)>0&&Dunia.alat.P.yaw!==0)).toBeTruthy()
  expect(await p.evaluate(()=>Dunia.alat.P.yaw)).not.toBe(before)
  await p.evaluate(()=>{
    const t=Dunia.alat.daftar().find(x=>x.t()==='Matikan lampu meja'),x=.35,z=-.3
    const dx=t.p.x-x,dz=t.p.z-z
    Dunia.letak(x,z,Math.atan2(-dx,-dz),Math.atan2(t.p.y-1.55,Math.hypot(dx,dz)))
  })
  await expect(p.locator('#aksi3')).toHaveText('Matikan lampu meja',{timeout:10000})
  await p.locator('#aksi3').tap()
  await expect(p.locator('#aksi3')).toHaveText('Nyalakan lampu meja')
  await p.setViewportSize({width:844,height:390})
  await expect(p.locator('#gl')).toBeVisible()
  expect(await viewportOK(p)).toBeTruthy()
  expect(errors).toEqual([])
})

})

test('Kamar nyata WebGL: berjalan, lampu, kipas, Oyen, struk, laptop dan mixer',async({page:p})=>{
  await p.setViewportSize({width:1280,height:720})
  const errors=await start(p,{nama:'Uji Kos',siap:true,atur:{nyaman:true},hari:2,
    bon:[{hari:1,kerja:'warung',kotor:80000,biaya:10000,bonus:15000,bersih:70000,menit:480,capek:18}]})
  await btn(p,'main').click()
  await expect(p.locator('#gl')).toBeVisible({timeout:20000})
  await noOverlay(p)
  expect(await p.evaluate(()=>Alur.ada3)).toBeTruthy()
  const gl=await p.evaluate(()=>Dunia.alat.ren.getContext().getParameter(Dunia.alat.ren.getContext().VERSION))
  expect(gl).toContain('WebGL')
  await p.evaluate(()=>Dunia.letak(.35,.35,0,-.1))
  await p.screenshot({path:'test-results/kamar.png'})
  const before=await p.evaluate(()=>Dunia.alat.P.z)
  await p.keyboard.down('w')
  await p.waitForTimeout(600)
  await p.keyboard.up('w')
  expect(await p.evaluate(()=>Dunia.alat.P.z)).toBeLessThan(before)
  async function arah(label,x,z){
    await p.evaluate(({label,x,z})=>{
      const t=Dunia.alat.daftar().find(x=>x.t()===label)
      if(!t)throw Error('Interaksi tidak ada: '+label)
      const dx=t.p.x-x,dz=t.p.z-z,dy=t.p.y+(t.dy||0)-1.55
      Dunia.letak(x,z,Math.atan2(-dx,-dz),Math.atan2(dy,Math.hypot(dx,dz)))
    },{label,x,z})
    await expect(p.locator('#aksi3')).toHaveText(label,{timeout:10000})
    await p.keyboard.press('e')
  }
  await arah('Matikan lampu meja',.35,-.3)
  await expect(p.locator('#aksi3')).toHaveText('Nyalakan lampu meja')
  await arah('Nyalakan lampu meja',.35,-.3)
  await arah('Matikan kipas',.27,-.35)
  await expect(p.locator('#aksi3')).toHaveText('Nyalakan kipas')
  await arah('Elus Oyen',.15,.35)
  expect(await p.evaluate(()=>G.elus)).toBe(1)
  await arah('Baca struk kerja',-.2,-.4)
  await expect(p.locator('#dlg')).toContainText('Struk Kos 07')
  await p.locator('#dlg summary').click()
  await expect(p.locator('#dlg')).toContainText('Rp70.000')
  await p.locator('#dlg [data-a=tutup]').click()
  await arah('Duduk dan buka laptop',.5,-.25)
  await expect(p.locator('#pc')).toBeVisible({timeout:15000})
  await btn(p,'audio').filter({visible:true}).click()
  await p.locator('#vol-musik').fill('0')
  await p.locator('#vol-latar').fill('35')
  await p.locator('#dlg input[data-atur=senyap]').check()
  expect(await p.evaluate(()=>G.atur.senyap)).toBeTruthy()
  expect(await p.evaluate(()=>G.atur.musik)).toBeFalsy()
  expect(await p.evaluate(()=>G.atur.volume.latar)).toBe(35)
  await p.locator('#dlg [data-a=tutup]').click()
  await p.locator('#atas [data-a=berdiri]').click()
  await expect(p.locator('#gl')).toBeVisible()
  await p.waitForTimeout(350)
  await p.reload()
  expect(await p.evaluate(()=>G.atur.senyap&&!G.atur.musik&&G.atur.volume.latar===35)).toBeTruthy()
  expect(errors).toEqual([])
})

test('Mode ringan: portofolio swasta, publik, dan CV bebas pengalaman fiktif',async({page:p})=>{
  const errors=await start(p,{nama:'Uji Portfolio',siap:true,atur:{ringan:true},misi:{d4:{b:3,karya:[['a/data.txt','data pribadi khusus'],['b/data.txt','hasil kerja']]}}})
  await btn(p,'mainringan').click()
  await noOverlay(p)
  await nav(p,'porto')
  await p.locator('.karyas details').first().locator('summary').click()
  const unduh=p.waitForEvent('download')
  await btn(p,'arsip','d4').click()
  const zip=await unduh
  expect(zip.suggestedFilename()).toBe('d4.zip')
  const buf=await fs.readFile(await zip.path())
  expect(buf.includes(Buffer.from('karya/a/data.txt'))).toBeTruthy()
  expect(buf.includes(Buffer.from('data pribadi khusus'))).toBeTruthy()
  await btn(p,'ekspor').click()
  await p.locator('#dlg input[value=d4]').check()
  await expect(p.locator('#praporto')).toBeVisible()
  const frame=p.frameLocator('#praporto iframe')
  await expect(frame.locator('body')).toContainText('Perusahaan dan data bersifat fiktif')
  await expect(frame.locator('body')).not.toContainText('data pribadi khusus')
  const html=p.waitForEvent('download')
  await btn(p,'unduhhtml').click()
  expect((await html).suggestedFilename()).toBe('portofolio.html')
  await p.locator('#dlg [data-a=tutup]').click()
  await btn(p,'pribadi').click()
  await p.locator('#dlg #asli').fill('Nama asli uji')
  await p.locator('#dlg #riwayat').fill('Pengalaman nyata sendiri')
  await expect(p.locator('#cad')).toHaveValue(/Pengalaman nyata sendiri/)
  await expect(p.locator('#cad')).not.toHaveValue(/kuli bangunan/i)
  await p.locator('#dlg [data-a=tutup]').click()
  await btn(p,'bagikan').first().click()
  await expect(p.locator('#kart img')).toBeVisible({timeout:15000})
  const kartu=p.waitForEvent('download')
  await btn(p,'simpankartu').click()
  const png=await kartu
  expect(png.suggestedFilename()).toBe('sudo-kerja.png')
  const header=await fs.readFile(await png.path())
  expect(header.subarray(0,8).toString('hex')).toBe('89504e470d0a1a0a')
  await expect(p.locator('#dlg')).toBeHidden()
  await expect(p.locator('#capbaru')).toBeVisible()
  await dismissCaps(p)
  expect(errors).toEqual([])
})

test('Bank 88 misi: solusi teknis, opsi rancang/rapat, pratinjau dan lab lokal',async({page:p})=>{
  await start(p)
  const report=await p.evaluate(async()=>{
    const hasil=[],kotak=document.createElement('div');
    kotak.style.cssText='position:absolute;left:-10000px;top:0;width:800px';
    document.body.append(kotak);
    const pilihan=function*(l,i=0,p=[]){if(i===l.length){yield p.slice();return}for(let n=0;n<l[i];n++)yield*pilihan(l,i+1,[...p,n])};
    for(const m of MISI){
      try{
        let C=[];
        if(m.alat==='py'){
          const r=Mesin.py(m,m.solusi);if(r.err)throw Error(r.err.msg);C=Mesin.nilai(m.cek,r.p);
        }else if(m.alat==='sh'){
          const s=new Sh(m.sh||{});for(const l of m.solusi)typeof l==='string'?s.run(l):s.simpan(l.edit,l.isi);
          C=Mesin.nilai(m.cek,s);
        }else if(m.alat==='sql'){
          const r=await Mesin.sql(m,m.solusi);C=r.C||Mesin.bandingSql(m,r)
        }else if(m.alat==='web'){
          const r=await Mesin.web(m,{...m.berkas,...m.solusi},kotak,{uji:true,lebar:600});
          if(!r.c)throw Error(r.err||'Pratinjau tidak memberi hasil');
          C=r.c;r.f.remove();
        }else if(m.alat==='tinjau'){
          C=Mesin.cocokTinjau(m,Object.fromEntries(m.temuan.map((t,i)=>[i,1])));
          if(m.temuan.some(t=>!t.o[t.y]||!t.b.every(n=>n>0&&n<=m.kode.split('\n').length)))throw Error('Temuan tidak valid')
        }else if(m.alat==='rancang'){
          const R=m.rancang;
          for(const q of pilihan(R.slot.map(s=>s.o.length))){
            C=Mesin.rancang(m,q).C;if(C.every(c=>c.ok))break
          }
        }else if(m.alat==='rapat'){
          const R=m.rapat,s=R.simpul.map(()=>1);
          if(R.babak){for(const j of pilihan(R.babak.map(b=>b.o.length))){C=Mesin.rapat(m,{j,s,t:[]});if(C.every(c=>c.ok))break}}
          else{
            const t=[...new Set(R.topik.map(([f])=>R.tanya.findIndex(x=>x.f===f)))];
            if(t.includes(-1)||t.length>R.jatah)throw Error('Topik tidak dapat dicapai');
            C=Mesin.rapat(m,{j:[],s,t});
          }
        }else if(m.alat==='lab'){hasil.push({id:m.id,alat:m.alat,lab:m.lab,cek:0,gagal:[]});continue}
        else throw Error('Alat tidak dikenal');
        hasil.push({id:m.id,alat:m.alat,cek:C.length,gagal:C.filter(c=>!c.ok).map(c=>c.n+': '+(c.k||''))});
      }catch(e){hasil.push({id:m.id,alat:m.alat,cek:0,gagal:[e.message||String(e)]})}
    }
    kotak.remove();
    return hasil
  })
  const n=report.reduce((a,r)=>a+r.cek,0)
  console.log('Pemeriksaan mesin:',n,'pada',report.length,'misi;',JSON.stringify(report.reduce((a,r)=>(a[r.alat]=(a[r.alat]||0)+1,a),{})))
  expect(report.length).toBe(88)
  expect(report.filter(r=>r.gagal.length),JSON.stringify(report.filter(r=>r.gagal.length),null,2)).toEqual([])
  // Lab hanya situs tiruan. Periksa seluruh ID dapat dibuka, tanpa mengirim serangan.
  const labs=report.filter(r=>r.alat==='lab')
  await p.goto('/lab.html')
  const daftar=await p.evaluate(()=>LEVELS.map(l=>({id:l.id,name:l.name})))
  expect(labs.filter(r=>!daftar.some(l=>l.id===r.lab))).toEqual([])
  expect(labs.length).toBe(12)
  for(const r of labs){
    await p.goto('/lab.html#'+r.lab)
    await p.reload()
    await expect(p.locator('#app')).toContainText(daftar.find(l=>l.id===r.lab).name)
  }
})

test('Giliran kerja: struk nyata permainan, upah bersih, pilihan makan dan save',async({page:p})=>{
  const errors=await start(p,{nama:'Uji Warung',siap:true,hari:4,jam:8,kali:{warung:2},atur:{ringan:true}})
  await btn(p,'mainringan').click()
  await noOverlay(p)
  await nav(p,'harian')
  const awal=await p.evaluate(()=>G.uang)
  await btn(p,'hcepat','warung').click()
  await noOverlay(p)
  await expect(p.locator('#lembarh')).toContainText('Upah hari ini')
  expect(await p.evaluate(()=>G.bon.length)).toBe(1)
  const bon=await p.evaluate(()=>G.bon[0])
  expect(bon.kerja).toBe('warung')
  expect(bon.bersih).toBe(bon.kotor-bon.biaya)
  expect(await p.evaluate(()=>G.uang)).toBe(awal+bon.bersih)
  await btn(p,'hmakan','telur').click()
  await noOverlay(p)
  await dismissCaps(p)
  expect(await p.evaluate(()=>G.uang)).toBe(awal+bon.bersih-8000)
  await p.waitForTimeout(400)
  await p.reload()
  expect(await p.evaluate(()=>G.bon[0].bersih)).toBe(bon.bersih)
  expect(errors).toEqual([])
})
