---
title: "Pengaturan akun"
description: "Password, verifikasi dua langkah, sesi, bahasa, mata uang, aplikasi terpasang, dan akses agen AI."
sidebar:
  order: 13
---

Buka **Pengaturan** dari ikon roda gigi di sisi kiri atau menu akun. Pakai **menu bagian** untuk langsung ke pengaturan yang kamu cari: **Keamanan**, **Tampilan**, **Perangkat dan notifikasi**, serta **Data dan akses**.

![Halaman Pengaturan dengan menu bagian](../../../assets/screens/id/settings.webp)

## Ganti password

Isi password saat ini, lalu password baru dua kali (minimal 12 karakter dengan huruf besar, huruf kecil, dan angka). Perangkat lain otomatis keluar, perangkat ini tetap masuk. Token agen AI yang kamu buat juga dicabut, jadi buat token baru sesudahnya.

**Akun yang dibuat lewat Google** tidak punya kata sandi. Klik **Konfirmasi lewat Google**, pilih akun Google yang sama, lalu buat kata sandi pertamamu. Konfirmasinya berlaku 5 menit, dan dipakai juga untuk passkey dan verifikasi dua langkah.

## Verifikasi dua langkah (Personal ke atas)

![Bagian Verifikasi dua langkah dan Passkey di Pengaturan](../../../assets/screens/id/settings-security.webp)

Klik **Aktifkan TFA**, pindai kode QR dengan aplikasi authenticator (nama akunnya "Vaulty"), masukkan kode 6 digit, lalu **simpan kode pemulihan** di tempat aman. Setelah itu setiap masuk butuh kode dari aplikasi.

## Perangkat dan sesi

![Bagian Perangkat dan Sesi dengan aktivitas login](../../../assets/screens/id/settings-sessions.webp)

Daftar perangkat yang sedang masuk. Klik ikon keluar di samping perangkat yang tidak kamu kenali untuk mengeluarkannya.

## Pasang sebagai aplikasi

Bagian **Pasang di layar utama** membantu menambahkan Vaulty ke layar utama ponsel atau komputer. Di iPhone, ikuti petunjuk manual yang tampil.

## Akses agen AI (MCP)

![Kartu Akses agen AI (MCP) di Pengaturan](../../../assets/screens/id/settings-mcp.webp)

Buat token untuk menyambungkan asisten AI. Panduan lengkapnya ada di [Menyambungkan agen AI](/agen-ai/menyambungkan-mcp/).

## Notifikasi Email (Personal ke atas)

![Bagian Notifikasi Email di Pengaturan](../../../assets/screens/id/settings-notifications.webp)

Isi alamat tujuan, lalu nyalakan **Kirim email** untuk pengingat tagihan jatuh tempo, anggaran hampir habis, dan cicilan utang (berapa hari sebelumnya dan ambang anggaran bisa diatur di sini juga).

Nyalakan **Email tiap transaksi tercatat** kalau mau dapat email setiap kali mencatat pemasukan atau pengeluaran. Mati secara bawaan. Isi **Nominal minimum** kalau cuma mau dikabari untuk transaksi di atas jumlah tertentu, kosongkan untuk semua nominal.

### Memakai alamat selain email akunmu

Kalau alamat tujuannya berbeda dari email akunmu, pemilik alamat itu harus setuju dulu. Vaulty mengirim tautan konfirmasi ke sana, dan notifikasi baru dikirim setelah tautannya dibuka. Tautan berlaku **3 hari**. Selama belum dikonfirmasi ada keterangan di bawah kolom email, dengan tombol **Kirim ulang tautan** (paling banyak 5 kali sehari).

Alamat berbeda yang sudah kamu simpan sebelumnya juga perlu dikonfirmasi satu kali. Email akunmu sendiri yang sudah terverifikasi tidak perlu.

Satu orang menerima paling banyak **50 email notifikasi per hari**. Notifikasi di dalam aplikasi tetap muncul semuanya.

Tombol **Kirim Email Test** mengirim satu email percobaan ke alamat itu, dan **Periksa Sekarang** memuat ulang daftar peringatan yang sudah dikirim.

## Bahasa, tampilan, dan mata uang

- **Bahasa:** Bahasa Indonesia atau English. Semua layar, email, laporan, dan invoice mengikuti pilihan ini.
- **Tampilan:** mode terang atau gelap.
- **Mata uang tampilan** (Personal ke atas): angka dikonversi untuk ditampilkan saja, tidak mengubah data tersimpan.
- **Mata uang pencatatan:** mata uang asli tempat seluruh transaksi disimpan, dipilih pertama kali saat onboarding. Hanya pemilik organisasi yang bisa menggantinya di sini. Kalau diganti, seluruh data lama (pemasukan, pengeluaran, anggaran, tagihan, tabungan, utang) otomatis dikonversi memakai kurs hari itu, supaya nilai riilnya tetap sama walau angkanya berubah. Kalau kurs sedang tidak bisa diambil, penggantian ditolak sampai bisa dicoba lagi. Mengganti ke mata uang selain rupiah memerlukan paket Personal ke atas, sedangkan kembali ke rupiah selalu bisa.

## Passkey (semua paket)

![Dialog Tambah passkey](../../../assets/screens/id/settings-passkey.webp)

Di bagian **Verifikasi dua langkah** ada **Passkey**: masuk dengan sidik jari, Face ID, atau PIN perangkat tanpa mengetik kata sandi.

1. Klik **Tambah passkey**, beri nama perangkatnya, dan masukkan **kata sandi saat ini**. Kalau akunmu dibuat lewat Google, klik **Konfirmasi lewat Google** sebagai gantinya.
2. Ikuti perintah dari perangkatmu (sidik jari, Face ID, atau PIN).
3. Lain kali, klik **Masuk dengan passkey** di halaman masuk.

Masuk dengan passkey mewajibkan sidik jari, Face ID, atau PIN, jadi sudah mencakup dua faktor dan tidak meminta kode 2FA lagi. Kata sandi, Google, dan 2FA tetap bisa dipakai. Vaulty hanya menyimpan kunci publik; sidik jarimu tidak pernah keluar dari perangkat. Satu akun boleh punya sampai 10 passkey, dan menghapus atau menambahnya selalu meminta kata sandi atau konfirmasi lewat Google.

## Riwayat login

Di **Perangkat dan sesi** ada **Riwayat login** selama 90 hari terakhir, termasuk percobaan dengan kata sandi salah. Alamat IP disamarkan. Kalau akunmu dimasuki dari kombinasi peramban dan sistem operasi yang baru, Vaulty mengirim **email peringatan**, supaya kamu bisa segera mengeluarkan semua sesi lain kalau itu bukan kamu.

## Notifikasi di perangkat ini

![Bagian pasang di layar utama dengan sakelar notifikasi perangkat](../../../assets/screens/id/settings-device.webp)

Di bagian **Pasang di layar utama** ada sakelar **Notifikasi di perangkat ini**. Kalau dinyalakan, notifikasi yang sama dengan lonceng di aplikasi (tagihan jatuh tempo, anggaran hampir habis, insight, target) juga muncul di perangkatmu walau Vaulty tidak dibuka. Isinya hanya judul dan pesan singkat. Sakelarnya per perangkat. Di iPhone dan iPad, pasang Vaulty ke layar utama dulu, lalu buka dari ikon itu. Kalau sakelarnya tidak bisa dinyalakan, berarti notifikasi push belum diaktifkan di server atau izin notifikasi di perangkatmu ditolak.

## Ringkasan email (Personal ke atas)

Di **Notifikasi Email**, pilih **Ringkasan email**: **Mati** (bawaan), **Mingguan** (tiap Senin), atau **Bulanan** (tiap tanggal 1), sekitar pukul 07.00 WIB. Isinya total pemasukan dan pengeluaran beserta perubahannya dari periode sebelumnya, kategori terboros, tagihan 7 hari ke depan, dan progres target. Setiap email punya tautan berhenti berlangganan sekali klik.

## Backup data

![Bagian Backup data dengan tombol unduh](../../../assets/screens/id/settings-backup.webp)

Pemilik dan admin bisa membuka **Backup data**, lalu klik **Unduh backup (JSON)**. Berkasnya memuat transaksi, rekening, anggaran, tagihan, tabungan, utang, dan catatan lain yang bisa kamu buka di paketmu. Berkas unggahan tidak ikut, unduh sebagai ZIP dari halaman Dokumen. Backup ini tidak dienkripsi, jadi simpan di tempat yang aman.

### Memulihkan dari berkas backup

Pemulihan **mengganti semua catatan di organisasi** dengan isi berkas backup, termasuk catatan yang dibuat anggota lain. Isinya tidak digabung dengan catatan yang ada sekarang. Hanya pemilik dan admin yang bisa melakukannya.

1. Di **Backup data**, klik **Pulihkan dari backup** dan pilih berkas JSON dari Vaulty (paling besar **5 MB**).
2. Periksa ringkasannya: tanggal backup, rentang transaksi, jumlah catatan, dan bagian **Yang akan hilang**.
3. Ketik **PULIHKAN**, lalu klik **Ganti semua dan pulihkan**.
4. Vaulty mengunduh backup catatanmu yang sekarang lebih dulu, baru mengganti isinya. Jangan tutup halaman sampai selesai. Pastikan berkas unduhan itu tersimpan. Kalau ternyata salah pilih, pulihkan dari berkas tersebut.
5. Klik **Buka Dashboard**.

Yang terjadi pada berkas unggahan:

- **Foto struk dihapus permanen** dan tidak ada di backup JSON. Kalau masih perlu, klik **Unduh semua berkas (ZIP)** di dialog yang sama sebelum memulihkan.
- **Dokumen keluarga dan arsip mutasi rekening tetap ada.** Tautan dokumen ke aset atau tagihan dilepas, jadi hubungkan lagi kalau perlu. Arsip mutasi hanya muncul lagi kalau rekeningnya ada di berkas backup.

Batas paket tetap berlaku. Di paket Gratis, berkas yang berisi tabungan, target, tagihan, utang, atau aset kripto ditolak. Begitu juga berkas dengan lebih dari 50 transaksi atau 3 kategori anggaran dalam satu bulan. Kalau ditolak, catatanmu yang sekarang tidak berubah.

Kalau kamu pernah memakai paket yang lebih tinggi, tabungan, tagihan, atau utang yang sekarang terkunci ikut terhapus saat pemulihan. Data itu juga tidak ada di backup yang diunduh otomatis.

Kalau koneksi terputus saat pemulihan berjalan, muat ulang halaman dan periksa catatanmu dulu sebelum mencoba lagi.

## Akses dukungan

![Bagian Akses dukungan di Pengaturan](../../../assets/screens/id/settings-support.webp)

Tim Vaulty tidak bisa membuka catatan keuanganmu tanpa izin. Kalau ada permintaan, pemilik organisasi mendapat notifikasi dan bisa memilih **Izinkan** atau **Tolak** di **Akses dukungan**. Aksesnya hanya baca, dibatasi 15 sampai 60 menit, dan tidak membuka berkas unggahan. Kamu bisa melihat bagian yang dibuka, dan mengakhirinya lewat **Hentikan akses**.
