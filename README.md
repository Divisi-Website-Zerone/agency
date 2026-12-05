# Agency Creative — Next.js

Port 1:1 dari preview Agency Creative (artifact `chronotask-agency`) ke Next.js.
Tidak ada section, teks, harga, warna, ukuran, atau animasi yang diubah,
dikurangi, atau ditambah. Source of truth: file export
`~/workspace/your_files/chronotask-agency/chronotask-agency.html`.

## Stack

- Next.js 16.5.0 (App Router, Turbopack), React 19.3.1, TypeScript
- Tailwind CSS 4.3.3 (terpasang & terkonfigurasi)
- Font DM Sans + Caveat (Google Fonts, seperti di preview)
- Lenis 1.1.18 smooth scroll (CDN, seperti di preview)

## Struktur

```
chronotask-agency-nextjs/
├── app/
│   ├── layout.tsx      # <html lang="id">, metadata, font Google Fonts,
│   │                   # Lenis via next/script (beforeInteractive)
│   ├── page.tsx        # Seluruh halaman (JSX hasil konversi setia dari
│   │                   # HTML export: hero, Keunggulan, Layanan bento,
│   │                   # Teknologi marquee, Portfolio 6 card, Paket,
│   │                   # CTA konsultasi, footer)
│   └── globals.css     # CSS verbatim dari export (lihat catatan di bawah)
├── lib/
│   └── agency-scripts.js  # Script klien verbatim dari export: render paket,
│                          # timer dashboard, marquee, parallax hero,
│                          # zoom card Keunggulan, floating nav, menu mobile,
│                          # form konsultasi, init Lenis
├── public/
│   └── portfolio-*.png    # 6 gambar portfolio (diekstrak dari export,
│                          # bukan placeholder): omniagent, sodara, cargowave,
│                          # twinkle, pleo, bigpay
├── next.config.ts
├── tsconfig.json
└── package.json
```

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build produksi (lolos, lihat di bawah)
npm start       # jalankan hasil build
```

Hasil `npm run build` (5 Des 2026): `✓ Compiled successfully`,
TypeScript lolos, route `/` static prerendered.

## Catatan porting (penting — jangan diubah sembarangan)

1. **Tailwind preflight sengaja TIDAK diimpor.** `globals.css` hanya
   mengimpor `tailwindcss/theme.css` + `tailwindcss/utilities.css`.
   Preflight memaksa `html { line-height: 1.5 }` sementara desain export
   mengandalkan `line-height: normal` — saat preflight aktif, semua section
   mengembang ~1% (total halaman +63px desktop / +173px mobile).
   Setelah preflight dimatikan, tinggi semua section identik dengan preview.
2. **Script klien dimuat lewat `useEffect` + dynamic import** di
   `app/page.tsx`, bukan `next/script afterInteractive`. Memuatnya lebih
   awal menyebabkan React hydration error #418 yang menghapus kartu paket
   hasil render script.
3. **Spasi di JSX dipertahankan eksplisit** (`{' '}`) di sebelah elemen
   inline — JSX memangkas spasi di ujung baris teks (mis. `</b> Desainer`,
   `Selamat pagi, <span>Partner</span>`, `&nbsp;&nbsp;`).
4. Konverter yang dipakai ada di
   `~/workspace/chronotask-agency-nextjs-src/convert.py` (beserta aset dan
   script verifikasi di `verify/`).

## Verifikasi (5 Des 2026, dibanding export preview)

- `npm run build` lolos tanpa error.
- Tinggi semua section identik persis (desktop & mobile 390px):
  header 88, hero 812/1524, Keunggulan, Layanan, Teknologi, Portfolio,
  Paket, CTA, footer — total halaman 8328px desktop / 14927px mobile.
- `innerText` halaman identik 0 baris berbeda (desktop & mobile).
- Pixel-diff screenshot (reduced-motion, posisi scroll sama): 0,00% di
  10 dari 12 titik cek; 0,01–0,02% di 2 titik mobile (artefak timing
  capture: transisi pill nav / anti-aliasing, bukan selisih layout).
- Interaktif terverifikasi: timer pause/resume, marquee bergerak
  (atas ke kanan, bawah ke kiri), floating nav muncul + highlight aktif,
  form konsultasi (email salah & benar), burger menu mobile buka/tutup,
  anchor scroll ke #paket.
- **Belum terverifikasi di sandbox ini:** Google Fonts (DM Sans/Caveat)
  dan Lenis CDN gagal dimuat headless browser sandbox
  (`ERR_TUNNEL_CONNECTION_FAILED`) — keduanya gagal dengan cara yang sama
  di preview maupun di Next.js, dan `curl` dari shell berhasil (HTTP 200).
  Di browser normal keduanya dimuat; fallback-nya (scroll bawaan &
  system-ui) sudah teruji bekerja. Perlu cek sekali di browser sungguhan.
- Tidak di-deploy ke mana pun; preview artifact tidak diubah.
