import test from 'node:test'
import assert from 'node:assert/strict'
import {buka,server} from './server.js'
import {mkdtemp,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

test('Kuota terakhir, duplikat, pembatalan, daftar ulang dan restart',async t=>{
  const folder=await mkdtemp(join(tmpdir(),'kos-pg-'))
  let app=await buka(folder)
  t.after(async()=>{await app.tutup();await rm(folder,{recursive:true,force:true})})
  const job=(await app.papan()).find(x=>x.sisa===1)
  const orang=['0111','0222'].map(hp=>({nama:'Uji',lowongan_id:job.id,hp}))
  const hasil=await Promise.all(orang.map(x=>app.ubah(x)))
  assert.deepEqual(hasil.map(x=>x.status).sort(),[201,409])
  const pemenang=orang[hasil.findIndex(x=>x.status===201)]
  const sisa=async()=>(await app.papan()).find(x=>x.id===job.id).sisa
  assert.equal((await app.ubah(pemenang)).status,409)
  assert.equal(await sisa(),0)
  assert.equal((await app.ubah(pemenang,true)).status,200)
  assert.equal((await app.ubah(pemenang,true)).status,404)
  assert.equal(await sisa(),1)
  assert.equal((await app.ubah(pemenang)).status,201)
  assert.equal((await app.ubah({...pemenang,hp:''})).status,400)
  await app.tutup()
  app=await buka(folder)
  assert.equal(await sisa(),0)
})

test('Kontrak HTTP lokal, asisten berbasis data dan respons invalid',async t=>{
  const app=await server(undefined);
  await new Promise(r=>app.listen(0,'127.0.0.1',r));
  t.after(()=>new Promise(r=>app.close(r)));
  const base='http://127.0.0.1:'+app.address().port;
  const http=(path,options)=>fetch(base+path,options);
  assert.equal((await http('/')).status,200);
  const jobs=await (await http('/api/papan')).json();
  const job=jobs.find(j=>j.judul==='Angkut pasir');
  const x={lowongan_id:job.id,nama:'Uji HTTP',hp:'001234'};
  const kirim=(method,input)=>http('/api/lamaran',{method,headers:{'content-type':'application/json'},body:JSON.stringify(input)});
  assert.equal((await kirim('POST',x)).status,201);
  assert.equal((await kirim('POST',x)).status,409);
  assert.equal((await kirim('POST',{...x,lowongan_id:'salah'})).status,400);
  assert.match((await(await http('/api/asisten')).json()).pesan,/Angkut pasir · sisa 2/);
  assert.equal((await kirim('DELETE',x)).status,200);
  assert.match((await(await http('/api/asisten')).json()).pesan,/Angkut pasir · sisa 3/);
  assert.equal((await http('/api/lamaran',{method:'POST',body:'x'})).status,415);
  assert.equal((await http('/tidak-ada')).status,404);
});
