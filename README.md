# Homestead Indonesia 🇮🇩 · PS5

[**Buka penerjemah Homestead di browser**](https://amarigan.github.io/Homestead-ID-PS5/)

Pilih `homestead.dll` asli versi 0.5.3. Browser menerjemahkan menu Homestead dan mengunduh hasilnya otomatis tanpa APK. DLL tetap di perangkatmu. Bahasa cerita dan subtitle GTA VI tidak berubah.

## 1. Siapkan bahan

- [ZIP resmi Homestead 0.5.3](https://git.gtahub.st/seven/homestead/releases/download/v0.5.3/Homestead-0.5.3.zip) — gunakan paket standar. Jika sudah punya DLL asli dan folder Homestead 0.5.3, gunakan salinan tersebut.
- [VIModLoader beta 0.35 untuk PS5](https://raw.githubusercontent.com/flashierpeak/VIModLoader/main/release/VImodloader-beta-0.35.elf) — lewati jika sudah tersedia di konsol.

Cadangkan DLL asli dan data simpanan di luar folder mod aktif.

## 2. Terjemahkan di HP atau komputer

1. Ekstrak ZIP. Simpan folder `Homestead` beserta seluruh isinya.
2. [Buka penerjemah](https://amarigan.github.io/Homestead-ID-PS5/) di Chrome atau Safari. Ketuk **Pilih file DLL** lalu pilih `homestead.dll` asli dari hasil ekstrak.
3. Setelah muncul **Terjemahan siap**, cek folder Unduhan. Jika unduhan tidak mulai, ketuk **Unduh ulang homestead.dll**.
4. Gunakan hasil terbaru. Bila bernama `homestead (1).dll`, ubah namanya menjadi `homestead.dll` di folder terpisah agar cadangan asli tetap ada.

Jika sudah menggunakan hasil terjemahan v4 atau v4.1, tidak perlu mengulang. Hasilnya sama.

## 3. Pindahkan ke PS5

Tutup GTA VI sepenuhnya. Pilih **satu** cara sesuai tempat mod dipasang. Hindari memasang dua salinan Homestead sekaligus di USB dan penyimpanan internal.

### A. Pakai flashdisk

1. Sambungkan flashdisk yang sudah terbaca PS5 ke HP lewat OTG atau ke komputer.
2. Di bagian paling luar flashdisk, buat atau buka folder `GTAVI-MODS`.
3. Untuk pemasangan pertama, salin folder `Homestead` beserta seluruh isinya dari ZIP yang sudah diekstrak. Kalau sudah ada versi 0.5.3, biarkan folder itu.
4. Salin `homestead.dll` hasil terjemahan ke `GTAVI-MODS`. Pilih **Ganti** jika diminta dan pastikan namanya tetap `homestead.dll`.
5. Tunggu penyalinan selesai, keluarkan flashdisk dengan aman, lalu colok ke PS5. Biarkan terpasang selama mod digunakan.

### B. Pakai FTP dari HP

1. Hubungkan HP dan PS5 ke jaringan rumah yang sama. PS5 boleh memakai kabel LAN.
2. Jalankan server FTP yang biasa dipakai di PS5. Catat alamat IP dan port yang tampil di layar konsol.
3. Di aplikasi FTP HP, buat koneksi **FTP** dengan IP dan port tadi. Ikuti pengaturan masuk server PS5.
4. Di sisi PS5, buka atau buat `/data/GTAVI-MODS/`.
5. Untuk pemasangan pertama, unggah seluruh folder `Homestead` dari hasil ekstrak. Ada ribuan file kecil, jadi tunggu antrean selesai.
6. Unggah `homestead.dll` hasil terjemahan ke `/data/GTAVI-MODS/`. Ganti DLL lama jika ada. Pastikan tidak ada transfer gagal lalu putuskan FTP.

**Cek susunan akhir** untuk kedua cara. DLL dan folder Homestead harus sejajar.

```text
GTAVI-MODS/
├── homestead.dll
└── Homestead/
    └── seluruh isi folder asli
```

## 4. Buka Homestead di dalam game

1. Saat GTA VI masih tertutup, jalankan VIModLoader lewat pemuat ELF di PS5. Jika sudah aktif, buka halaman VIModLoader dari tab **Media**. Pintasan Media hanya berfungsi selama loader aktif.
2. Pastikan **Homestead** muncul dengan status **On**. Jika **Off**, pilih **Turn on**.
3. Buka GTA VI dengan bahasa game **English**, lalu masuk Story Mode. Tidak perlu mengganti bahasa PS5 ke Prancis.
4. Saat bebas menjelajah, turun dari kendaraan. **Tekan touchpad sampai berbunyi klik, tahan, lalu tekan Options.** Menyentuh permukaannya saja tidak cukup.
5. Cari **Properti**, **Kendaraan**, atau **Pengaturan**. Kredit 🇮🇩 by amarig ada pada teks judul Pengaturan.

## Jika mengalami kendala

- **File tidak cocok** — pilih DLL asli 0.5.3 dari ZIP standar. File ZIP, paket Pengvin, dan DLL versi lain tidak didukung.
- **Kamus gagal dimuat** — periksa koneksi dan muat ulang halaman di browser.
- **Homestead tidak muncul di daftar** — periksa susunan folder. Hindari folder ganda seperti `GTAVI-MODS/GTAVI-MODS/` dan periksa apakah file berubah nama menjadi `homestead (1).dll`.
- **Menu tidak terbuka** — coba saat berjalan kaki di luar misi. Sejak Homestead 0.4.0, pintasan di Settings GTA sudah dihapus. Gunakan kombinasi tombol di langkah 4.
- **Menu masih Inggris** — tutup game, periksa lokasi hasil terbaru di HP, lalu pastikan DLL itu yang dipasang di lokasi mod aktif. Periksa juga bahasa game dan status **On**.
- **Ingin kembali ke versi asli** — tutup game dan ganti DLL terjemahan dengan cadangan `homestead.dll` asli. Biarkan folder Homestead dan data simpanan tetap di tempatnya.

## Pengujian dan kredit

Hasil unduhan dari pengujian Chromium cocok dengan DLL keluaran v4.1. Kamus memuat 2.042 entri. Tampilan di PS5 dan dukungan emoji bendera belum diuji langsung.

- [Homestead 0.5.3](https://git.gtahub.st/seven/homestead/releases/tag/v0.5.3) oleh **svnvs**
- [VIModLoader dan panduan tombol](https://github.com/flashierpeak/VIModLoader#buttons) oleh **flashierpeak**
- Terjemahan Indonesia oleh **amarig**

Proyek independen ini tidak menyertakan DLL. Gunakan hasil terjemahan untuk pemakaian pribadi sesuai [lisensi Homestead](https://git.gtahub.st/seven/homestead/src/tag/v0.5.3/LICENSE.md).
