# TeamLinux Indonesia

**Nama:** Rafael Putra Septava  
**NIM:** 103122400015  
**Kelas:** SE-08-01  

## Deskripsi

TeamLinux Indonesia adalah website komunitas Linux yang menyajikan informasi distro Linux populer dan menyediakan fitur pendaftaran serta pengelolaan anggota komunitas.

## Langkah-langkah Menjalankan Proyek

### 1. Persiapan

Pastikan perangkat telah memiliki:

- [Bun](https://bun.sh/) versi terbaru
- PostgreSQL yang aktif
- Database PostgreSQL untuk proyek ini

Masuk ke direktori proyek:

```bash
cd Bab_9_NestJS_MVC_2
```

### 2. Instalasi Dependensi

Install dependensi untuk root, backend, dan frontend:

```bash
bun install
cd backend && bun install
cd ../frontend && bun install
cd ..
```

### 3. Konfigurasi Database

Salin file contoh environment:

```bash
cp .env.example .env
```

Sesuaikan `DATABASE_URL` di file `.env` dengan konfigurasi PostgreSQL lokal. Contoh:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/DATABASE_NAME?schema=public"
```

Pastikan database yang ditentukan sudah dibuat. Contoh menggunakan PostgreSQL CLI:

```bash
psql -U postgres -c "CREATE DATABASE nestjs_prisma_db;"
```

### 4. Jalankan Migrasi Prisma

Di direktori root, jalankan migrasi database:

```bash
bunx prisma migrate deploy
```

Untuk membuat atau menghasilkan migrasi baru pada mode pengembangan:

```bash
bunx prisma migrate dev
```

### 5. Jalankan Backend

Buka terminal pertama, lalu jalankan server NestJS:

```bash
cd backend
bun run start:dev
```

Backend akan berjalan di `http://localhost:3000`. Endpoint anggota tersedia di `http://localhost:3000/members`.

### 6. Jalankan Frontend

Buka terminal kedua, lalu jalankan aplikasi React/Vite:

```bash
cd frontend
bun run dev
```

Frontend dapat diakses pada alamat yang ditampilkan Vite, biasanya `http://localhost:5173`.

Frontend menggunakan proxy `/api` sehingga permintaan ke `/api/members` diteruskan ke backend pada port `3000`.

### 7. Pengujian

Untuk menjalankan unit test backend:

```bash
cd backend
bun run test
```

Untuk menjalankan end-to-end test backend:

```bash
cd backend
bun run test:e2e
```

Untuk memeriksa build frontend:

```bash
cd frontend
bun run build
```

### 8. Penggunaan Aplikasi

1. Buka alamat frontend pada browser.
2. Pilih tab atau bagian **Daftar Anggota**.
3. Isi nama, gender, basis distro, distro, pengalaman, dan keterampilan.
4. Klik tombol **Daftar** untuk menambahkan anggota.
5. Gunakan tabel untuk mengubah atau menghapus data anggota yang sudah terdaftar.

## API Anggota

| Method | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/members` | Mengambil semua anggota |
| `GET` | `/members/:id` | Mengambil anggota berdasarkan ID |
| `POST` | `/members` | Menambahkan anggota |
| `PATCH` | `/members/:id` | Mengubah data anggota |
| `DELETE` | `/members/:id` | Menghapus anggota |
| `GET` | `/members/stats/count?basis=Debian` | Menghitung anggota berdasarkan basis |

## Screenshot Aplikasi

### Tampilan Desktop

#### Tampilan Desktop 1

![Tampilan Desktop 1](images/desktop/dekstop1.png)

#### Tampilan Desktop 2

![Tampilan Desktop 2](images/desktop/dekstop2.png)

### Tampilan Mobile

#### Tampilan Mobile 1

![Tampilan Mobile 1](images/mobile/mobile1.png)

#### Tampilan Mobile 2

![Tampilan Mobile 2](images/mobile/mobile2.png)

### Struktur Database

Schema Prisma dan model database yang digunakan oleh aplikasi:

![Schema Prisma](images/database/schema-prisma.png)

### Hasil Menjalankan Aplikasi

#### Backend

![Backend berjalan](images/run/backend-run.png)

#### Frontend

![Frontend berjalan](images/run/frontend-run.png)