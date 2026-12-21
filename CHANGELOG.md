# Changelog

Semua perubahan penting pada Al-Qur'an Premium versi ini dicatat di file ini.
Format mengikuti [Keep a Changelog](https://keepachangelog.com/id/1.1.0/).

## [Versi 06] — 22 Desember 2026, 05:21 WIB

### Diubah

- **Pengingat puasa mengikuti kartu Puasa** — menekan
  "Sembunyikan hari ini" mematikan pengingat sahur, imsak, dan
  bunyi buka puasa perangkat itu pada hari tersebut; menekan
  "Tampilkan kartu Puasa" mengaktifkannya, misalnya untuk qadha.
  Tanpa pilihan manual, pengingat puasa hanya dikirim pada
  Ramadan, Senin-Kamis, dan Ayyamul Bidh; Maghrib di hari biasa
  kembali berbunyi sebagai waktu sholat. Lima waktu sholat tetap
  dikirim setiap hari.

## [Versi 05] — 22 Desember 2026, 05:12 WIB

### Ditambahkan

- **Riwayat versi** di lembar Pengaturan (tombol Aa), ringkasan
  perubahan tiap versi dalam bahasa pengguna beserta tanggal dan
  jam rilisnya.

### Diubah

- Judul Beranda dan judul notifikasi waktu sholat menjadi
  "Muslim App by Masbagusstwn".
- Latin doa buka puasa dan niat puasa Ramadan menjadi italic
  berwarna emas, seperti latin ayat.
- Lima kotak waktu sholat di Beranda memenuhi lebar layar, sejajar
  tepi kartu di bawahnya.
- Hitung mundur di Beranda tampil besar rata kanan dengan label
  dinamis "Menuju {sholat}", mirroring jam sholat berikutnya di
  sisi kiri.

## [Versi 04] — 22 Desember 2026, 04:51 WIB

### Ditambahkan

- **Penanda tujuan puasa berikutnya** — baris Imsak, Batas sahur,
  atau Buka puasa yang sedang dituju diberi segitiga emas dan
  sorotan halus. Setelah Maghrib, bila besok hari puasa, kartu
  langsung menuju imsak besok dengan keterangan "(besok)" dan
  hitung mundur; kartu juga tampil pada malam sebelum hari puasa.

### Diubah

- Status kartu Puasa menjadi italic berwarna emas, tidak lagi tebal.
- Kotak Lokasi, tombol GPS, dan tombol Koordinat sama tinggi agar
  rata di ponsel maupun desktop.
- Tombol Koordinat berubah warna saat isian Lintang/Bujur tampil,
  dan kembali biasa saat isian disembunyikan.

## [Versi 03] — 22 Desember 2026, 04:31 WIB

### Ditambahkan

- **Nama daerah pada lokasi GPS** — menekan tombol GPS kini
  menampilkan kelurahan, kecamatan, dan kota dari OpenStreetMap,
  menggantikan label koordinat; bila offline, label koordinat tetap
  dipakai.
- **Keterangan alasan kartu Puasa tampil** — misalnya Puasa Ramadan
  (Wajib), Puasa Sunnah - Ayyamul Bidh, atau Puasa Sunnah - Senin
  Kamis, dideteksi berurutan tanpa tumpang tindih.

### Diubah

- **Ukuran font Arab doa buka puasa, niat puasa, dan Dzikir & doa**
  mengikuti pengaturan ukuran font Arab (tombol Aa), tidak lagi
  terkunci tetap.

### Diperbaiki

- Isi kartu Puasa Hari Ini tidak lagi menempel tepi bingkai.
- Tombol Sembunyikan/Tampilkan kartu Puasa langsung mengubah
  tampilan saat diklik.

## [Versi 02] — 22 Desember 2026, 04:16 WIB

### Ditambahkan

- **Kartu Puasa tampil otomatis sesuai periode puasa** — sepanjang
  Ramadan, setiap Senin dan Kamis, dan pada Ayyamul Bidh (13–15
  Hijriah). Di luar hari-hari itu kartu sembunyi, dengan tombol manual
  untuk menampilkan atau menyembunyikannya pada hari itu saja, misalnya
  untuk puasa qadha.
- **Nama perangkat notifikasi otomatis** — kotak nama perangkat terisi
  nama yang dikenali dari perangkat dan browser (mis. iPhone Safari,
  Mac Chrome) dan dipakai bila dikosongkan.

### Diubah

- **Cache data Qur'an dipisah dari cache aplikasi** dengan nama tetap,
  sehingga pembaruan versi aplikasi tidak lagi menghapus unduhan
  offline 30 juz; data lama dipindahkan otomatis saat update.
- **Baris waktu Terbit disembunyikan** dari daftar jadwal sholat,
  tabel jadwal sebulan, dan ringkasan beranda.

### Diperbaiki

- Tampilan kartu Puasa Hari Ini lebih ringkas dan rapi; teks Arab doa
  dan niat tidak lagi meluber ke tepi kartu.
- Urutan pendaftaran notifikasi: kunci akses diminta sebelum nama
  perangkat, dan kunci tersimpan yang ditolak diminta ulang pada
  kesempatan yang sama tanpa mematikan-menyalakan sakelar.

## [Versi 01] — 22 Desember 2026, 03:31 WIB

Rilis awal versi ini, diadaptasi dari
[xiaoyan0091/al-quran-premium](https://github.com/xiaoyan0091/al-quran-premium)
dengan izin pemiliknya (lihat [LISENSI.md](LISENSI.md)), dan diterbitkan
sebagai Progressive Web App melalui GitHub Pages.

### Ditambahkan

- **Kompas kiblat yang lebih jelas** — dial besar dengan skala tiap 15°,
  label arah mata angin, jarum penunjuk yang tebal, ikon Ka'bah besar,
  nama arah dan jarak ke Ka'bah, panduan putar perangkat ke kiri/kanan,
  serta status hijau saat sudah menghadap kiblat.
- **Kartu Waktu Malam & Pengingat** — pilihan tanggal dan tombol "Hari ini",
  keterangan malam dan lokasi, waktu tengah malam beserta dasar
  perhitungannya (titik tengah Maghrib → Subuh), dan Waktu Tahajud
  (awal sepertiga malam terakhir).
- **Bilah pemberitahuan versi baru** — saat versi baru selesai diunduh,
  muncul bilah "Versi baru tersedia" dengan tombol **Muat ulang**,
  tanpa perlu menutup paksa aplikasi. Warna bilah tetap terbaca pada
  tema terang maupun gelap.
- **Notifikasi waktu sholat (Web Push)** — pengingat tetap datang saat
  aplikasi tertutup, dikirim oleh Cloudflare Worker terjadwal setiap menit
  mengikuti lokasi terpilih tiap perangkat.
  - Kunci akses saat pertama kali menyalakan notifikasi, agar hanya
    perangkat yang diizinkan yang dapat mendaftar.
  - Nama perangkat (mis. iPhone, Laptop) tercatat saat pendaftaran,
    dengan jalur pemeriksaan daftar perangkat dan tes per perangkat.
  - Lokasi notifikasi otomatis mengikuti GPS, kota, atau koordinat
    terpilih setiap aplikasi dibuka atau lokasi diganti.
- **Paket Ramadan inti** di tab Sholat:
  - Kartu **Puasa Hari Ini**: Imsak, batas sahur (Subuh), buka puasa
    (Maghrib), beserta status dan hitung mundur yang mengikuti jam
    sekarang. Berguna juga untuk puasa sunnah.
  - **Doa buka puasa** dan **niat puasa Ramadan** lengkap dengan teks
    Arab, latin, dan artinya.
  - Kolom **Imsak** pada tabel jadwal sebulan (imsakiyah).
  - Pengingat sahur (30 menit sebelum imsak), pengingat imsak, dan
    notifikasi buka puasa pada Worker pengirim.

### Diubah

- **Hitung mundur selepas Isya** — beranda langsung menghitung mundur
  Subuh besok ("Besok · Subuh"), dan tab Sholat menyorot baris Subuh
  dengan keterangan "(besok)"; lewat tengah malam label berubah menjadi
  hitung mundur Subuh hari yang sama tanpa putus.
- **Penomoran versi dimulai dari Versi 01** untuk rilis ini, merangkum
  seluruh pengembangan awal di atas sebagai satu kesatuan.

### Diperbaiki

- Pilihan tanggal pada kartu Waktu Malam kini langsung mengubah waktu
  yang ditampilkan.
- Bilah versi baru tidak lagi tampil sebagai bar putih tanpa tulisan
  pada tema terang.
