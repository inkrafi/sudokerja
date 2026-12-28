const papan = document.querySelector('#papan');
const status = document.querySelector('#status');
const form = document.querySelector('#daftar');
const rupiah = (n) => 'Rp' + n.toLocaleString('id-ID');
let dipilih = null;

function gambar(data) {
  papan.replaceChildren();
  for (const d of data) {
    const li = document.createElement('li');
    const judul = document.createElement('h3');
    judul.textContent = d.judul;
    const isi = document.createElement('p');
    isi.textContent = 'ID ' + d.id + ' · ' + d.tempat + ', ' + rupiah(d.upah) + ', sisa ' + d.sisa;
    const tombol = document.createElement('button');
    tombol.textContent = d.sisa > 0 ? 'Daftar' : 'Penuh';
    tombol.disabled = d.sisa <= 0;
    tombol.addEventListener('click', () => {
      dipilih = d;
      document.querySelector('#pilihan').textContent = 'Daftar: ' + d.judul;
      form.hidden = false;
      form.nama.focus();
    });
    li.append(judul, isi, tombol);
    papan.append(li);
  }
}

async function muat() {
  status.textContent = 'Memuat lowongan...';
  papan.replaceChildren();
  try {
    const r = await fetch('/api/papan');
    if (!r.ok) throw new Error('server menjawab ' + r.status);
    const data = await r.json();
    gambar(data);
    status.textContent = data.length ? '' : 'Belum ada lowongan hari ini.';
  } catch (e) {
    status.textContent = 'Lowongan gagal dimuat. Coba lagi sebentar lagi.';
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const tombol = form.querySelector('button');
  if (tombol.disabled) return;
  tombol.disabled = true;
  try {
    const r = await fetch('/api/lamaran', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        lowongan_id: dipilih.id,
        nama: form.nama.value.trim(),
        hp: form.hp.value.trim(),
      }),
    });
    if (!r.ok) {
      status.textContent = (await r.json()).pesan;
      return;
    }
    form.reset();
    form.hidden = true;
    await muat();
    status.textContent = 'Kamu terdaftar untuk ' + dipilih.judul + '.';
  } catch (e) {
    status.textContent = 'Pendaftaran belum terkirim. Periksa koneksimu.';
  } finally {
    tombol.disabled = false;
  }
});

muat();
