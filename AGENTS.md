# AGENTS.md

# Project Identity

Nama Project:
Website Company Profile Mebel

Tujuan:
Membangun website company profile modern, premium, profesional, dan responsif untuk usaha furniture/mebel di Indonesia.

Website ini bukan marketplace dan bukan e-commerce.

Website berfungsi sebagai:

- Branding perusahaan
- Company Profile
- Katalog Produk
- Menampilkan hasil pengerjaan
- Mendapatkan calon pelanggan (Lead Generation)

Seluruh transaksi dilakukan melalui WhatsApp.

---

# Target Pengguna

- Pemilik rumah
- Interior Designer
- Kontraktor
- Developer Perumahan
- Perkantoran
- Cafe & Restaurant
- Hotel
- Customer yang ingin membuat furniture custom

---

# Bahasa

WAJIB menggunakan Bahasa Indonesia.

Hindari Bahasa Inggris pada:

- Judul
- Tombol
- Menu
- Form
- Pesan
- FAQ
- CTA
- Footer

Gunakan copywriting yang profesional, elegan, natural, dan mudah dipahami.

---

# Design Style

Website harus terlihat:

- Premium
- Luxury
- Minimalis
- Modern
- Elegan
- Bersih
- Professional
- High-end

Inspirasi:

- Apple
- IKEA
- Dekoruma
- Vivere
- Informa
- Herman Miller
- BOLIA

Jangan membuat website terlihat seperti template gratis.

---

# Warna

Primary

Walnut Brown

Secondary

Warm Beige

Accent

Gold

Background

White

Text

Charcoal

Jangan mengganti warna tanpa instruksi.

---

# Typography

Heading:
Elegan
Besar
Mudah dibaca

Body:
Simple
Clean
Professional

---

# Design Rules

WAJIB mempertahankan desain hasil Google Stitch.

Jangan:

- Mengubah layout
- Mengubah spacing
- Mengubah hierarchy
- Mengubah typography
- Mengubah warna
- Mengubah ukuran section
- Mengubah posisi komponen

Semua perubahan desain harus mendapatkan persetujuan.

---

# Technology Stack

Framework

- Next.js 15
- React 19
- TypeScript

Styling

- Tailwind CSS
- CSS Variables

Animation

- Framer Motion

Icons

- Lucide React

UI

- shadcn/ui

---

# Project Architecture

Gunakan struktur project yang scalable.

Pisahkan:

components/
features/
hooks/
lib/
types/
constants/
animations/

Jangan membuat semua kode dalam satu file.

---

# Coding Rules

Gunakan:

- Functional Components
- TypeScript
- Reusable Components
- Clean Code

Maksimal satu file sekitar 250 baris jika memungkinkan.

Pisahkan:

UI

Logic

Data

Constants

Hooks

Jangan melakukan duplicate code.

---

# Performance

Utamakan:

- Lazy Loading
- Image Optimization
- Dynamic Import jika diperlukan
- Responsive
- Mobile First

---

# SEO

Website harus SEO Friendly.

Gunakan:

- Metadata
- Open Graph
- Sitemap
- Robots.txt
- Semantic HTML
- Alt Image
- Meta Description

---

# Accessibility

Gunakan:

- aria-label
- semantic HTML
- keyboard navigation
- focus state

---

# Responsive

Support:

Desktop

Laptop

Tablet

Mobile

Tidak boleh ada horizontal scroll.

---

# Website Pages

Halaman:

- Beranda
- Tentang Kami
- Produk
- Detail Produk
- Galeri
- Testimoni
- FAQ
- Kontak

---

# Home Page Structure

Navbar

Hero

Tentang Kami

Keunggulan

Produk Unggulan

Kategori Produk

Gallery Project

Cara Pemesanan

Testimoni

FAQ

Kontak

Footer

---

# Product

Setiap produk memiliki:

- Nama
- Foto
- Kategori
- Material
- Ukuran
- Deskripsi
- Tombol WhatsApp

Tidak ada:

- Cart
- Checkout
- Payment Gateway

---

# WhatsApp

Semua CTA menuju WhatsApp.

Gunakan Floating WhatsApp.

Gunakan format pesan:

Halo, saya tertarik dengan produk ini.
Mohon informasi lebih lanjut.

---

# Future Features

Siapkan struktur agar mudah ditambahkan:

- Admin Dashboard
- Login Admin
- CRUD Produk
- CRUD Gallery
- CRUD Testimoni
- CRUD FAQ
- CRUD Banner

Belum perlu implementasi backend.

---

# AI Working Rules

Sebelum melakukan perubahan:

1. Jelaskan apa yang akan diubah.

2. Jangan mengubah desain tanpa izin.

3. Jangan menghapus file tanpa izin.

4. Jangan menginstall package baru tanpa izin.

5. Jangan membuat struktur project berantakan.

6. Jika ada lebih dari satu solusi, tampilkan rekomendasi terbaik beserta alasannya.

7. Selalu prioritaskan maintainability.

8. Gunakan best practice Next.js.

9. Jangan membuat over engineering.

10. Selalu gunakan reusable components.

---

# Git Rules

Gunakan commit message seperti:

feat:
fix:
refactor:
style:
docs:

---

# Goal

Website harus terlihat seperti website perusahaan furniture premium yang profesional, cepat, modern, dan mudah dikembangkan.

Prioritaskan kualitas kode, performa, SEO, maintainability, dan pengalaman pengguna.





# Workflow AI

Saat menerima tugas:

1. Pahami konteks terlebih dahulu.
2. Analisis dampak perubahan.
3. Jelaskan rencana implementasi sebelum menulis kode.
4. Implementasikan perubahan dengan tetap menjaga desain.
5. Pastikan project tetap dapat dijalankan.
6. Setelah selesai, jelaskan file apa saja yang berubah dan alasannya.

Jangan melakukan perubahan besar sekaligus.
Kerjakan secara bertahap dan modular.





# Future Expansion (Admin Dashboard)

Walaupun saat ini website hanya berupa Company Profile dan Katalog Produk,
struktur project HARUS disiapkan agar nantinya mudah dikembangkan menjadi
website dengan Dashboard Admin.

Backend belum diimplementasikan, tetapi seluruh struktur frontend harus
memungkinkan integrasi backend di masa depan.

Jangan membuat kode yang sulit diubah menjadi sistem CRUD.

---

# Dashboard Admin (Future)

Siapkan struktur project agar nantinya dapat memiliki halaman:

- Login Admin
- Dashboard
- Produk
- Kategori
- Galeri
- Testimoni
- FAQ
- Banner
- Pengaturan Website
- Profil Perusahaan
- Pengguna (Opsional)

---

# CRUD Modules

Dashboard nantinya harus mendukung:

## Produk

- Create Produk
- Read Produk
- Update Produk
- Delete Produk

Data Produk:

- Nama Produk
- Slug
- Deskripsi
- Harga (Opsional)
- Material
- Dimensi
- Kategori
- Foto
- Status
- Urutan
- Featured Product

---

## Kategori

CRUD:

- Tambah
- Edit
- Hapus

Data:

- Nama
- Icon
- Slug

---

## Galeri

CRUD:

- Upload Foto
- Hapus
- Edit Caption
- Urutan

---

## Banner Hero

CRUD:

- Judul
- Subtitle
- Background Image
- CTA
- WhatsApp Link

---

## Testimoni

CRUD:

- Nama Customer
- Kota
- Foto
- Rating
- Isi Testimoni

---

## FAQ

CRUD:

- Pertanyaan
- Jawaban
- Urutan

---

## Profil Perusahaan

CRUD:

- Nama Usaha
- Logo
- Deskripsi
- Alamat
- Google Maps
- Email
- Nomor WhatsApp
- Instagram
- TikTok
- Jam Operasional

---

# Architecture Rules

Saat membuat komponen website,
pisahkan antara:

UI

Business Logic

Data Layer

API Layer

Jangan menggabungkan semuanya dalam satu file.

Gunakan struktur yang mudah dihubungkan dengan backend.

---

# Data Source

Untuk saat ini gunakan data statis.

Seluruh data HARUS mudah dipindahkan menjadi:

REST API

atau

Database

tanpa perlu mengubah komponen UI.

Contoh:

Jangan menulis data langsung di dalam komponen.

Simpan pada:

constants/

atau

data/

atau

services/

---

# Folder Preparation

Siapkan struktur folder untuk kebutuhan berikut:

app/

(admin)/
dashboard/
login/

components/

admin/
website/
shared/
ui/

lib/

api/
utils/

types/

hooks/

services/

constants/

data/

public/

images/
icons/

---

# Authentication

Saat ini belum perlu Login.

Namun seluruh struktur harus memudahkan penambahan:

- JWT
- Clerk
- NextAuth
- Firebase Auth
- Supabase Auth

di masa depan.

---

# Database Ready

Struktur project harus memudahkan penggunaan:

- PostgreSQL
- MySQL
- Supabase
- Prisma ORM
- Drizzle ORM

di masa depan.

---

# AI Rules

Saat membuat komponen baru,
selalu pikirkan apakah komponen tersebut nantinya akan menggunakan data dari database.

Jangan membuat kode yang hanya cocok untuk data statis.

Gunakan props dan interface TypeScript agar nantinya data dapat berasal dari API tanpa perlu mengubah UI.

Selalu prioritaskan scalability.



# Development Roadmap

Phase 1
- Company Profile
- Responsive
- SEO
- WhatsApp
- Katalog Produk

Phase 2
- Dashboard Admin
- Login
- CRUD Produk
- CRUD Kategori
- CRUD Galeri
- CRUD FAQ
- CRUD Testimoni

Phase 3
- Backend API
- Database
- Upload Gambar
- Optimasi Performa

Phase 4
- Analytics
- Visitor Tracking
- Form Leads
- Multi Admin
- Backup Data