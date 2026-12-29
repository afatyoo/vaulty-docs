---
title: "Anggota dan peran"
description: "Mengundang keluarga dan mengatur siapa boleh melakukan apa (paket Family)."
sidebar:
  order: 11
---

Paket **Family** memungkinkan sampai **5 pengguna** berbagi satu organisasi. Semua anggota melihat data yang sama, kecuali rekening atau anggaran yang kamu [batasi](#berbagi-per-rekening-dan-anggaran-family). Buka dari menu akun, pilih **Anggota**.

![Halaman Anggota dan Undangan](../../../assets/screens/id/members.webp)

## Mengundang anggota

1. Isi **Email** orang yang diundang.
2. Pilih **Peran**.
3. Klik **Kirim Undangan**.

Orang itu menerima email berisi tautan yang **berlaku 7 hari dan hanya bisa dipakai sekali**. Undangan yang belum diterima tampil di **Undangan Terbuka** dan bisa dibatalkan (tautannya langsung tidak berlaku). Daftar ini hanya tampil untuk Owner dan Admin. Penghitung di bawah formulir menunjukkan kuota, misalnya "2 / 5".

Undangan hanya bisa diterima oleh pemilik email yang diundang. Penerima harus masuk dengan akun Vaulty yang emailnya sama dengan email undangan dan sudah terverifikasi. Kalau tautan dibuka dengan akun lain, Vaulty menolaknya dengan pesan "Undangan ini ditujukan untuk alamat email lain", dan undangannya tetap terbuka untuk pemilik email yang benar. Kalau penerima ingin memakai email lain, batalkan undangan lama lalu kirim undangan baru ke alamat itu.

## Peran

| Peran | Boleh |
|---|---|
| **Owner** (pemilik) | semuanya, termasuk langganan, akses agen AI, dan menghapus organisasi |
| **Admin** | mencatat dan mengubah data, mengelola anggota, memulihkan cadangan |
| **Member** | membaca, mencatat, mengubah, dan menghapus data keuangan |
| **Viewer** | hanya membaca |

## Mengubah atau mengeluarkan anggota

Di daftar **Anggota Organisasi**, ubah peran lewat kotak pilihan, atau klik **Keluarkan** untuk mengeluarkan anggota. **Jadikan Pemilik** memindahkan kepemilikan organisasi ke anggota tersebut.

Anggota yang dikeluarkan langsung kehilangan akses, termasuk token agen AI yang dia buat. Tokennya juga dicabut saat perannya diubah atau kepemilikan berpindah.

## Kode undangan dan undang banyak orang (Family)

Di halaman **Anggota** kamu bisa mengundang sampai **20 email sekaligus**. Atau klik **Buat kode** untuk membuat **kode undangan**: pilih peran, berapa kali boleh dipakai (1 sampai 20), dan masa berlakunya (1 sampai 30 hari). Maksimal 10 kode aktif, dan setiap kode bisa dicabut kapan saja. Orang yang menerima kode memasukkannya di halaman Anggota. Percobaan memasukkan kode dibatasi 10 kali per 15 menit.

## Berbagi per rekening dan anggaran (Family)

Pemilik dan admin bisa membatasi sebuah rekening atau anggaran hanya untuk anggota tertentu, lewat tombol **Siapa yang bisa melihat**. Untuk rekening, tombolnya ada di rincian rekening. Untuk anggaran, ada di amplopnya.

Anggota yang tidak dipilih tidak melihat rekening itu, saldonya, transfernya, dan transaksinya. Tabungan, target, dan aturan otomatis yang memakai rekening itu juga disembunyikan, begitu pula di prakiraan, deteksi transaksi ganda, ekspor backup, notifikasi, dan agen AI.

Catatan yang terhubung ke rekening yang dibatasi hanya bisa diubah atau dihapus oleh pemilik dan admin. Pemilik dan admin selalu melihat semuanya.
