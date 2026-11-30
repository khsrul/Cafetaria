# Cafeku - Static Web Demo

Versi statis (tanpa backend PHP/MySQL) dari aplikasi pemesanan & kasir kafe **Cafeku**, siap di-deploy ke **GitHub Pages**.

## Fitur Demo Interaktif (`localStorage`)
- **Halaman Pelanggan (`/#/`)**: Pilih nomor meja, filter kategori (Makanan, Minuman, Cemilan), cari menu, tambah ke keranjang dengan catatan, dan kirim pesanan.
- **Halaman Admin (`/#/admin/login`)**:
  - **Username:** `admin`
  - **Password:** `admin123`
  - Kelola menu (tambah menu baru / ubah harga & ketersediaan), tambah nomor meja, proses pesanan masuk hingga cetak struk, serta lihat grafik & riwayat penjualan.

## Cara Deploy ke GitHub Pages
1. Buat repository baru di akun GitHub `khsrul` dengan nama **`cafetaria-demo`** (public).
2. Ekstrak folder ini ke `/d/Project Web/cafetaria-demo`.
3. Buka terminal di folder tersebut, lalu jalankan:
   ```bash
   npm install
   npm run deploy
   ```
4. Akses live demo di: `https://khsrul.github.io/cafetaria-demo`
