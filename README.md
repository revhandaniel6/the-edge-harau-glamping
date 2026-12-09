# The Edge Harau Glamping — Website Fullstack

Website siap-deploy untuk **The Edge Harau Glamping** (Lembah Harau, Lima Puluh Kota, Sumatera Barat).

- **Frontend & backend:** Next.js 15 (App Router) + TypeScript + Tailwind CSS 4
- **Database:** PostgreSQL di Supabase + Prisma ORM
- **Login admin:** Auth.js (NextAuth v5) dengan email & password (password disimpan dalam bentuk hash bcrypt)
- **Hosting:** Vercel

> Panduan ini ditulis untuk pemula. Ikuti langkahnya berurutan.

---

## Versi GitHub Pages (statis)

Selain versi lengkap (Next.js + Supabase + Vercel), repo ini punya **versi statis** di folder `docs/`.
Versi ini bisa online **gratis lewat GitHub Pages** tanpa database dan tanpa Vercel.

Alamatnya nanti: **https://revhandaniel6.github.io/the-edge-harau-glamping/**

**Isi versi statis:** Beranda, Tenda & Layanan (filter kategori + pencarian), halaman detail, Galeri (filter + perbesar foto), Tentang, Reservasi, dan Kontak (peta, jam buka, status buka/tutup WIB).

**Bedanya dengan versi lengkap:**
- **Tidak ada database dan tidak ada dashboard admin/login.**
- Formulir reservasi **tidak disimpan** di website. Setelah diisi, tamu diarahkan ke WhatsApp `0812-2000-2301` dengan pesan berisi kode reservasi, tanggal, jumlah malam, dan estimasi total. Reservasi baru sah setelah dibalas lewat WhatsApp.

### Cara menyalakan GitHub Pages
1. Repo harus **Public** (GitHub Pages gratis hanya untuk repo publik): **Settings → General →** paling bawah **Danger Zone → Change visibility → Make public**.
2. Buka **Settings → Pages**.
3. Di **Build and deployment → Source**, pilih **Deploy from a branch**.
4. Branch: pilih **main**, folder: pilih **/docs**, lalu klik **Save**.
5. Tunggu 1–3 menit, lalu buka https://revhandaniel6.github.io/the-edge-harau-glamping/ (refresh jika belum muncul).

File `.env` tidak ada di GitHub, jadi repo publik tidak membocorkan password.

### Cara mengubah harga, teks, nomor, dan foto
Semua data versi statis ada di satu file: **`docs/assets/data.js`**.
1. Buka file itu di GitHub, klik ikon **pensil (Edit)**.
2. Ubah angkanya, misalnya `priceWeekday: 450000` (tulis tanpa titik).
3. Klik **Commit changes**. Website ter-update otomatis dalam 1–3 menit.

Untuk mengganti foto: upload foto (`.jpg`/`.webp`, < 300 KB) ke folder `docs/images/`, lalu ubah nilai `image:` di `data.js`, misalnya `image: "images/jenggala-asli.jpg"`. Gunakan foto milik The Edge Harau sendiri atau yang sudah diizinkan pemiliknya.

> Versi statis tidak memakai file lain di luar folder `docs/`. Mengubah `docs/` tidak memengaruhi versi Next.js, dan sebaliknya.

---

## 1. Fitur

**Halaman publik**
| Halaman | Alamat | Isi |
|---|---|---|
| Beranda | `/` | Hero, keunggulan, tenda unggulan, tombol WhatsApp, badge rating Google (asli, ditautkan ke Google Maps) |
| Tenda & Layanan | `/produk` | Daftar, filter kategori, pencarian |
| Detail | `/produk/[slug]` | Deskripsi, fasilitas, harga weekday/weekend, tombol reservasi & WhatsApp |
| Galeri | `/galeri` | Grid foto + filter kategori + tampilan besar (lightbox) |
| Tentang | `/tentang` | Profil usaha |
| Reservasi | `/reservasi` | Formulir → tersimpan ke database → ringkasan + tombol konfirmasi WhatsApp berisi pesan otomatis |
| Kontak | `/kontak` | Peta Google Maps, alamat, jam buka, status **Sedang buka / tutup** (WIB) |

**Dashboard admin** (`/admin`)
- Login aman (rate limit 8 percobaan / 15 menit)
- Ringkasan pesanan **harian** dan **bulanan** (zona waktu WIB)
- Pesanan: cari, filter, ubah status **Baru / Diproses / Selesai / Batal**, tombol chat WhatsApp ke tamu
- Kelola produk, kategori, galeri, jam buka, info usaha, dan ganti password

**Kualitas**
- Bahasa Indonesia, format Rupiah (`Intl.NumberFormat("id-ID")`)
- Mobile-first, label form, teks alt, fokus keyboard, kontras warna
- SEO lokal: meta tag per halaman, `sitemap.xml`, `robots.txt`, Open Graph (gambar dibuat otomatis), JSON-LD `LodgingBusiness`
- Validasi semua input di server (Zod), rate limit formulir reservasi (5 / 10 menit per pengunjung, disimpan di database sehingga tetap jalan di Vercel), honeypot anti-bot
- Rute `/admin` dilindungi middleware **dan** setiap aksi admin memeriksa sesi lagi di server
- **Tidak ada ulasan/testimoni palsu.** Schema tidak memuat `aggregateRating`. Rating Google hanya tampil sebagai badge yang ditautkan ke listing Google Maps asli.

> ⚠️ **Catatan data:** harga diambil dari video review (19 Nov 2026), bukan daftar harga resmi. Website sudah menampilkan catatan "Harga dapat berubah, konfirmasi via WhatsApp". Info sarapan dan AC **sengaja tidak ditulis** karena sumbernya berbeda-beda. Cek ke pihak The Edge, lalu ubah dari dashboard admin.

---

## 2. Struktur folder

```
the-edge-harau-glamping/
├── prisma/
│   ├── schema.prisma            # skema database
│   ├── migrations/              # file SQL pembuat tabel (dipakai prisma migrate deploy)
│   ├── seed.ts                  # data awal (tenda, kategori, galeri, jam, info, admin)
│   └── reset-admin.ts           # reset password admin dari .env
├── public/images/placeholder/   # gambar sementara (SVG) — ganti dengan foto asli
├── src/
│   ├── app/
│   │   ├── (site)/              # halaman publik
│   │   │   ├── layout.tsx       # header, footer, tombol WA melayang
│   │   │   ├── page.tsx         # Beranda
│   │   │   ├── produk/          # daftar + [slug] detail
│   │   │   ├── galeri/
│   │   │   ├── tentang/
│   │   │   ├── reservasi/       # page, ReservationForm (client), actions (server)
│   │   │   └── kontak/
│   │   ├── admin/
│   │   │   ├── login/           # halaman login
│   │   │   └── (dashboard)/     # ringkasan, pesanan, produk, kategori, galeri, jam-buka, info-usaha, akun
│   │   ├── api/auth/[...nextauth]/route.ts
│   │   ├── sitemap.ts  robots.ts  opengraph-image.tsx  icon.svg
│   │   ├── layout.tsx  globals.css  not-found.tsx  error.tsx
│   ├── components/              # Header, Footer, ProductCard, GalleryGrid, dll.
│   ├── lib/                     # prisma, data, validasi, format Rupiah, harga, jam buka, rate limit
│   ├── auth.ts  auth.config.ts  middleware.ts
├── .env.example
├── package.json
└── README.md
```

---

## 3. Skema database

| Tabel | Fungsi |
|---|---|
| `User` | Akun admin (email + `passwordHash` bcrypt) |
| `Category` | Kategori: Tenda, Paket & Kuliner, Aktivitas |
| `Product` | Tenda/layanan: harga weekday & weekend (Rupiah, bilangan bulat), label harga, kapasitas, fasilitas, gambar, unggulan, bisa dipesan |
| `GalleryImage` | Foto galeri (URL + teks alt + kategori) |
| `OpeningHour` | Jam buka per hari (0 = Minggu … 6 = Sabtu), opsi 24 jam / libur |
| `BusinessInfo` | Satu baris info usaha: alamat, WA, sosmed, check-in/out, koordinat, rating Google asli |
| `Order` | Reservasi: kode (mis. `EH-261209-A1B2C3`), tamu, tenda, tanggal, malam, estimasi total, status |
| `RateLimitHit` | Catatan percobaan untuk rate limit (IP disimpan dalam bentuk hash) |

Status pesanan: `BARU`, `DIPROSES`, `SELESAI`, `BATAL`.

**Data contoh (seed)** — 4 tenda (Jenggala Rp450.000/Rp550.000, Saujana Rp550.000/Rp650.000, Sahamparan mulai ±Rp700.000, Swastamita (A) Rp1.000.000/Rp1.200.000), Paket BBQ, Kafe & Restoran, Aktivitas Alam, 8 foto placeholder, jam buka 24 jam setiap hari, info usaha lengkap, dan 1 akun admin dari `.env`.

**Aturan harga:** malam Jumat dan malam Sabtu memakai tarif weekend, malam lainnya tarif weekday.

---

## 4. Menjalankan di komputer sendiri (lokal)

### 4.1 Siapkan alat
1. Install **Node.js versi LTS** (20 atau 22) dari https://nodejs.org → cek di terminal: `node -v`
2. Install **Git** dari https://git-scm.com
3. Ambil kode dari GitHub:
   ```bash
   git clone https://github.com/revhandaniel6/the-edge-harau-glamping.git
   cd the-edge-harau-glamping
   npm install
   ```

### 4.2 Buat database di Supabase (gratis)
1. Daftar/masuk di https://supabase.com → **New project**.
2. Isi nama project, buat **Database Password** (catat!), pilih region **Southeast Asia (Singapore)**.
3. Setelah project jadi, klik tombol **Connect** di bagian atas.
4. Salin dua connection string:
   - **Transaction pooler** (port **6543**) → untuk `DATABASE_URL`. Tambahkan di ujungnya: `?pgbouncer=true&connection_limit=1`
   - **Session pooler** (port **5432**) → untuk `DIRECT_URL`
5. Ganti tulisan `[YOUR-PASSWORD]` dengan password database Anda.

### 4.3 Isi file `.env`
```bash
cp .env.example .env
```
Buka `.env`, isi:
- `DATABASE_URL` dan `DIRECT_URL` dari langkah 4.2
- `AUTH_SECRET` → buat dengan perintah `npx auth secret` atau `openssl rand -base64 32`
- `ADMIN_EMAIL` dan `ADMIN_PASSWORD` (minimal 10 karakter) → akun login admin
- `NEXT_PUBLIC_SITE_URL="http://localhost:3000"`

> File `.env` **jangan pernah** di-upload ke GitHub (sudah otomatis diabaikan oleh `.gitignore`).

### 4.4 Buat tabel & isi data awal
```bash
npm run db:migrate   # membuat semua tabel (prisma migrate deploy)
npm run db:seed      # mengisi tenda, galeri, jam buka, info usaha, akun admin
```
(Alternatif tanpa file migrasi: `npm run db:push`.)

### 4.5 Jalankan
```bash
npm run dev
```
Buka http://localhost:3000 untuk website dan http://localhost:3000/admin untuk dashboard.

---

## 5. Deploy ke Vercel (langkah demi langkah)

1. Pastikan database Supabase sudah dibuat dan **sudah di-migrate + seed** (langkah 4.4 — cukup dari komputer Anda sekali).
2. Masuk ke https://vercel.com dengan akun GitHub.
3. Klik **Add New… → Project** → pilih repo **`revhandaniel6/the-edge-harau-glamping`** → **Import**.
4. Framework terdeteksi otomatis sebagai **Next.js**. Build command sudah diatur di `package.json`:
   `prisma generate && next build` — tidak perlu diubah.
5. Buka bagian **Environment Variables**, tambahkan satu per satu:
   | Nama | Nilai |
   |---|---|
   | `DATABASE_URL` | connection string pooler port 6543 + `?pgbouncer=true&connection_limit=1` |
   | `DIRECT_URL` | connection string port 5432 |
   | `AUTH_SECRET` | string acak (sama seperti di `.env` atau buat baru) |
   | `AUTH_TRUST_HOST` | `true` |
   | `NEXT_PUBLIC_SITE_URL` | alamat website, mis. `https://the-edge-harau-glamping.vercel.app` (tanpa `/` di akhir) |
   | `ADMIN_EMAIL`, `ADMIN_PASSWORD` | opsional di Vercel (hanya dipakai saat seed) |
6. Klik **Deploy**. Tunggu sampai selesai, lalu buka link yang diberikan.
7. Jika nanti punya domain sendiri: Vercel → Project → **Settings → Domains**, lalu ubah `NEXT_PUBLIC_SITE_URL` dan **Redeploy**.
8. Setiap kali ada perubahan yang di-push ke GitHub, Vercel otomatis deploy ulang.

**Jika ada perubahan skema database** di kemudian hari, jalankan `npm run db:migrate` dari komputer Anda (dengan `.env` yang mengarah ke Supabase).

---

## 6. Mengganti password admin

- **Cara mudah:** login → menu **Akun** → isi password lama & baru.
- **Lupa password:** ubah `ADMIN_PASSWORD` di file `.env` (komputer Anda, mengarah ke database Supabase), lalu jalankan:
  ```bash
  npm run admin:reset
  ```

---

## 7. Mengganti foto placeholder dengan foto asli

Semua gambar sekarang adalah ilustrasi SVG sementara bertuliskan "FOTO SEMENTARA".

**Cara A — simpan di project (paling mudah):**
1. Kecilkan foto dulu (lebar ±1600 px, format `.jpg` atau `.webp`, ukuran < 300 KB) — misalnya dengan https://squoosh.app
2. Taruh di folder `public/images/foto/` (mis. `public/images/foto/jenggala-1.jpg`), lalu commit & push ke GitHub.
3. Login admin → **Produk** / **Galeri** → isi URL gambar: `/images/foto/jenggala-1.jpg` dan tulis **teks alt** yang menjelaskan isi foto.

**Cara B — Supabase Storage:** buat bucket publik, upload foto, salin **public URL** (`https://...supabase.co/storage/...`), lalu tempel di kolom URL gambar di admin.

Foto latar Beranda ada di `src/app/(site)/page.tsx` (`/images/placeholder/hero.svg`) dan foto halaman Tentang di `src/app/(site)/tentang/page.tsx` — ganti path-nya dengan foto asli.

> Gunakan foto milik The Edge Harau sendiri atau yang sudah diizinkan pemiliknya.

---

## 8. Perintah yang tersedia

| Perintah | Fungsi |
|---|---|
| `npm run dev` | jalankan mode pengembangan |
| `npm run build` | build produksi (`prisma generate && next build`) |
| `npm start` | jalankan hasil build |
| `npm run lint` | cek kode |
| `npm run db:migrate` | terapkan migrasi ke database |
| `npm run db:push` | sinkronkan skema tanpa migrasi |
| `npm run db:seed` | isi data awal |
| `npm run admin:reset` | reset password admin dari `.env` |

---

## 9. Masalah yang sering terjadi

- **`Can't reach database server`** → cek `DATABASE_URL`/`DIRECT_URL` dan password; pastikan project Supabase tidak sedang di-pause.
- **`prepared statement "s0" already exists`** → `DATABASE_URL` belum memakai `?pgbouncer=true`.
- **Login admin gagal terus** → pastikan sudah `npm run db:seed` dengan `ADMIN_EMAIL`/`ADMIN_PASSWORD` terisi, atau jalankan `npm run admin:reset`. Setelah 8 kali salah, tunggu 15 menit.
- **Error `MissingSecret` / `UntrustedHost`** → isi `AUTH_SECRET` dan `AUTH_TRUST_HOST=true` di Vercel, lalu Redeploy.
- **Link di sitemap masih `localhost`** → isi `NEXT_PUBLIC_SITE_URL` di Vercel lalu Redeploy.
