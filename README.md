# KakeiboKu

KakeiboKu adalah aplikasi web pencatat pemasukan dan pengeluaran harian bergaya dashboard pribadi. Web app ini dibangun menggunakan HTML, Tailwind CSS (via CDN) untuk tata letak, warna pastel, tipografi (`Jost`, `Commissioner`, `Source Code Pro`, serta `Material Symbols Outlined`), dan Vanilla JavaScript untuk membantu memantau arus kas bulanan secara sederhana.

## Fitur Utama

- **Ringkasan Keuangan Bulanan**: Menampilkan **Total Balance**, **Total Income**, dan **Total Expense** yang terhitung otomatis berdasarkan bulan aktif.
- **Navigasi Bulan**: Berpindah antar bulan dan tahun langsung dari header (`<` dan `>`) untuk melihat rekap transaksi per periode.
- **Tambah & Hapus Transaksi**: Mencatat transaksi baru (deskripsi, nominal, dan tipe `Income` atau `Expense`) serta menghapus item transaksi dari daftar.
- **Filter Riwayat Transaksi**: Menyaring riwayat transaksi berdasarkan kategori **All**, **Income**, atau **Expense**.

## Struktur Project

```text
KakeiboKu/
├── index.html
├── script.js
├── README.md
└── src/
    └── img/
        ├── kuromi-icon.png
        └── kuromi2.jpg
```
