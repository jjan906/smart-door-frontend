# Smart Door Lock - Frontend

Dashboard monitoring real-time untuk sistem Smart Door Lock IoT. Dibungkus dalam Next.js, mengambil data dari Backend Go via REST API (arsitektur Backend-Centric).

## Struktur

```
├── public/
│   └── dashboard.html    # Dashboard utama (vanilla JS, fetch ke Backend API)
├── src/app/
│   ├── layout.js          # Root layout Next.js
│   └── page.js             # Halaman utama, embed dashboard.html via iframe
└── package.json
```

## Kenapa iframe?

`dashboard.html` adalah aplikasi vanilla JS lengkap (HTML/CSS/JS) dengan chart, animasi, dan manipulasi DOM langsung. Untuk menghindari konflik antara vanilla JS dan React rendering lifecycle, file ini disajikan sebagai static asset di `public/` dan di-embed penuh layar via iframe di halaman Next.js.

## Menjalankan Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`

## Konfigurasi Backend

Saat dashboard terbuka, isi field **Backend URL** dengan URL backend Go yang sudah dideploy (contoh: `https://smart-door-backend-production.up.railway.app`), lalu klik **Mulai Monitoring**.

## Deploy

Frontend ini bisa dideploy gratis ke Vercel (platform resmi Next.js):

1. Push ke GitHub
2. Buka vercel.com → New Project → Import repo ini
3. Deploy otomatis terdeteksi sebagai Next.js project
