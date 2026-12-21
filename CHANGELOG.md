# Changelog

Semua perubahan penting pada Al-Qur'an Premium versi ini dicatat di file ini.
Format mengikuti [Keep a Changelog](https://keepachangelog.com/id/1.1.0/).

## [Versi 01] — 22 Desember 2026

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
