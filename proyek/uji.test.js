import test from 'node:test'
import assert from 'node:assert/strict'
import {buka} from './server.js'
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
