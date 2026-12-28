# Playtest Sudo Kerja · Kos 07

Checklist ini membantu pengujian calon pemain dan mentor. Tidak perlu akun, data pribadi, pembayaran, atau menyelesaikan seluruh permainan dalam satu sesi. Jangan gunakan kredensial, CV, atau data pelanggan sungguhan saat latihan.

## Sesi pemula (30–45 menit)

Rekrut peserta secara sukarela yang baru mengenal IT. Jangan menjelaskan cara bermain sebelum peserta mencoba.

1. Buka menu, pilih nama samaran, masuk ke kos, cari laptop. Catat apakah tujuan dan kontrol dapat dipahami tanpa bantuan.
2. Pilih bahasa, keyboard, dan Wi-Fi di pemasang. Berikan situasi laptop keluarga dengan foto yang belum dicadangkan. Tanyakan pilihan aman dan alasannya.
3. Selesaikan misi pertama. Minta peserta menjelaskan dengan kata sendiri apa bedanya memperbarui daftar paket dan memasang pembaruan.
4. Buka buku kerja. Jawab kasus pertama, tulis satu bukti, lalu jelaskan apakah hasil ini layak dibagikan sebagai pengalaman nyata atau latihan simulasi.
5. Pilih kerja harian, periksa struk, bandingkan upah bersih dan durasi. Minta peserta menjelaskan satu keputusan.
6. Minta peserta menyimpan kemajuan, lalu buka ulang game. Tiga hari kemudian ulangi kasus kedua dengan situasi berbeda.

Catat perangkat, mode (3D/ringan), tugas yang berhasil, jumlah bantuan yang dibutuhkan, waktu buntu, bug, kenyamanan kamera, keterbacaan, dan satu kutipan dengan izin. Jangan mengumpulkan nama asli, kode simpanan, rincian CV, atau berkas pribadi.

## Uji transfer (mentor)

Pilih satu misi rumah dan satu misi terkait jalur. Ubah data atau syaratnya, lalu minta peserta:

- Menjelaskan masalah, asumsi, pilihan, dan alasan.
- Membuat solusi pada alat lokal sebagaimana rujukan, memakai data contoh.
- Menguji contoh biasa, kondisi batas, dan kegagalan.
- Menjelaskan bagian yang dibantu AI atau rekan, lalu memverifikasinya.
- Menulis status kerja singkat (remote) dan mendemokan hasil pada rekan (kantor).

Rubrik: 0 = belum dapat menjelaskan/melakukan; 1 = berhasil dengan panduan; 2 = berhasil pada variasi baru secara mandiri. Nilai per kemampuan, bukan satu nilai "siap kerja". Berikan umpan balik spesifik. Buka ulang kurikulum bila peserta gagal karena penjelasan atau alat simulasi.

## Uji teknis yang bisa diulang

- Node.js 22+: `node --test tests/senja.cjs`.
- Dari `proyek/`: `npm ci`, `npm test`, `npx playwright install chromium`, `npm run e2e` (Python 3 untuk server statis).
- Untuk Chromium yang terpasang sendiri gunakan `CHROMIUM_BIN`. Jika runner tidak memiliki GPU, set `SOFT_GL=1` agar tes WebGL memakai SwiftShader. Jangan gunakan hasil performa software rendering sebagai FPS perangkat pemain.

Uji otomatis memeriksa kontrak dan jalur terpilih, bukan validasi pembelajaran. Uji manusia pada perangkat asli (HP, laptop biasa, desktop) tetap dibutuhkan untuk mengukur kenyamanan, suara, aksesibilitas, retensi dan hasil belajar.

## Format laporan bug

Versi commit · perangkat/browser · ukuran layar · mode 3D/ringan · langkah reproduksi · hasil aktual · hasil yang diharapkan. Sertakan tangkapan layar bila diperlukan dan samarkan informasi pribadi.
