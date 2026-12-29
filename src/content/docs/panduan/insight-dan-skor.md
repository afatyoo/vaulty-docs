---
title: "Insight, peta panas, dan skor kesehatan"
description: "Memahami pola pengeluaran dan kondisi keuanganmu."
sidebar:
  order: 7
---

Tiga halaman yang membantu membaca datamu, bukan sekadar mencatatnya.

## Kemana Uang Saya (Insight)

![Halaman Kemana Uang Saya dengan peringkat kategori dan insight lanjutan](../../../assets/screens/id/insights.webp)

Halaman ini menunjukkan pengeluaranmu per kategori untuk bulan yang dipilih. Paling atas ada satu kalimat ringkasan, misalnya kategori mana yang paling banyak menghabiskan uang, lalu peringkat kategori dari yang terbesar beserta porsinya. Klik sebuah kategori untuk melihat transaksinya. Tersedia di semua paket.

### Insight lanjutan (paket Family)

Di bagian bawah halaman, paket Family mendapat tiga analisis tambahan:

1. **Dibanding bulan lalu:** daftar per kategori (bulan ini, bulan lalu, selisih dan persentasenya) dengan ringkasan seperti "pengeluaranmu naik 40%, terutama di Makanan".
2. **Proyeksi akhir bulan:** perkiraan total pengeluaran sampai akhir bulan berdasarkan laju sejauh ini, dibandingkan dengan pemasukan, dan daftar kategori beranggaran yang diproyeksi melebihi batasnya. Proyeksi hanya untuk bulan berjalan dan baru muncul setelah ada data minimal 5 hari.
3. **Pengeluaran per anggota:** siapa mencatat berapa, berguna untuk keluarga.

Paket lain melihat ajakan untuk upgrade di bagian ini.

## Peta panas

Tersedia di paket Personal ke atas.

![Halaman peta panas pengeluaran](../../../assets/screens/id/heatmap.webp)

Peta panas adalah kalender satu bulan yang menunjukkan **hari mana pengeluaranmu paling banyak**. Warna lebih pekat berarti pengeluaran lebih besar, dan totalnya tertulis di tiap tanggal. Klik sebuah tanggal untuk melihat transaksinya. Berguna untuk menemukan kebiasaan, misalnya belanja berlebihan di akhir pekan.

## Skor kesehatan keuangan

Tersedia di paket Personal ke atas.

![Halaman skor kesehatan keuangan dengan empat komponen](../../../assets/screens/id/health-score.webp)

Skor 0 sampai 100 dari empat komponen:

| Komponen | Bobot | Yang dinilai |
|---|:---:|---|
| Rasio Tabungan | 40 | tabungan dibanding pemasukan (target 20%) |
| Disiplin Anggaran | 30 | kategori yang tidak melewati anggaran |
| Stabilitas Pengeluaran | 20 | perubahan pengeluaran dibanding bulan lalu |
| Konsistensi Pencatatan | 10 | seberapa rutin kamu mencatat |

Tiap komponen tampil dengan nilainya. Yang belum penuh menunjukkan **Yang perlu dilakukan** untuk menaikkannya.

### Cara tiap komponen dihitung

- **Rasio Tabungan (40 poin):** tabungan bulan itu (setoran dikurangi penarikan) dibagi pemasukan. Tabungan sekitar 20% dari pemasukan sudah dapat nilai penuh. Penarikan dari tabungan tidak dihitung sebagai pemasukan.
- **Disiplin Anggaran (30 poin):** persentase kategori anggaran yang tidak melewati batas. Kalau kamu belum membuat anggaran sama sekali, kamu otomatis mendapat 15 dari 30, jadi membuat anggaran adalah cara paling mudah menaikkan skor ini.
- **Stabilitas Pengeluaran (20 poin):** dibanding bulan lalu. Turun atau sama dapat 20, naik sampai 10% dapat 18, naik 10 sampai 25% dapat 12, naik 25 sampai 50% dapat 6, dan naik lebih dari 50% dapat 2. Tanpa data bulan lalu kamu mendapat 10.
- **Konsistensi Pencatatan (10 poin):** jumlah hari dalam sebulan yang ada transaksinya. Sepuluh hari sudah nilai penuh.

### Arti status

| Skor | Status | Artinya |
|---|---|---|
| 80 sampai 100 | **Sehat** | Tabungan cukup, anggaran terjaga, dan pengeluaran stabil. Pertahankan. |
| 60 sampai 79 | **Cukup** | Lumayan, tapi masih ada indikator yang bisa diperbaiki. |
| 0 sampai 59 | **Perlu Perhatian** | Beberapa indikator perlu segera dibenahi. |

Arti statusnya tertulis tepat di bawah skor. Langkah yang disarankan mengikuti komponennya, misalnya menabung sampai sekitar 20% dari pemasukan, mengurangi pengeluaran di kategori yang melebihi anggaran, membuat anggaran per kategori, atau mencatat transaksi lebih rutin.

Agen AI yang tersambung lewat MCP juga bisa membaca skor ini dengan alat `get_financial_health`, dengan rumus yang sama.

## Insight untuk kamu (Personal ke atas)

![Kartu Insight untuk kamu](../../../assets/screens/id/insights-smart.webp)

Selain halaman Insight, Vaulty memeriksa datamu sendiri dan memberi tahu hal yang perlu diperhatikan. Kartu **Insight untuk kamu** di Dashboard menampilkan paling banyak 3, klik **Lihat semua** untuk sisanya. Insight baru juga masuk ke notifikasi. Klik **X** untuk mengabaikan satu insight; insight itu tidak muncul lagi bulan itu. **Periksa ulang** menghitung ulang sekarang, dan Vaulty juga memeriksa tiap 6 jam.

Yang diperiksa:

- Anggaran sudah 80% atau lebih padahal belum tanggal 20.
- Saldo rekening dikurangi tagihan belum lunas sampai akhir bulan menjadi minus.
- Pengeluaran sebuah kategori melonjak jauh di atas rata-rata 3 bulan terakhir.
- Langganan naik harga, atau tidak ada pembayaran selama 2 bulan.
- Rasio tabungan bulan lalu turun lebih dari 10 poin.
- Kekayaan bersih melewati angka baru (Rp10 juta, 25 juta, 50 juta, 100 juta, dan seterusnya).
- Tagihan kartu kredit hampir jatuh tempo, atau limit terpakai 80% ke atas.

Di Dashboard ada juga **Prakiraan saldo akhir bulan**: saldo sekarang, ditambah pemasukan rutin yang belum masuk, dikurangi tagihan belum lunas dan perkiraan belanja harian sampai akhir bulan.

Anggota yang sebagian rekeningnya dibatasi tidak melihat insight yang menjumlahkan semua rekening.
