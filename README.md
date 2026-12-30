# Homestead ID PS5 🇮🇩

**Terjemahan Indonesia oleh amarig** · APK v4.1 · Android 10 ke atas · Versi uji

[**Unduh APK Homestead ID v4.1**](https://raw.githubusercontent.com/amarigan/Homestead-ID-PS5/main/Homestead-ID-v4.1.apk) · [Checksum APK](./SHA256SUMS.txt)

Aplikasi ini menerjemahkan menu **Homestead 0.5.3** untuk GTA VI di PS5. Prosesnya berjalan di HP tanpa internet dan tanpa Termux. Teks cerita dan subtitle GTA VI tidak berubah.

**Sudah pakai Homestead 0.5.3?** Langsung ke [langkah 2](#langkah-2). Kalau folder `Homestead` sudah lengkap, cukup ganti satu file `homestead.dll`.

## 1. Siapkan tiga file

- **Di HP** — [Homestead ID v4.1.apk](https://raw.githubusercontent.com/amarigan/Homestead-ID-PS5/main/Homestead-ID-v4.1.apk) untuk menerjemahkan DLL.
- **Mod asli** — [Homestead-0.5.3.zip](https://git.gtahub.st/seven/homestead/releases/download/v0.5.3/Homestead-0.5.3.zip). Pilih ZIP standar versi 0.5.3. Versi lain, paket Pengvin, dan installer PC tidak cocok dengan APK ini.
- **Di PS5** — [VIModLoader beta 0.35.elf](https://raw.githubusercontent.com/flashierpeak/VIModLoader/main/release/VImodloader-beta-0.35.elf) untuk memuat mod. Lewati unduhan ini kalau versi tersebut sudah tersedia di konsol.

Panduan ini mengasumsikan PS5 sudah bisa menjalankan VIModLoader. Cadangkan DLL asli dan data simpanan sebelum mencoba. Simpan cadangan di luar folder mod aktif.

<a id="langkah-2"></a>
## 2. Terjemahkan lewat HP Android

1. Buka **File Saya → Unduhan**. Ekstrak ZIP Homestead. Cari file `homestead.dll` dan folder `Homestead` di hasil ekstrak.
2. Pasang APK Homestead ID v4.1 di HP. Jika versi sebelumnya masih terpasang, pilih **Perbarui**. Buka aplikasi dan tekan **Pilih DLL** jika daftar file belum muncul.
3. Pilih `homestead.dll` asli versi 0.5.3, sekitar 40,45 MB. DLL hasil terjemahan v1–v4 untuk versi yang sama juga bisa dipakai. Jangan pilih ZIP atau ELF.
4. Tunggu progres 100% dan tulisan **Homestead ID siap**. Hasil baru disimpan di folder bernomor, misalnya `Download/Homestead-ID-1234567890/homestead.dll`. Gunakan lokasi yang tampil di layar.
5. Gunakan DLL **hasil terbaru** untuk langkah berikutnya. File asli di HP tetap utuh.

## 3. Pindahkan ke PS5

Tutup GTA VI sepenuhnya. Pilih **satu** cara sesuai tempat mod dipasang. Hindari memasang dua salinan Homestead sekaligus di USB dan penyimpanan internal.

### A. Pakai flashdisk

1. Sambungkan flashdisk yang sudah terbaca PS5 ke HP lewat OTG atau ke komputer.
2. Di bagian paling luar flashdisk, buat atau buka folder `GTAVI-MODS`.
3. Untuk pemasangan pertama, salin folder `Homestead` beserta seluruh isinya dari ZIP yang sudah diekstrak. Kalau sudah ada versi 0.5.3, biarkan folder itu.
4. Salin `homestead.dll` hasil APK ke `GTAVI-MODS`. Pilih **Ganti** jika diminta dan pastikan namanya tetap `homestead.dll`.
5. Tunggu penyalinan selesai, keluarkan flashdisk dengan aman, lalu colok ke PS5. Biarkan terpasang selama mod digunakan.

### B. Pakai FTP dari HP

1. Hubungkan HP dan PS5 ke jaringan rumah yang sama. PS5 boleh memakai kabel LAN.
2. Jalankan server FTP yang biasa dipakai di PS5. Catat alamat IP dan port yang tampil di layar konsol.
3. Di aplikasi FTP HP, buat koneksi **FTP** dengan IP dan port tadi. Ikuti pengaturan masuk server PS5.
4. Di sisi PS5, buka atau buat `/data/GTAVI-MODS/`.
5. Untuk pemasangan pertama, unggah seluruh folder `Homestead` dari hasil ekstrak. Ada ribuan file kecil, jadi tunggu antrean selesai.
6. Unggah `homestead.dll` hasil APK ke `/data/GTAVI-MODS/`. Ganti DLL lama jika ada. Pastikan tidak ada transfer gagal lalu putuskan FTP.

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

- **Aplikasi tertutup saat memilih DLL** — buka lagi dan tekan **Pilih DLL**. Pilih file yang sudah disalin ke penyimpanan internal HP. Siapkan sekitar 100 MB ruang kosong untuk salinan sementara dan hasil akhir. Jika muncul pesan gagal, catat tahap dan pesannya.
- **Sudah berhasil dengan v4** — tidak perlu mengulang. Hasil DLL v4.1 sama dengan v4. Pembaruan ini mengurangi penggunaan RAM saat memproses file dan menambahkan progres serta keterangan kesalahan.


- **APK menolak file** — ekstrak ulang ZIP standar 0.5.3 dan pilih DLL asli. Mengganti nama DLL dari versi lain tidak membuatnya cocok.
- **Homestead tidak muncul di daftar** — periksa susunan folder. Hindari folder ganda seperti `GTAVI-MODS/GTAVI-MODS/` dan periksa apakah file berubah nama menjadi `homestead (1).dll`.
- **Menu tidak terbuka** — coba saat berjalan kaki di luar misi. Sejak Homestead 0.4.0, pintasan di Settings GTA sudah dihapus. Gunakan kombinasi tombol di langkah 4.
- **Menu masih Inggris** — tutup game, periksa lokasi hasil terbaru di HP, lalu pastikan DLL itu yang dipasang di lokasi mod aktif. Periksa juga bahasa game dan status **On**.
- **Ingin kembali ke versi asli** — tutup game dan ganti DLL terjemahan dengan cadangan `homestead.dll` asli. Biarkan folder Homestead dan data simpanan tetap di tempatnya.

## Pengujian dan kredit

Kamus memuat 2.042 entri. Aplikasi menggunakan slot kamus Prancis untuk menampilkan terjemahan saat bahasa game Inggris. Pemrosesan file diuji secara lokal dengan batas heap Java 12 MB. Angka ini untuk uji pemrosesan saja. Aplikasi v4.1 belum diuji langsung di HP. Tampilan di PS5, posisi kredit, dan dukungan emoji bendera belum terverifikasi.

- [Homestead 0.5.3](https://git.gtahub.st/seven/homestead/releases/tag/v0.5.3) oleh **svnvs**
- [VIModLoader dan panduan tombol](https://github.com/flashierpeak/VIModLoader#buttons) oleh **flashierpeak**
- Terjemahan Indonesia dan APK oleh **amarig**

Proyek terjemahan ini independen. Repositori hanya menyediakan APK penerjemah, panduan, dan checksum. Unduh mod asli dari pembuatnya. Jangan membagikan DLL asli atau hasil modifikasi tanpa izin tertulis sesuai [lisensi Homestead](https://git.gtahub.st/seven/homestead/src/tag/v0.5.3/LICENSE.md).
