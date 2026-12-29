---
title: "Rekening, saldo, dan transfer"
description: "Mencatat rekening bank, e-wallet, tunai, dan kartu kredit, memindahkan uang antar rekening, dan mencocokkan saldo."
sidebar:
  order: 1.5
---

Menu **Rekening** menunjukkan berapa uang yang ada di setiap tempat: bank, e-wallet, tunai, kartu kredit, investasi, dan lainnya. Tersedia di semua paket. Paket **Gratis** boleh punya **2 rekening aktif**.

![Halaman Rekening dengan kartu tiap rekening dan rincian rekening yang dipilih](../../../assets/screens/id/accounts.webp)

Tiap rekening tampil sebagai kartu. **Klik kartunya** untuk membuka rincian di sampingnya: grafik saldo 30 hari, **Cocokkan saldo**, **Mutasi**, **Jadikan utama**, ubah, dan arsipkan. Di ponsel rinciannya terbuka di bawah kartu.

## Rekening dan metode

Keduanya kolom terpisah di formulir pemasukan dan pengeluaran:

- **Rekening** adalah tempat uangnya. Saldonya yang bergerak.
- **Metode** adalah cara membayarnya, misalnya QRIS, transfer, atau debit.

Jadi bayar pakai QRIS dari Mandiri dicatat dengan rekening Mandiri dan metode QRIS. Rekening utama terpilih otomatis. Metode boleh dikosongkan kalau rekeningnya sudah dipilih.

## Cara saldo dihitung

Saldo tidak kamu ketik terus-menerus. Vaulty menghitungnya dari catatanmu:

> saldo awal + pemasukan − pengeluaran + transfer masuk − transfer keluar + penyesuaian

Transaksi yang tanggalnya **sebelum** tanggal saldo awal tidak ikut dihitung. Karena itu isi saldo awal dengan saldo yang kamu lihat di aplikasi bank pada tanggal tersebut.

Rincian rekening menampilkan **grafik saldo 30 hari terakhir**, lengkap dengan naik atau turunnya.

## Menambah rekening

1. Buka **Rekening**, klik **Tambah rekening**.
2. Isi **Nama** (misalnya BCA, GoPay, Tunai), **Jenis**, **Saldo awal**, dan **Per tanggal**.
3. Simpan.

Rekening itu langsung bisa dipilih di kolom **Rekening** saat kamu mencatat pemasukan atau pengeluaran. Transaksi lama yang metodenya sama dengan nama rekening otomatis ikut terhitung.

Kalau kamu sudah lama mencatat, bagian **Metode yang pernah kamu pakai** menawarkan tombol **Jadikan rekening**. Metode tidak otomatis menjadi rekening, karena sebagian hanya cara bayar (misalnya QRIS atau Kartu Debit).

Rekening yang sudah dipakai tidak bisa dihapus, hanya **diarsipkan**. Mengganti nama rekening aman: transaksinya ikut berpindah ke nama baru.

### Rekening utama

Rekening utama terpilih otomatis saat kamu mencatat pemasukan, pengeluaran, setoran atau penarikan **Tabungan**, dan saat mencentang tagihan. Awalnya rekening bank, e-wallet, atau tunai yang paling atas. Untuk menggantinya, klik kartu rekening lain, lalu **Jadikan utama**. Kartu kredit dan rekening investasi tidak bisa jadi rekening utama.

![Formulir Tambah rekening](../../../assets/screens/id/accounts-form.webp)

## Transfer antar rekening

Memindahkan uang dari BCA ke GoPay bukan pemasukan dan bukan pengeluaran, jadi tidak mengubah laporan.

1. Klik **Transfer**.
2. Pilih rekening **asal** dan **tujuan**, isi jumlah, tanggal, dan catatan.
3. Kalau ada biaya admin, isi **Biaya**. Biayanya dicatat sebagai pengeluaran kategori **Biaya Admin** di rekening asal.

![Formulir Transfer antar rekening dengan biaya admin](../../../assets/screens/id/accounts-transfer.webp)

### Saran transfer

Kalau kamu sudah mencatat "Top up GoPay" sebagai pengeluaran di BCA dan sebagai pemasukan di GoPay, Vaulty menawarkan untuk menggabungkannya jadi satu transfer. Syaratnya: jumlah sama, rekening berbeda, tanggal berjarak paling lama 4 hari. Dua catatan lama masuk **tong sampah selama 30 hari**.

## Mencocokkan saldo

Kalau saldo di Vaulty berbeda dari aplikasi banknya:

1. Klik kartu rekeningnya, lalu **Cocokkan saldo**.
2. Ketik saldo yang sebenarnya.
3. Selisihnya dicatat sebagai **penyesuaian**, bukan sebagai pemasukan atau pengeluaran, jadi laporan tetap bersih.

![Dialog Cocokkan saldo](../../../assets/screens/id/accounts-reconcile.webp)

## Kartu kredit

Pilih jenis **Kartu kredit**, lalu isi **limit**, **tanggal cetak tagihan**, dan **tanggal jatuh tempo**. Kartunya menampilkan jumlah terpakai, sisa limit, dan persen pemakaian. Vaulty mengingatkan lewat insight kalau jatuh tempo tinggal 5 hari dan masih ada tagihan, atau kalau limit terpakai 80% ke atas.

## Arsip mutasi bulanan

Paket **Personal** ke atas bisa menyimpan PDF mutasi dari bank di rekeningnya.

1. Klik kartu rekeningnya, lalu **Mutasi** (tidak ada untuk rekening tunai).
2. Pilih bulan, lalu **Unggah** PDF (maksimal 10 MB).
3. Bulan penuh yang belum punya mutasi ditandai sebagai tombol unggah cepat.

Satu rekening hanya punya satu berkas per bulan. Mengunggah lagi di bulan yang sama menggantikan yang lama.

![Dialog Mutasi dengan daftar PDF per bulan dan bulan yang belum ada](../../../assets/screens/id/accounts-statements.webp)

## Berbagi per rekening

Di paket **Family**, pemilik dan admin bisa membatasi rekening tertentu hanya untuk anggota yang dipilih. Lihat [Anggota dan peran](/panduan/anggota-dan-peran/).
