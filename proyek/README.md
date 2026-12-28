# Papan kerja lokal · Kos 07

Proyek latihan nyata untuk lima tahap capstone di Sudo Kerja. Server HTTP lokal menjalankan JavaScript Node.js dan PostgreSQL (PGlite, PostgreSQL dalam WebAssembly). Tidak perlu API berbayar, akun AI, Docker, atau server cloud. Instalasi awal dependensi membutuhkan internet.

## Jalankan di laptop

Pasang Node.js 22 atau yang lebih baru. Dari folder ini:

```sh
npm ci
npm start
```

Buka http://127.0.0.1:4174. Pilih lowongan, isi nama dan nomor **fiktif** (misalnya 0001234), daftar, muat ulang halaman, lalu batalkan dengan ID dan nomor yang sama. Database tersimpan di folder `data-lokal/`. Gunakan data contoh saja.

```sh
npm test
npx playwright install chromium
npm run e2e
```

Tes memakai database sementara. Tes browser juga membuka game statis dengan Python 3; jalankan `npm run e2e -- --project "papan lokal"` jika hanya ingin menguji proyek ini. Untuk memakai Chromium yang sudah terpasang, atur variabel lingkungan `CHROMIUM_BIN` ke lokasi executable. Linux mungkin memerlukan paket dependensi Chromium.

## Dari misi ke proyek yang dapat didemokan

| Tahap | Ulangi di sini |
| --- | --- |
| 1 — skema | Ekspor ZIP karya, baca skema SQL dan bandingkan dengan `contoh/skema.sql`. Uji UNIQUE dan CHECK, kuota, serta pembatalan. Coba skema sendiri pada database latihan baru. |
| 2 — antarmuka | Bandingkan HTML, CSS, JavaScript hasil sendiri dengan `contoh/`. Pendaftaran memakai API asli pada mesin lokal. |
| 3 — API | Baca `server.js`: validasi input, kueri berparameter, transaksi, kunci per lowongan. Uji dua pelamar memperebutkan satu kuota. |
| 4 — pengujian | Jalankan tes dan tambahkan kondisi jaringan gagal, input tidak valid, serta layar sempit. Catat apa yang belum diuji. |
| 5 — asisten | Tombol asisten membaca sisa kuota dari data nyata lokal melalui API. Ini aturan deterministik, bukan LLM atau server MCP. Untuk berlatih MCP, rancang alat baca saja sesuai dokumentasi https://modelcontextprotocol.io/docs/sdk dan periksa hasil dengan klien lokal. |

Untuk mencoba hasil sendiri, salin folder `contoh/` ke folder lain. Pertahankan struktur `index.html`, `gaya.css`, `papan.js` dan `skema.sql`; sesuaikan nama berkas dari ZIP jika diperlukan. Dari folder `proyek/` atur variabel lingkungan `HALAMAN` ke folder baru dan `SKEMA` ke skema baru. Jalankan dengan `UJI=1` (basis data sementara). Contoh Linux/macOS: `HALAMAN=karyaku SKEMA=karyaku/skema.sql UJI=1 npm start`. Bandingkan dengan contoh jika API atau kontrak data berbeda.

## Bahan portofolio

Tulis satu README: masalah yang diselesaikan, cara menjalankan, keputusan skema, dua bukti pengujian, satu keterbatasan, dan bagian yang dibantu AI/rekan. Untuk kerja remote, tambahkan instruksi reproduksi dan status singkat dalam bahasa Inggris. Untuk kerja kantor, rekam demo singkat dan minta rekan mencoba kasus gagal.

**Batas:** contoh ini tidak memiliki autentikasi, otorisasi, pengelolaan identitas atau perlindungan produksi. Jangan membuka akses jaringan publik atau memasukkan data pribadi. Ini proyek latihan, bukan pengalaman kerja atau bukti siap produksi. Sebelum memakai kode di proyek lain, tinjau keamanan, migrasi dan kebijakan data.
