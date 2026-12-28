// Hanya untuk latihan lokal dengan identitas tiruan. Tidak ada akun atau layanan berbayar.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { PGlite } from '@electric-sql/pglite'

const baca = nama => readFile(nama,'utf8')
const ui = process.env.HALAMAN || 'contoh'
const skema = process.env.SKEMA || 'contoh/skema.sql'
const salah = (status,pesan) => ({status,data:{pesan}})

export async function buka(lokasi) {
  const db = new PGlite(lokasi)
  await db.waitReady
  await db.transaction(async tx=>{
    const ada = await tx.query("SELECT to_regclass('public.lowongan') AS ada")
    if (ada.rows[0].ada) return
    await tx.exec(await baca(skema))
    const baru = await tx.query(`INSERT INTO lowongan(judul,tempat,tanggal,upah,kuota)
      VALUES ('Angkut pasir','Jalan Melati','2027-01-12',130000,3),
             ('Jaga warung','Gang Mawar','2027-01-12',95000,1),
             ('Kurir gudang','Kawasan Industri','2027-01-12',145000,1)
      RETURNING id,judul`)
    const id = baru.rows.find(x=>x.judul==='Kurir gudang').id
    await tx.query("INSERT INTO lamaran(lowongan_id,nama,hp) VALUES ($1,'Contoh','0000')",[id])
  })
  async function papan() {
    const hasil = await db.query('SELECT id,judul,tempat,upah,sisa FROM papan ORDER BY id')
    return hasil.rows.map(x=>({...x,id:Number(x.id),sisa:Number(x.sisa)}))
  }
  async function ubah(input,batal=false) {
    const {lowongan_id:id,hp,nama} = input||{}
    if (!Number.isSafeInteger(id)||typeof hp!=='string'||!/^[0-9]{4,15}$/.test(hp)
      ||(!batal&&(typeof nama!=='string'||!nama.trim()||nama.length>80)))
      return salah(400,'Periksa data. Pakai nomor contoh 4–15 digit.')
    return db.transaction(async tx=>{
      // Semua penulis mengambil kunci lowongan yang sama sebelum membaca kuota.
      const job = await tx.query('SELECT id FROM lowongan WHERE id=$1 FOR UPDATE',[id])
      if (!job.rows.length) return salah(404,'Lowongan tidak ditemukan.')
      const lama = (await tx.query('SELECT id,status FROM lamaran WHERE lowongan_id=$1 AND hp=$2',[id,hp])).rows[0]
      if (batal) {
        if(!lama||lama.status==='batal') return salah(404,'Tidak ada lamaran aktif.')
        await tx.query("UPDATE lamaran SET status='batal' WHERE id=$1",[lama.id])
        return {status:200,data:{pesan:'Dibatalkan.'}}
      }
      if (lama&&lama.status!=='batal') return salah(409,'Nomor sudah terdaftar.')
      const cek = await tx.query('SELECT sisa FROM papan WHERE id=$1',[id])
      if (!(Number(cek.rows[0]?.sisa)>0)) return salah(409,'Kuota penuh.')
      await tx.query(`INSERT INTO lamaran(lowongan_id,nama,hp) VALUES ($1,$2,$3)
        ON CONFLICT(lowongan_id,hp) DO UPDATE SET nama=EXCLUDED.nama,status='menunggu',dibuat=now()`,[id,nama.trim(),hp])
      return {status:201,data:{pesan:'Terdaftar.'}}
    })
  }
  return {papan,ubah,tutup:()=>db.close()}
}

export async function server(lokasi) {
  const app=await buka(lokasi)
  const http=createServer(async (req,res)=>{
    const kirim=(status,data,mime='application/json')=>{
      res.writeHead(status,{'Content-Type':mime+'; charset=utf-8','Cache-Control':'no-store'})
      res.end(mime==='application/json'?JSON.stringify(data):data)
    }
    try {
      if(req.method==='GET'){
        if(req.url==='/api/papan') return kirim(200,await app.papan())
        if(req.url==='/api/asisten'){
          const bebas=(await app.papan()).filter(d=>d.sisa>0)
          return kirim(200,{pesan:bebas.map(d=>d.judul+' · sisa '+d.sisa).join(', ')||'Semua penuh.'})
        }
        if(req.url==='/') return kirim(200,`<!doctype html><html lang="id"><meta charset="utf-8">
          <meta name="viewport" content="width=device-width,initial-scale=1"><title>Papan lokal</title>
          <link rel="stylesheet" href="/gaya.css"><body><p>Latihan lokal · pakai data fiktif saja</p>
          ${await baca(ui+'/index.html')}
          <hr><form id="batal"><label>ID lowongan <input name="id" type="number" required></label>
          <label>Nomor contoh <input name="nomor" required></label><button>Batalkan lamaran</button></form>
          <button id="asisten" type="button">Tanya sisa ke asisten lokal</button><p id="jawaban" role="status"></p>
          <script type="module" src="/papan.js"></script><script type="module" src="/tambahan.js"></script></body></html>`,'text/html')
        if(req.url==='/gaya.css') return kirim(200,await baca(ui+req.url),'text/css')
        if(req.url==='/papan.js') return kirim(200,await baca(ui+req.url),'text/javascript')
        if(req.url==='/tambahan.js') return kirim(200,await baca('tambahan.js'),'text/javascript')
      }
      if(req.url==='/api/lamaran'&&['POST','DELETE'].includes(req.method)){
        if(!req.headers['content-type']?.startsWith('application/json')) return kirim(415,{pesan:'Butuh JSON.'})
        let raw=''
        req.setEncoding('utf8')
        for await(const chunk of req){raw+=chunk;if(raw.length>4096)return kirim(413,{pesan:'Data terlalu panjang.'})}
        const hasil=await app.ubah(JSON.parse(raw),req.method==='DELETE')
        return kirim(hasil.status,hasil.data)
      }
      kirim(404,{pesan:'Tidak ditemukan.'})
    }catch(e){kirim(e instanceof SyntaxError?400:500,{pesan:'Permintaan gagal. Periksa data dan skema.'})}
  })
  http.once('close',()=>app.tutup())
  return http
}
if(import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const port=Number(process.env.PORT||4174)
  const api=await server(process.env.UJI?undefined:'data-lokal')
  api.listen(port,'127.0.0.1',()=>console.log('Papan lokal siap di http://127.0.0.1:'+port))
}
