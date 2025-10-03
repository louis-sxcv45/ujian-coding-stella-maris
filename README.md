# Ujian Coding Stella Maris

## Deskripsi
Proyek ini merupakan ujian coding untuk aplikasi rumah sakit Stella Maris, yang terdiri dari tiga bagian utama: frontend, backend, dan server socket.

## Struktur Folder
- `hospital-stella-maris-web/`: Frontend aplikasi web rumah sakit.
- `hospital-stella-maris/`: Backend aplikasi rumah sakit.
- `socket-server/`: Server socket untuk notifikasi real-time.

## Cara Menjalankan

### Frontend
1. Masuk ke direktori `hospital-stella-maris-web/`.
2. Instal dependensi:
   ```bash
   npm install
3. Jalankan aplikasi:
    ```bash
    npm run dev

## Backend
Masuk ke direktori `hospital-stella-maris/`.

1. Instal dependensi:
   ```bash
   composer install
2. ```bash
   cp .env.example .env
3. ```bash
   php artisan key:generate
4. ```bash
   php artisan migrate
5.  ```bash
  php artisan make:seeder DoctorSeeder
6.  ```bash
  php artisan make:seeder MedicalDrugSeeder
7. ```bash
   php artisan serve

## Server Socket
1. Masuk ke direktori `socket-server/`.
2. Instal dependensi:
   ```bash
   npm install
3. Jalankan server:
   ```bash
   node server.js
