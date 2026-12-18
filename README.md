# Portofolio — Adrian Havis Yandisa

Website portofolio pribadi Adrian Havis Yandisa, Full-Stack Developer.
Dibangun dengan **Vite + React** (JavaScript, CSS murni, tanpa backend, tanpa database, tanpa layanan berbayar, dan tanpa library animasi).

- Bahasa default: **Indonesia** (`id`) → dapat diganti ke **English** (`en`) tanpa reload.
- Tema default: **light** → dapat diganti ke **dark**.
- Kedua preferensi disimpan di `localStorage` (`adrian-lang`, `adrian-theme`).

## Menjalankan proyek

Butuh Node.js 20+ (diuji pada Node 22).

```bash
npm install        # pasang dependensi
npm run dev        # server pengembangan → http://localhost:5173
npm run build      # build produksi → folder dist/
npm run preview    # pratinjau hasil build → http://localhost:4173
```

`dist/` adalah situs statis dan bisa di-deploy ke GitHub Pages, Netlify, Vercel, Cloudflare Pages, atau hosting statis lain tanpa konfigurasi tambahan.

## Struktur folder

```
.
├── index.html                 # Dokumen HTML, meta SEO/OG, pre-paint tema
├── vite.config.js             # Plugin penyalin data/ → dist/data
├── package.json
├── app/
│   ├── main.jsx               # Titik masuk React
│   ├── App.jsx                # State intro, tema, bahasa, struktur halaman
│   ├── assets/fonts/          # Font self-hosted + lisensi OFL
│   ├── components/            # Header, Intro, AmbientGradient, ProjectCard, Lightbox, dll.
│   ├── sections/              # Hero, About, TechStack, Projects, Experience, Certificates, Contact, Footer
│   ├── hooks/                 # useTheme, useLanguage, useReducedMotion, useReveal, useParallax, useActiveSection
│   ├── data/                  # Konten ID/EN, daftar proyek & sertifikat, profil situs
│   └── styles/                # Token desain + CSS per bagian
├── data/                      # Aset asli (tidak diubah): foto, logo, 5 sertifikat
├── dist/                      # Hasil build (dihasilkan oleh npm run build)
└── README.md
```

## Aset lokal

Semua aset berasal dari folder `data/` dan tidak diubah, dipindah, atau diganti nama:

| Aset | Dipakai untuk |
| --- | --- |
| `data/foto/Yan.PNG` (1080×1920) | Foto Hero dengan proporsi 9:16, `og:image` |
| `data/logo/adrian-logo.svg` | Logo intro, logo header/footer, favicon |
| `data/sertifikat/sertifikat-magang-UNP-gedung_bagojong.jpeg` | Sertifikat PKL SMK Nusatama Padang × UNP (ditampilkan diputar 90° lewat CSS karena foto aslinya miring) |
| `data/sertifikat/Sertifikat-java-Sololearn.jpeg` | Sertifikat Introduction to Java — Sololearn |
| `data/sertifikat/secata.jpg` | Sertifikat Secata BINTALFISDIS Politeknik Negeri Padang |
| `data/sertifikat/member-imphnen.png` | Sertifikat Member Resmi IMPHNEN |
| `data/sertifikat/bps_kabupaten-pelalawan.jpg` | Sertifikat Penghargaan BPS Kabupaten Pelalawan |

Saat build, `vite.config.js` menyalin `data/` ke `dist/data/` sehingga seluruh URL `/data/...` tetap berfungsi di hasil produksi. Font (Archivo & Instrument Serif) di-host sendiri di `app/assets/fonts/` beserta lisensi OFL-nya.

## Sebelum deploy ke domain sendiri

1. **URL absolut untuk Open Graph.** `og:image` dan `twitter:image` masih berupa path relatif (`/assets/Yan-....PNG` di hasil build). Ganti menjadi URL absolut, mis. `https://domainkamu.com/assets/...`, di `index.html` (dan di `app/hooks/useLanguage.js` bila diperbarui saat ganti bahasa) agar pratinjau tautan di media sosial terbaca.
2. **Subpath hosting.** Semua path aset memakai root (`/data/...`, `/assets/...`). Jika situs ditempatkan di subfolder (mis. `username.github.io/portofolio/`), set `base: '/portofolio/'` di `vite.config.js`, lalu sesuaikan path `/data/...` di `app/data/` dan `index.html`. Untuk domain root atau `username.github.io`, tidak perlu diubah.
3. **Ganti host.** Tidak ada skrip eksternal, CDN, atau layanan pihak ketiga; seluruh berkas disajikan dari `dist/`.

## Aksesibilitas & animasi

- Intro layar penuh memutar logo setiap halaman dimuat (±2,5 detik), dapat dilewati lewat tombol **Lewati Intro / Skip Intro** atau tombol `Esc`, dan otomatis dilewati bila `prefers-reduced-motion: reduce` aktif.
- Semua animasi memakai CSS keyframes/transition dan React; tidak ada canvas/WebGL, kursor kustom, atau library animasi.
- Parallax hanya aktif di layar ≥1024px dengan pointer presisi; cahaya gradien pengikut kursor nonaktif di perangkat sentuh dan saat reduced motion.
- Lightbox sertifikat memakai `<dialog>` native: `Esc`/tombol tutup/klik latar menutup, `←`/`→` berpindah sertifikat, fokus dikembalikan ke kartu asal.
- Navigasi keyboard, `focus-visible`, skip link, ARIA, dan atribut `inert` pada intro/menu seluler/dialog sudah diterapkan.

## Catatan konten

- Proyek hanya menautkan repositori nyata yang bisa diverifikasi: `https://github.com/adrnhvis/duitku`. Pratinjau proyek adalah ilustrasi CSS berlabel "Project Preview", bukan tangkapan layar.
- Pengalaman kerja yang dicantumkan hanya penjual Sate Padang (wiraswasta paruh waktu) dan disajikan apa adanya, bukan pengalaman rekayasa perangkat lunak.
- Data sertifikat (tanggal, penerbit, nomor) dikutip dari gambar sertifikat asli.
