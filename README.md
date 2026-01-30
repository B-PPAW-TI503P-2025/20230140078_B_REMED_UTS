
# Laporan Pengembangan Aplikasi: Library Backend with Geolocation

## 1. Pendahuluan

**Library Backend System** adalah aplikasi sisi server (backend) untuk manajemen perpustakaan yang mengintegrasikan fitur **Geolocation**. Aplikasi ini dirancang menggunakan arsitektur RESTful API. Fitur unggulannya adalah validasi peminjaman buku yang mencatat koordinat lokasi (Latitude & Longitude) pengguna secara *real-time* ke dalam database, serta simulasi hak akses bertingkat (Admin dan User).

## 2. Cara Menjalankan Aplikasi

Untuk menjalankan aplikasi ini di lingkungan lokal (*localhost*), ikuti langkah-langkah berikut:

### Prasyarat

* **Node.js** (Versi 14 atau terbaru)
* **MySQL Database** (Via XAMPP atau Laragon)
* **Postman / Thunder Client** (Untuk pengujian API)

### Langkah Instalasi

1. **Persiapan File:** Pastikan seluruh folder proyek (config, controllers, models, routes) berada di tempatnya.
2. **Instalasi Dependensi:** Buka terminal di dalam folder proyek dan jalankan perintah:
```bash
npm install

```


3. **Konfigurasi Database:**
* Nyalakan modul **Apache** dan **MySQL** di XAMPP.
* Buka phpMyAdmin dan buat database baru bernama: **`library_geo_db`**.
* (Otomatis) Tabel akan dibuat oleh Sequelize saat aplikasi dijalankan.



### Menjalankan Server

Jalankan perintah berikut di terminal:

```bash
npx nodemon app.js

```

*Server akan berjalan di port 3000.*

---

## 3. Dokumentasi Sistem & Logika

Berbeda dengan aplikasi web konvensional, sistem ini menggunakan **Header HTTP** untuk mensimulasikan proses Login dan pembagian hak akses (Role-Based Access Control).

### A. Simulasi Role (Pengganti Login)

Sistem membedakan pengguna berdasarkan **Header** yang dikirimkan saat Request:

1. **ADMIN MODE**
* **Header Wajib:** `x-user-role: admin`
* **Akses:** Dapat melakukan CRUD (Tambah, Edit, Hapus) data buku.


2. **USER MODE**
* **Header Wajib:** `x-user-role: user` & `x-user-id: [ID]`
* **Akses:** Hanya dapat melihat daftar buku dan meminjam buku (Borrow).



---

## 4. Daftar API (Endpoints)

Berikut adalah spesifikasi endpoint yang tersedia di sistem:

### 4.1. Public Endpoints

Akses terbuka untuk umum tanpa header khusus.

* **GET** `/api/books` : Mengambil daftar seluruh koleksi buku.
* **GET** `/api/books/:id` : Mengambil detail buku berdasarkan ID.

### 4.2. Admin Mode

**Syarat:** Header `x-user-role: admin`

* **POST** `/api/books` : Menambahkan buku baru.
* *Body:* `{"title": "...", "author": "...", "stock": 10}`


* **PUT** `/api/books/:id` : Update data stok atau info buku.
* **DELETE** `/api/books/:id` : Menghapus buku dari sistem.

### 4.3. User Mode

**Syarat:** Header `x-user-role: user`

* **POST** `/api/borrow` : Melakukan peminjaman buku & mencatat lokasi.
* *Body Wajib:*
```json
{
  "bookId": 1,
  "latitude": -6.2088,
  "longitude": 106.8456
}

```





---

## 5. Dokumentasi Screenshot

Berikut adalah bukti uji coba fungsionalitas aplikasi:


### A. Public: Melihat Semua Buku (GET)

Menampilkan respon JSON daftar buku di browser/Postman.
![browser](<Screenshot 2026-01-30 201224.png>)

### B. Admin Mode: Tambah Buku (POST)

Bukti admin berhasil menambahkan stok buku baru.
![Books](<Screenshot 2026-01-30 201155.png>)

### C. User Mode: Meminjam Buku (POST)

Bukti user berhasil meminjam dan sistem mencatat lokasi.
![Borrow](<Screenshot 2026-01-30 201317.png>)

### D. Struktur Database

Bukti tabel `Books` dan `BorrowLogs` (berisi koordinat) di MySQL.
![Tabel](<Screenshot 2026-01-30 210142.png>)