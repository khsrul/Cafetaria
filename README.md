# Cafeku — Sistem Pemesanan & Kasir Kafe Fullstack

Aplikasi web self-order & manajemen kasir kafe berbasis **React.js** (frontend) dan **CodeIgniter 4 + MySQL** (backend REST API). Pelanggan dapat memilih meja, menelusuri kategori menu, menambahkan catatan pesanan, dan mengirim order langsung ke dapur/kasir, sementara admin mengelola meja, menu, pesanan masuk, statistik penjualan, hingga ekspor laporan ke Excel.

---

## Tampilan Aplikasi

### 1. Halaman Pemesanan Pelanggan
![Halaman Pelanggan](screenshots/01-halaman-pelanggan.png)

### 2. Dashboard Admin & Statistik Penjualan
![Dashboard Admin](screenshots/02-admin-dashboard.png)

### 3. Manajemen Meja & Rekap Penjualan (Export Excel)
![Manajemen Meja dan Rekap Penjualan](screenshots/03-manajemen-meja-rekap.png)

---

## Fitur Utama

### Pelanggan
- **Pemilihan Nomor Meja:** Memilih atau mengganti meja yang berstatus *Tersedia* sebelum memesan.
- **Katalog & Pencarian Menu:** Filter berdasarkan kategori (*Semua*, *Makanan*, *Minuman*, *Cemilan*) serta pencarian real-time.
- **Keranjang & Catatan Pesanan:** Atur jumlah porsi, tambahkan catatan khusus per item, dan konfirmasi pesanan.

### Admin / Kasir
- **Dashboard Analitik:** Ringkasan pesanan masuk, total porsi terjual, grafik tren penjualan harian/mingguan/bulanan, riwayat struk, dan daftar menu terlaris.
- **Kelola Pesanan & Cetak Struk:** Konfirmasi pesanan masuk dan terbitkan invoice/struk otomatis.
- **Manajemen Menu:** Tambah, ubah harga, foto, kategori, serta status ketersediaan menu.
- **Manajemen Meja (CRUD):** Tambah/edit meja, atur area (*Indoor*, *Outdoor*, *Window*, *VIP Room*), kapasitas kursi, dan ubah status meja (*Tersedia* / *Terisi*).
- **Rekap Penjualan & Export Excel:** Filter laporan transaksi berdasarkan tanggal, kategori, atau nomor struk, lalu unduh laporan lengkap dalam format `.xls`.

---

## Teknologi yang Digunakan

- **Frontend:** React.js, React Router DOM, Recoil (State Management), Axios, React Bootstrap, Chart.js (`react-chartjs-2`)
- **Backend:** PHP 8+, CodeIgniter 4 (RESTful API & CORS Filter)
- **Database:** MySQL / MariaDB

---

## Struktur Folder

```text
Cafetaria/
├── backend/          # REST API CodeIgniter 4 & file SQL database
│   └── sql/
│       └── cafetaria.sql
├── frontend/         # Aplikasi React.js (Pelanggan & Admin Panel)
├── screenshots/      # Tangkapan layar aplikasi untuk dokumentasi
└── README.md
```

---

## Cara Instalasi & Menjalankan di Lokal

1. **Clone atau ekstrak repositori** ke folder lokal (misalnya `D:/Project Web/Cafetaria`).
2. **Setup Database MySQL:**
   - Jalankan Apache & MySQL melalui XAMPP/Laragon.
   - Buat database baru di phpMyAdmin dengan nama **`cafe`** (atau sesuaikan di `backend/app/Config/Database.php`).
   - Import file **`backend/sql/cafetaria.sql`**.
3. **Jalankan Backend (CodeIgniter 4):**
   ```bash
   cd backend
   php spark serve
   ```
   Server API akan berjalan di `http://localhost:8080`.
4. **Jalankan Frontend (React.js):**
   Buka terminal baru, lalu jalankan:
   ```bash
   cd frontend
   npm install
   npm start
   ```
   Aplikasi akan terbuka otomatis di `http://localhost:3000`.
