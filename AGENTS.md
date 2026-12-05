# AGENTS.md — Panduan Kerja Agent

Dokumen ini adalah kontrak kerja untuk semua AI coding agent di repo `template-invitation`. Baca sebelum mengubah kode. Aturan di sini mengikat; jangan mengubah pola yang sudah ada tanpa alasan kuat dan konfirmasi dari user.

## 1. Ringkasan Proyek

Aplikasi undangan pernikahan digital berbasis Next.js App Router. Satu repo berisi beberapa varian template undangan, halaman landing marketing, dan route dinamis yang datanya diambil dari Firestore berdasarkan `slug`/`subslug`.

- Bahasa UI dan konten: Indonesia.
- Fokus utama: tampilan mobile-first, animasi halus, aset ornamen/pernikahan, dan integrasi data undangan.
- Tidak ada test runner terpasang. Verifikasi dilakukan lewat ESLint, TypeScript, build, dan pengecekan manual di browser.

## 2. Tech Stack

| Area | Teknologi | Catatan |
| --- | --- | --- |
| Framework | Next.js `15.5.7` | App Router, dev/build memakai `--turbopack` |
| UI runtime | React `19.1.0`, React DOM `19.1.0` | Client components memakai `"use client"` |
| Bahasa | TypeScript `^5` | `strict: true`, module resolution `bundler` |
| Styling | Tailwind CSS `^4` + `@tailwindcss/postcss` | CSS-first, tanpa `tailwind.config.*` |
| Animasi | `motion` `^12.23.24` | Impor baru: `motion/react`. Sebagian kode lama memakai `framer-motion` (tersedia transitif) |
| Carousel | `swiper` `^12.1.3` | Beberapa section mengimpor `swiper/css` |
| Ikon | `@phosphor-icons/react` `^2.1.10`, `lucide-react` `^0.545.0` | Nama paket di `package.json`: `lucide-react` |
| Tanggal | `dayjs` `^1.11.20` | Format tanggal undangan |
| Backend/data | `firebase` `^12.4.0`, `firebase-admin` `^13.9.0` | Client Firestore + admin Firestore |
| Lint | ESLint `^9`, `eslint-config-next` | Flat config `eslint.config.mjs` |
| Package manager | Bun (`bun.lock`) dan npm (`package-lock.json`) | Pilih satu secara konsisten; lockfile lain jangan dihapus |

Catatan penting: `next.config.ts` saat ini mengabaikan error TypeScript dan ESLint saat build. Jangan mengandalkan `next build` sebagai bukti kode bersih; jalankan `tsc` dan ESLint secara eksplisit.

## 3. Struktur Direktori

```text
.
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx              # Root layout + metadata global
│  │  ├─ globals.css             # Tailwind v4 + @theme + font + utility global
│  │  ├─ page.tsx                # Halaman landing marketing
│  │  ├─ not-found.tsx
│  │  ├─ [slug]/[subslug]/       # Route undangan dinamis (data Firestore)
│  │  │  ├─ page.tsx             # Router template berdasarkan template_id
│  │  │  ├─ layout.tsx           # generateMetadata dinamis
│  │  │  ├─ PeachLove.tsx        # Wrapper template ID 1
│  │  │  ├─ GreenFlag.tsx        # Wrapper template ID 2
│  │  │  ├─ B&W.tsx              # Wrapper template ID 3
│  │  │  ├─ BlueSky.tsx          # Wrapper template ID 4
│  │  │  ├─ BumiRenjana.tsx      # Wrapper template ID 5
│  │  │  └─ content.json         # Copy lokal untuk sebagian section
│  │  ├─ peach-love/             # Demo/preview template Peach Love
│  │  ├─ green-flag/             # Demo/preview template Green Flag
│  │  ├─ b&w/                    # Demo/preview template B&W
│  │  ├─ blue-sky/               # Demo/preview template Blue Sky
│  │  ├─ bumi-renjana/           # Demo/preview template Bumi Renjana
│  │  ├─ javanera/               # Demo/preview template Javanera
│  │  └─ template-3/             # Placeholder, belum menjadi template utuh
│  ├─ components/
│  │  ├─ landing/                # Navbar, footer, card, section1-5 landing
│  │  ├─ javanera/               # Template Javanera + primitive bersama
│  │  ├─ peach-love/             # Komponen demo Peach Love
│  │  ├─ peach-love-prod/        # Komponen produksi Peach Love (data dinamis)
│  │  ├─ green-flag/ + green-flag-prod/
│  │  ├─ b&w/ + b&w-prod/
│  │  ├─ blue-sky/ + blue-sky-prod/
│  │  └─ bumi-renjana/ + bumi-renjana-prod/
│  ├─ service/
│  │  ├─ checkUrl.ts             # Server: ambil data undangan via Firestore Admin
│  │  ├─ firebase.js             # Client Firebase
│  │  └─ firebase-admin.ts       # Admin Firebase
│  └─ utils/
│     └─ smoothScroll.ts         # Smooth scroll manual
├─ public/
│  ├─ <template>/                # Aset gambar, SVG, ornamen per template
│  ├─ fonts/                     # Corsiva, Adelia
│  ├─ music/                     # Audio undangan
│  └─ file.svg, globe.svg, ...   # Aset bawaan Next.js
├─ next.config.ts
├─ postcss.config.mjs
├─ eslint.config.mjs
├─ tsconfig.json
└─ package.json
```

### Peta Route

| Route | Jenis | Sumber Data |
| --- | --- | --- |
| `/` | Landing marketing | Statis, komponen `src/components/landing` |
| `/peach-love` | Demo template | `src/app/peach-love/content.json` |
| `/green-flag` | Demo template | `src/app/green-flag/content.json` |
| `/b&w` | Demo template | Statis/komponen demo |
| `/blue-sky` | Demo template | `src/app/blue-sky/content.json` |
| `/bumi-renjana` | Demo template | `src/app/bumi-renjana/content.json` |
| `/javanera` | Demo template | Statis/komponen demo |
| `/template-3` | Placeholder | Belum dipakai |
| `/[slug]/[subslug]` | Undangan dinamis | Firestore via `CheckUrl` |

Pemetaan `template_id` di `src/app/[slug]/[subslug]/page.tsx`:

| `template_id` | Wrapper | Komponen produksi |
| --- | --- | --- |
| `"1"` | `PeachLoveProd` | `src/components/peach-love-prod` |
| `"2"` | `GreenFlagProd` | `src/components/green-flag-prod` |
| `"3"` | `BandWProd` | `src/components/b&w-prod` |
| `"4"` | `BlueSkyProd` | `src/components/blue-sky-prod` |
| `"5"` | `BumiRenjanaProd` | `src/components/bumi-renjana-prod` |

## 4. Konvensi File dan Komponen

- Route dan folder template memakai `kebab-case`. Karakter `&` pada `b&w`/`b&w-prod` memang disengaja; jangan mengganti nama folder atau route.
- Setiap template punya dua varian:
  - `src/components/<template>` = komponen demo/preview, dipakai route statis dan data lokal.
  - `src/components/<template>-prod` = komponen produksi, dipakai route dinamis `[slug]/[subslug]` dengan data Firestore.
- Section memakai nama `section1.tsx`, `section2.tsx`, dst. Angka harus konsisten dengan key `section1`, `section2`, ... pada `content.json`.
- Subkomponen reusable diletakkan di `src/components/<template>/components/` atau `src/components/<template>-prod/components/`.
- Nama subkomponen yang sudah ada cukup beragam (`button.tsx`, `countdown_timer.tsx`, `debit-card.tsx`, `debit_card.tsx`, `fade_in_section.tsx`, `menuFloat.tsx`, `menu_float.tsx`, `popUp.tsx`, `image-with-skeleton.tsx`). Ikuti gaya folder lokal; jangan melakukan rename massal.
- Komponen wajib memakai `export default function NamaKomponen(...)`. Pengecualian lama seperti `React.FC` pada `button.tsx` boleh dipertahankan.
- Tipe props ditulis eksplisit; jika memakai `interface`, beri nama `NamaKomponenProps`.
- Gunakan `"use client"` hanya untuk komponen yang memakai hook, state, event handler, atau API browser.
- Jangan menambah wrapper route baru tanpa kebutuhan. Wrapper level route memakai PascalCase: `PeachLove.tsx`, `GreenFlag.tsx`, `B&W.tsx`, `BlueSky.tsx`, `BumiRenjana.tsx`.

## 5. State Management dan Alur Data

- Tidak ada Redux, Zustand, Jotai, React Query, atau Context global. Semua state bersifat lokal di komponen.
- Pola state yang dipakai:
  - `useState` untuk buka/tutup undangan, menu, popup, dan status audio.
  - `useRef` untuk elemen audio dan kontrol animasi.
  - `useEffect` untuk autoplay audio, lock `document.body.style.overflow`, event listener, dan cleanup.
  - `useAnimationControls`/variants dari `motion/react` untuk animasi.
- Data mengalir dari server ke client:
  1. Route `src/app/[slug]/[subslug]/page.tsx` memanggil `CheckUrl`.
  2. `CheckUrl` mengambil Firestore collections: `cover`, `acara`, `gallery`, `gift`, `listUndangan`, `couple`, `greeting`, `story`.
  3. Wrapper template meneruskan `data` ke section lewat props.
- Jangan melakukan fetch Firestore langsung dari section presentasional. Fetch data hanya di service/route/wrapper.
- Untuk membaca `slug`/`subslug` di client component, pakai `useParams` dari `next/navigation`; untuk server component, `params` adalah `Promise` (Next.js 15).
- Pola audio: `new Audio(...)`, `useRef`, `useEffect`, cleanup pause/reset, dan tangani autoplay yang diblokir browser.
- Jangan menghapus `"use client"` dari komponen interaktif, dan jangan memindahkan logika browser ke server component.

## 6. Styling System

Tailwind CSS v4 memakai konfigurasi CSS-first:

- Entry point: `src/app/globals.css`.
- Import Tailwind: `@import "tailwindcss";`.
- Token tema didefinisikan di blok `@theme`, bukan di `tailwind.config.js`.
- `postcss.config.mjs` hanya memuat plugin `@tailwindcss/postcss`.
- Font Google diimpor lewat `@import url(...)`; font lokal Corsiva/Adelia lewat `@font-face` dari `public/fonts`.
- `body` memakai `@apply font-quicksand`.

### Token yang tersedia

```css
--font-allura, --font-allison, --font-quicksand, --font-alice,
--font-akatab, --font-corsiva, --font-playfair, --font-benne,
--font-manrope, --font-adelia, --font-ceviche, --font-charmonman,
--font-sarabun

--text-heading1: 32px
--text-heading2: 24px
--text-subheading1: 22px
--text-subheading2: 18px
--text-bodytext1: 16px
--text-bodytext2: 14px
--text-caption: 12px

--color-peach3, --color-peach4
--color-rose1 sampai --color-rose5
--color-neutral-text3, --color-neutral-text4, --color-neutral-text5
--color-border-default
--color-green200, --color-green-primary
--color-success-pressed, --color-success-surface
--color-danger200, --color-danger-surface, --color-danger-presssed
--color-text-body, --color-text-title
--color-blue-background, --color-blue-sky
--color-brown, --color-brown-background
--color-javanera, --color-javanera-accent
```

Token otomatis menghasilkan utility Tailwind:

- `--color-rose1` → `bg-rose1`, `text-rose1`, `border-rose1`
- `--font-alice` → `font-alice`
- `--text-subheading1` → `text-subheading1`
- Opacity memakai slash: `bg-javanera/20`, `text-white/80`.

Aturan styling:

- Gunakan token warna dan font yang sudah ada. Jangan menulis hex baru jika padanannya tersedia.
- Spacing tidak didefinisikan sebagai token tema. Gunakan skala default Tailwind (`gap-4`, `px-6`, `py-10`) dan pola jarak section yang sudah ada.
- Nilai arbitrary boleh untuk kebutuhan layout/desain yang spesifik dan tidak punya token, misalnya `px-[160px]`, `text-[45px]`, `min-h-[100dvh]`. Jangan pakai arbitrary untuk warna/font yang sudah punya token.
- Jika desain baru membutuhkan token yang belum ada, tambahkan token baru secara aditif di `@theme` (`--color-*`, `--font-*`, `--text-*`). Jangan mengubah/menghapus token lama.
- Utility global yang ada: `.animate-spin-slow`, `.shadow`, `.shadow-tab`.
- Responsif mobile-first memakai prefiks `sm:`, `md:`, `lg:`, `xl:`. Pola umum:
  - Undangan: `w-full max-w-md mx-auto`, `px-4 py-10`, dekorasi besar `hidden lg:block`.
  - Landing: `px-6 md:px-16 lg:px-[160px]`, batas teks `max-w-[340px] lg:max-w-[518px]`.
  - Cover fullscreen: `min-h-[100dvh]` atau `h-dvh`, `overflow-hidden`.
- Jangan mengubah `globals.css` secara destruktif karena token dipakai lintas template.
- Jangan membuat `tailwind.config.js` / `tailwind.config.ts`.

## 7. Aset dan Ikon

- Folder aset standar proyek adalah `public/<template>/`. Belum ada `src/assets`; jangan membuatnya kecuali ada keputusan migrasi eksplisit.
- Import aset build-time memakai alias `!`:
  - `import logo from "!/peach-love/Arunara.svg"` → `public/peach-love/Arunara.svg`
  - `import ring from "!/green-flag/ringicon.svg"`
- URL runtime memakai path publik biasa: `/peach-love/PhotoWife.png`, `/music/backsound.mp3`.
- Ikon UI sederhana memakai library yang sudah terpasang:
  - `lucide-react` untuk `Menu`, `X`, `Plus`, `Heart`, `Calendar`, `Gift`, `ChevronRight`, `MapPin`, `Copy`.
  - `@phosphor-icons/react` untuk ikon dengan `size`/`weight`, misalnya `MapPinIcon`, `CaretLeftIcon`, `CaretRightIcon`, `InstagramLogoIcon`, `Clock`.
- Gambar/ornamen kompleks dari desain diekspor ke `public/<template>/` dengan nama deskriptif; jangan menaruh ilustrasi baru langsung di `src/components`.
- Gunakan `next/image` untuk gambar. Isi `width`/`height` atau `fill` + container relatif. Untuk gambar remote, host harus terdaftar di `next.config.ts` (`images.remotePatterns`).
- Jangan mengganti nama aset lama secara massal. Nama yang sudah ada bercampur PascalCase dan kebab-case; ikuti pola folder setempat.
- Jebakan yang diketahui: `src/components/peach-love-prod/section1.tsx` mengimpor `@/assets/peach-love/background.png`, padahal folder `src/assets` tidak ada. Jika menyentuh file itu, perbaiki menjadi aset `public` yang sesuai, misalnya `!/peach-love/background.png`, dan pastikan asetnya benar-benar ada.

## 8. Path Alias

Definisi di `tsconfig.json`:

| Alias | Target | Pemakaian |
| --- | --- | --- |
| `@/*` | `src/*` | Import kode sumber, service, komponen |
| `!/*` | `public/*` | Import aset publik saat build |

Contoh:

```tsx
import Section1 from "@/components/peach-love-prod/section1";
import logo from "!/peach-love/Arunara.svg";
```

Jangan menambah alias baru tanpa kebutuhan. Jangan memakai `@/assets/...` karena target tersebut tidak ada.

## 9. Aturan Wajib

1. Cek komponen reusable sebelum membuat komponen baru. Cari di folder template terkait, folder `components/`, dan primitive bersama `javanera`/`landing`.
2. Jaga paritas demo dan produksi. Jika perubahan UI harus berlaku di route statis dan dinamis, ubah pasangan `<template>` dan `<template>-prod` secara konsisten.
3. Pertahankan signature export dan bentuk props yang sudah dipakai wrapper. Jika props berubah, perbarui semua caller.
4. Gunakan token tema untuk warna, font, dan tipografi. Hindari hardcode nilai visual yang sudah punya token.
5. Gunakan `motion/react` untuk animasi baru. Jangan menambah library animasi lain.
6. Gunakan `next/image`, `next/navigation`, dan App Router sesuai pola yang ada.
7. Tangani loading, error, autoplay audio, dan cleanup event listener seperti pola yang ada.
8. Pertahankan `alt`, `aria-label`, `type="button"`, dan semantic HTML.
9. Jalankan lint dan TypeScript check setelah menulis kode:
   - `npx eslint <file-yang-diubah>`
   - `npx tsc --noEmit`
10. Periksa tampilan di mobile dan desktop, termasuk potensi horizontal overflow dan aset 404.

## 10. Larangan

- Jangan membuat `tailwind.config.js`/`.ts`; konfigurasi tema ada di `globals.css`.
- Jangan membuat folder `src/assets` atau memindahkan aset publik tanpa permintaan eksplisit.
- Jangan mengganti nama route, folder template, atau karakter `&` pada `b&w`.
- Jangan menghapus atau mengganti `AGENTS.md` dan skill proyek tanpa instruksi.
- Jangan menyalin komponen antar-template secara mentah; sesuaikan data, aset, dan token template tujuan.
- Jangan menambah state manager, data fetching library, UI kit, atau animation library baru.
- Jangan melakukan fetch Firestore dari section presentasional.
- Jangan memakai `any` untuk kode baru kecuali mengikuti bentuk data dinamis yang sudah ada. Jangan menambah `eslint-disable` global tanpa alasan.
- Jangan meng-hardcode kredensial, API key, atau isi `.env`.
- Jangan mengubah metadata global/SEO tanpa kebutuhan yang jelas.
- Jangan merombak `globals.css` atau melakukan rename/format massal yang tidak terkait tugas.
- Jangan mengandalkan `next build` yang mengabaikan error TypeScript/ESLint.

## 11. Perintah

Gunakan salah satu package manager secara konsisten. Repo menyimpan `bun.lock` dan `package-lock.json`.

```bash
# Install
bun install
# atau
npm install

# Dev server (Next.js + Turbopack)
bun run dev
# atau
npm run dev

# Lint seluruh proyek
bun run lint
# atau
npm run lint

# Lint file tertentu
npx eslint src/components/peach-love-prod/section1.tsx

# Type check manual (wajib, karena build mengabaikan error TS)
npx tsc --noEmit

# Build produksi
bun run build
# atau
npm run build

# Jalankan hasil build
bun run start
# atau
npm start
```

Dev server default: `http://localhost:3000`.

## 12. Checklist Sebelum Selesai

- [ ] Komponen reusable sudah dicek dan tidak ada duplikasi.
- [ ] Perubahan konsisten dengan pola template terkait.
- [ ] Warna, font, dan tipografi memakai token yang tersedia.
- [ ] Aset baru berada di `public/<template>/` dan dapat di-resolve.
- [ ] Ikon sederhana memakai `lucide-react` atau `@phosphor-icons/react`.
- [ ] Layout responsif dari mobile sampai desktop.
- [ ] `npx eslint` pada file yang diubah tidak menambah error baru.
- [ ] `npx tsc --noEmit` tidak menambah error baru.
- [ ] Route terkait berhasil dirender dan tidak ada aset 404/console error.
- [ ] Tidak ada perubahan yang tidak terkait tugas.