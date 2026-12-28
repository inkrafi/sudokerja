# sudo kerja

**Mulai dari nol, pulang bawa portofolio.** Game simulator 3D di browser untuk belajar kerja IT, dalam bahasa Indonesia.

![Senja di kamar kos, Oyen tidur di samping laptop bekas](assets/senja.webp)

Kamu mulai menganggur di kamar kos dengan laptop bekas. Pasang Ubuntu, kerjakan misi yang selalu mengajar dulu sebelum menguji, kumpulkan portofolio, lalu lamar kerja dan jalani masa percobaan di kantor.

## Tujuh jalur, dari termudah

1. GTM Engineer (revenue dan marketing engineer)
2. Product Engineer
3. AI Engineer (termasuk prompt engineer)
4. Forward Deployed Engineer
5. Keamanan Siber
6. Platform Engineer
7. AI Architect

Totalnya 88 misi, termasuk delapan kelas tambahan dan satu proyek besar lima tahap dari basis data sampai rilis. Siang hari pemain bisa kerja harian dalam 3D (kuli bangunan, driver ojol, jaga warung, kurir gudang, cuci piring katering, dan bantu servis HP) untuk membiayai hidup dan kelas berbayar uang permainan. Di tempat kerja itu juga pemain bertemu orang-orang yang nanti menjadi kliennya, sampai akhirnya berpamitan karena diterima kerja. Perusahaan, data, dan sasaran latihan di dalam game semuanya tiruan. Uji keamanan hanya boleh dilakukan pada sistem yang memberimu izin.

## Kamar 07

Pilih **Main tanpa 3D** untuk langsung memakai laptop. Di kamar 3D, gunakan WASD untuk berjalan, seret layar untuk melihat sekitar, lalu tekan E atau tombol interaksi. Lampu belajar dan kipas punya sakelar sendiri.

Ikon pengeras suara di menu, kamar, dan laptop membuka pengaturan musik, suasana, serta efek. Suara baru aktif setelah interaksi. Kipas mengikuti sakelar di kos, hujan mengikuti cuaca permainan, dan suasana mereda saat kamu duduk.

## Menjalankan di komputer sendiri

Semua berkas statis, tanpa proses build. Dari folder ini:

```bash
python3 -m http.server 8000
```

Lalu buka http://localhost:8000.

## Belajar di luar cerita

Semua 88 misi punya tujuan, bekal, hasil kerja yang harus diserahkan, rujukan dokumentasi dan dua kasus berbeda. Kasus kedua terbuka tiga hari nyata setelah kasus pertama. Jawaban kasus tidak menggantikan bukti keterampilan; coba kode sendiri, uji, tulis keputusan dan minta tinjauan rekan. Rujukan ditinjau 28 Desember 2026 dan perlu ditinjau ulang saat versi alat berubah.

Struk kerja harian menyimpan upah bersih, biaya, bonus, durasi (termasuk taksiran) dan tenaga. Kelas Python menggunakan contoh Galih dan data pemain untuk menghitung tarif bersih. Buku kerja mencatat transfer keterampilan untuk remote dan kantor. Portofolio bisa diekspor sebagai ZIP pribadi utuh per misi; etalase publik hanya memuat ringkasan pilihan dan CV pribadi dipisahkan dari pengalaman karakter.

Proyek capstone dapat diulang di luar simulator menggunakan [contoh aplikasi lokal](proyek/README.md). Simulasi SQLite, HTTP, MCP, AI dan alat lain di game tidak membuktikan kesiapan produksi. Proyek latihan lokal menggunakan PostgreSQL melalui PGlite, API HTTP dan data fiktif.

Permainan dan semua 88 misi tetap gratis. Tidak ada iklan sungguhan, paywall, maupun transaksi uang asli. Tidak ada jaminan rekrutmen. Arah produk, rencana playtest, distribusi dan opsi pendanaan ada di [ROADMAP.md](ROADMAP.md).

## Pengujian

Jalankan `node --test tests/senja.cjs` dengan Node.js 22 atau lebih baru. Pengujian memakai geometri Three.js asli dengan tiruan DOM, keluaran audio dan renderer. Untuk pengujian browser, dari folder `proyek/` jalankan `npm ci`, `npx playwright install chromium`, dan `npm run e2e` (memerlukan Python 3 untuk server statis). Tes memeriksa alur pemain, WebGL, ekspor dan solusi mesin misi. Periksa juga tampilan di perangkat asli dan dengarkan pergantian suara dengan headphone. Panduan sesi pemula dan mentor tersedia di [PLAYTEST.md](PLAYTEST.md).

## Menerbitkan

1. **Netlify Drop**: buka app.netlify.com/drop, lalu seret folder ini.
2. **GitHub Pages**: buka Settings > Pages di repo ini, pilih branch `main` dan folder `/ (root)`.
3. **Cloudflare Pages**: pilih "Upload assets", lalu unggah folder ini.

`index.html` harus berada di folder paling atas.

## Alamat di kartu bagikan

Setelah situsmu aktif, alamatnya muncul otomatis di kartu dan teks yang dibagikan pemain.
Kalau mau memakai alamat lain, isi `TAUTAN` di baris kedua `porto.js`.

## Data pemain

Kemajuan, nama, dan karya hanya tersimpan di browser masing-masing pemain.
Satu-satunya permintaan ke luar situsmu adalah huruf dari Google Fonts. Kalau gagal dimuat, permainan memakai huruf bawaan perangkat.

## Pustaka pihak ketiga

- three.js r158, lisensi MIT (`three.min.js`)
- sql.js, lisensi MIT, berisi SQLite yang domain publik (`sql-asm.js`)
- Schibsted Grotesk dan JetBrains Mono, SIL Open Font License
