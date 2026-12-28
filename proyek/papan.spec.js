import {test,expect} from '@playwright/test'

test('Melamar dari halaman tahap dua lalu memeriksa data setelah reload',async({page})=>{
  await page.goto('/')
  const kartu=page.getByRole('listitem').filter({hasText:'Angkut pasir'})
  await expect(kartu).toContainText(/sisa\D*3/i)
  await expect(page.getByRole('listitem').filter({hasText:'Kurir gudang'}).getByRole('button')).toBeDisabled()
  async function daftar(){
    await kartu.getByRole('button').click()
    await page.getByLabel('Nama',{exact:true}).fill('Uji')
    await page.getByLabel('Nomor HP').fill('0001234')
    await page.locator('#daftar button').click()
  }
  await daftar()
  await expect(kartu).toContainText(/sisa\D*2/i)
  await page.reload()
  await expect(kartu).toContainText(/sisa\D*2/i)
  await daftar()
  await expect(page.locator('#status')).toContainText(/sudah/i)
  await page.getByRole('button',{name:'Tanya sisa ke asisten lokal'}).click()
  await expect(page.locator('#jawaban')).toContainText(/Angkut pasir · sisa 2/)
  const id=(await (await page.request.get('/api/papan')).json()).find(x=>x.judul==='Angkut pasir').id
  await page.getByLabel('ID lowongan').fill(String(id))
  await page.getByLabel('Nomor contoh').fill('0001234')
  await page.getByRole('button',{name:'Batalkan lamaran'}).click()
  await expect(kartu).toContainText(/sisa\D*3/i)
})
