---
name: figma-slicing
description: Workflow slicing desain Figma menjadi komponen dan halaman pada proyek template-invitation (Next.js App Router + Tailwind CSS v4). Gunakan saat mengimplementasikan desain Figma, menambah section, memindahkan mockup ke kode, atau merapikan UI per template.
---

# Figma Slicing — template-invitation

Skill ini khusus untuk menerjemahkan desain Figma menjadi kode yang konsisten dengan arsitektur `template-invitation`. Wajib baca `AGENTS.md` di root proyek sebelum memakai skill ini.

## Kapan dipakai

- User memberikan link, screenshot, export, atau deskripsi node Figma.
- User meminta slicing desain baru untuk landing page atau salah satu template undangan.
- User meminta perubahan UI pada section yang sudah ada.
- User meminta komponen baru yang terlihat di desain.

## Prinsip wajib (non-negotiable)

1. **Cek komponen reusable sebelum membuat komponen baru.** Jangan menduplikasi `button`, `countdown_timer`, `debit-card`, `fade_in_section`, `popUp`, `menuFloat`, `reveal`, `bottom_sheet`, `event_card`, `couple_profile`, `pattern_bg`, `section_heading`, atau `image-with-skeleton`.
2. **Gunakan token tema.** Warna, font, dan tipografi wajib memakai variabel dari `src/app/globals.css` (`@theme`). Hindari hardcode hex/font jika token tersedia. Spacing memakai skala Tailwind dan pola jarak section yang ada.
3. **Aset kompleks masuk folder aset.** Foto, background, tekstur, ornamen, ilustrasi, dan logo brand diekspor ke `public/<template>/`. Ikon UI sederhana wajib memakai `lucide-react` atau `@phosphor-icons/react` yang sudah ada di `package.json`.
4. **Layout responsif proporsional.** Bangun mobile-first, lalu naik ke tablet dan desktop. Jangan memakai tinggi tetap yang memotong konten di layar kecil.
5. **Cek error setelah menulis kode.** Jalankan ESLint dan TypeScript check. Perbaiki error yang muncul, lalu cek tampilan dan aset di browser.

## Alur kerja

### 0. Baca konteks target

Sebelum menulis kode, baca:

- `AGENTS.md`
- `src/app/globals.css` (token warna, font, text size)
- `package.json` (dependensi dan script)
- File route wrapper dan section di template target
- Minimal satu section lain di template yang sama sebagai acuan gaya

Tentukan target desain:

| Desain untuk | Folder demo | Folder produksi | Route wrapper |
| --- | --- | --- | --- |
| Landing marketing | `src/components/landing` | - | `src/app/page.tsx` |
| Peach Love | `src/components/peach-love` | `src/components/peach-love-prod` | `src/app/[slug]/[subslug]/PeachLove.tsx` (`template_id` 1) |
| Green Flag | `src/components/green-flag` | `src/components/green-flag-prod` | `src/app/[slug]/[subslug]/GreenFlag.tsx` (`template_id` 2) |
| B&W | `src/components/b&w` | `src/components/b&w-prod` | `src/app/[slug]/[subslug]/B&W.tsx` (`template_id` 3) |
| Blue Sky | `src/components/blue-sky` | `src/components/blue-sky-prod` | `src/app/[slug]/[subslug]/BlueSky.tsx` (`template_id` 4) |
| Bumi Renjana | `src/components/bumi-renjana` | `src/components/bumi-renjana-prod` | `src/app/[slug]/[subslug]/BumiRenjana.tsx` (`template_id` 5) |
| Javanera | `src/components/javanera` | - | `src/app/javanera/page.tsx` |

Aturan target:

- Desain baru untuk template yang sudah ada masuk ke folder template tersebut. Jangan membuat template baru kecuali user meminta eksplisit.
- Jika desain harus tampil di route statis/demo, ubah folder non-`-prod`.
- Jika desain harus tampil di undangan dinamis, ubah folder `-prod`.
- Jika perubahan harus berlaku di keduanya, ubah keduanya secara konsisten dan verifikasi masing-masing route.
- Jangan mencampur komponen antar-template. Primitive bersama yang boleh dipakai lintas template hanya yang ada di `src/components/javanera/components` dan `src/components/landing/components`.

### 1. Audit komponen reusable

Lakukan pencarian sebelum membuat file baru:

```bash
# Daftar file komponen di template target
Get-ChildItem src/components/<template> -Recurse -Filter *.tsx

# Cari komponen atau props yang mirip
rg -n "interface .*Props|export default function|function Button|CountdownTimer|EventCard" src/components/<template>
```

Checklist audit:

- Apakah section dengan angka yang sama sudah ada?
- Apakah komponen yang dibutuhkan sudah ada di `src/components/<template>/components`?
- Apakah primitive serupa ada di `src/components/javanera/components`?
- Apakah prop yang ada bisa diperluas dengan `className`, `variant`, atau `data` tanpa memecah caller?
- Apakah gaya visualnya bisa dicapai dengan utility Tailwind tanpa komponen baru?

Keputusan:

1. Ada komponen cocok, dan kebutuhan masih dalam variasi props → pakai komponen itu.
2. Ada komponen cocok, tetapi butuh variasi visual → tambah prop/varian secara aditif, jangan fork.
3. Tidak ada yang cocok → buat komponen baru di folder `components/` template target.
4. Komponen baru dipakai lintas template → diskusikan dulu; jangan langsung menaruhnya di `javanera` atau `landing`.

Jangan menyalin komponen dari template lain lalu mengubah sebagian. Sesuaikan data, aset, dan token template tujuan.

### 2. Petakan token Figma ke token proyek

Buka `src/app/globals.css` dan buat pemetaan sebelum menulis markup:

| Figma | CSS variable proyek | Utility |
| --- | --- | --- |
| Rose / primary | `--color-rose1` | `text-rose1`, `bg-rose1`, `border-rose1` |
| Rose soft | `--color-rose2`, `--color-rose3`, `--color-rose4` | `bg-rose2`, `text-rose3`, dst. |
| Body text | `--color-text-body` | `text-text-body` |
| Title text | `--color-text-title` | `text-text-title` |
| Green primary | `--color-green-primary` | `text-green-primary` |
| Javanera brown | `--color-javanera`, `--color-javanera-accent` | `bg-javanera`, `text-javanera-accent` |
| Font heading | `--font-playfair`, `--font-alice`, `--font-allura` | `font-playfair`, `font-alice`, `font-allura` |
| Font body | `--font-quicksand`, `--font-akatab`, `--font-sarabun` | `font-quicksand`, `font-akatab` |
| Text heading | `--text-heading1`, `--text-heading2` | `text-heading1`, `text-heading2` |
| Text subheading | `--text-subheading1`, `--text-subheading2` | `text-subheading1`, `text-subheading2` |
| Body text | `--text-bodytext1`, `--text-bodytext2` | `text-bodytext1`, `text-bodytext2` |

Aturan token:

- Pakai utility token, bukan hex: `bg-rose1`, bukan `bg-[#9E354A]`.
- Opacity memakai slash: `bg-javanera/20`, `text-white/80`.
- Jika warna desain tidak punya token terdekat, tambahkan token baru secara aditif di `@theme`:

```css
@theme {
  --color-sage: #7A8B6F;
}
```

  Lalu pakai `bg-sage`. Jangan mengubah atau menghapus token lama.
- Jangan membuat `tailwind.config.js`/`.ts`. Tailwind v4 di proyek ini CSS-first.
- Spacing tidak punya token tema. Pakai skala Tailwind (`gap-4`, `px-6`, `py-10`) dan pola section existing. Nilai arbitrary boleh untuk layout spesifik (`px-[160px]`, `min-h-[100dvh]`), bukan untuk warna/font yang sudah punya token.
- Ukuran teks token bersifat tetap. Jika desain butuh ukuran responsif, mulai dari token terdekat lalu tambah breakpoint: `text-heading1 lg:text-[64px]`.
- Jangan memakai `style={{ color: ... }}` atau inline CSS untuk hal yang bisa dicapai utility.

Contoh benar:

```tsx
<p className="text-heading1 font-playfair text-rose1">
  Undangan Pernikahan
</p>
```

Contoh salah:

```tsx
<p style={{ color: "#9E354A", fontFamily: "Playfair Display", fontSize: 32 }}>
  Undangan Pernikahan
</p>
```

### 3. Ekspor dan simpan aset

Klasifikasikan aset dari Figma:

| Jenis aset | Tempat | Format |
| --- | --- | --- |
| Foto pengantin, galeri | `public/<template>/` | PNG/WebP, ukuran sesuai tampilan |
| Background, tekstur, ornamen kompleks | `public/<template>/` | PNG/WebP/SVG |
| Logo brand, ornamen vektor | `public/<template>/` | SVG |
| Ikon UI sederhana (menu, X, plus, heart, calendar, gift, chevron, map pin, copy, caret) | Library ikon | Komponen React |
| Audio | `public/music/` | MP3/WAV |

Aturan aset:

- Jangan membuat `src/assets`. Folder aset standar proyek adalah `public/<template>/`.
- Jangan membuat SVG manual untuk ikon yang sudah tersedia di `lucide-react` atau `@phosphor-icons/react`.
- Nama file deskriptif dan konsisten dengan folder setempat. Foto yang sudah ada memakai PascalCase (`PhotoWife.png`, `PhotoHusband.png`); ornamen memakai kebab-case (`ringicon.svg`, `bg-section1.png`). Ikuti pola folder target, jangan rename aset lama.
- Hindari spasi dan karakter non-ASCII pada nama file baru.
- Kompres gambar sebelum disimpan. Gunakan SVG untuk ilustrasi vektor, WebP/PNG untuk raster.
- Import aset build-time memakai alias `!`:

```tsx
import logo from "!/peach-love/Arunara.svg";
import background from "!/peach-love/background.png";

<Image src={logo} alt="Arunara" width={175} height={32} />
```

- URL runtime memakai path publik biasa:

```tsx
<Image src="/peach-love/PhotoWife.png" alt="Pengantin" width={261} height={328} />
```

- Untuk gambar remote, tambahkan host ke `images.remotePatterns` di `next.config.ts`. Host yang sudah diizinkan: `https://cloud2.faldirmdhn.my.id/s3-undig/**`.
- Jangan memakai `@/assets/...`. Folder itu tidak ada. Jika menemukan impor seperti itu di file yang disentuh, perbaiki ke `!/<template>/...` dan pastikan asetnya ada.

Ikon UI:

```tsx
import { ChevronRight, Menu, X, Plus, Heart, Calendar, Gift, MapPin, Copy } from "lucide-react";
import { MapPinIcon, CaretLeftIcon, CaretRightIcon, InstagramLogoIcon, Clock } from "@phosphor-icons/react";
```

Gunakan `size`/`weight` pada ikon Phosphor dan `className`/`size` pada Lucide, konsisten dengan section sekitar.

### 4. Bangun layout responsif

Prinsip:

- Mobile-first. Base style untuk 360–390px, lalu `sm:` 640px, `md:` 768px, `lg:` 1024px, `xl:` 1280px.
- Jangan memakai `width`/`height` fixed untuk kontainer utama. Gunakan `w-full`, `max-w-*`, `aspect-*`, dan `h-auto`.
- Jangan memakai tinggi tetap yang memotong konten. Untuk cover fullscreen gunakan `min-h-[100dvh]` atau `h-dvh`.
- Dekorasi besar disembunyikan di mobile: `hidden lg:block`, `hidden md:flex`.
- Grid mulai satu kolom: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.
- Jarak vertikal section mengikuti pola existing: `py-10 md:py-16`, `gap-6 lg:gap-12`.
- Padding horizontal undangan: `px-4 md:px-6`; landing: `px-6 md:px-16 lg:px-[160px]`.
- Batas lebar konten undangan: `w-full max-w-md mx-auto`. Landing: `max-w-[340px] lg:max-w-[518px]`.
- Teks panjang pakai `max-w-*`, `leading-relaxed`, dan hindari `text-nowrap` di mobile.
- Gambar fullscreen pakai `fill` + parent `relative`; gambar konten pakai `width`/`height` + `w-full h-auto`.
- Pastikan tidak ada horizontal overflow, terutama dari ornamen absolut dan teks panjang.
- Periksa safe area untuk bottom sheet/menu melayang: `pb-[env(safe-area-inset-bottom)]` bila perlu.

Pola yang sudah ada dan wajib diikuti sesuai template:

- Cover undangan: `relative w-full min-h-[100dvh] overflow-hidden`, lapisan background + overlay + konten `relative z-20`.
- Section undangan: `px-4 py-10 w-full bg-white relative overflow-hidden`.
- Landing hero: `relative w-full min-h-screen`, konten `px-6 lg:px-[160px]`.
- Menu melayang: `fixed bottom-10 right-6 z-30`.
- Bottom sheet: portal ke `document.body`, `fixed inset-0`, panel `max-w-md max-h-[90dvh] overflow-auto`.

Uji minimal di 360px, 768px, 1024px, dan 1440px.

### 5. Implementasikan komponen

Konvensi komponen:

- Default export function, bukan class.
- Props eksplisit; jika `interface`, beri nama `NamaKomponenProps`.
- `"use client"` hanya jika memakai hook, state, event handler, atau API browser.
- Section baru: `sectionN.tsx`, dengan N adalah nomor berikutnya yang tersedia dan belum dipakai. Jangan menomori ulang section lama.
- Subkomponen reusable baru: `src/components/<template>/components/<nama>.tsx`. Ikuti gaya nama folder lokal.
- Jangan fetch data di section. Data diterima lewat props dari wrapper.
- Jangan menambah state global, Redux, Zustand, atau data fetching library.
- Animasi memakai `motion/react` (`motion`, `AnimatePresence`, `useInView`, `useAnimationControls`). Jangan menambah library animasi baru.
- Variabel animasi pakai pola existing: `container`, `fadeUp`, `scaleIn`, `viewport={{ once: true, amount: 0.3 }}`, easing `easeOut` atau `[0.22, 1, 0.36, 1]`.
- Jaga aksesibilitas: `alt` deskriptif, `aria-label` pada tombol ikon, `type="button"` pada tombol non-submit.

Kerangka section:

```tsx
"use client";

import Image from "next/image";
import { motion, Variants } from "motion/react";
import Tombol from "./components/button";

type SectionXProps = {
  data: any;
  onOpen?: () => void;
};

export default function SectionX({ data, onOpen }: SectionXProps) {
  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.3 } },
  };

  return (
    <motion.section
      className="relative w-full px-4 py-10 bg-white overflow-hidden"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* konten */}
    </motion.section>
  );
}
```

Integrasi:

- Tambahkan import dan render section di wrapper route yang sesuai.
- Untuk route dinamis, wrapper ada di `src/app/[slug]/[subslug]/<Template>.tsx` dan memakai folder `-prod`.
- Untuk route demo, wrapper ada di `src/app/<template>/page.tsx` dan memakai folder non-`-prod`.
- Jika section membutuhkan teks/konten baru, tambahkan field ke `content.json` template terkait atau ikuti bentuk data Firestore yang sudah ada. Jangan mengubah nama field lama tanpa memperbarui semua pemakai.
- Jika mengubah props section, perbarui semua wrapper yang memanggilnya.

### 6. Verifikasi

Jalankan pengecekan setelah selesai menulis kode:

```bash
# Lint file yang diubah
npx eslint src/components/<template>/sectionX.tsx src/components/<template>/components/<nama>.tsx

# TypeScript check seluruh proyek
npx tsc --noEmit

# Build bila perubahan menyentuh konfigurasi atau banyak file
npm run build
```

Catatan: `next.config.ts` mengabaikan error TypeScript/ESLint saat build. Karena itu, `npm run build` yang sukses belum tentu bersih; `npx tsc --noEmit` dan ESLint tetap wajib.

Verifikasi browser:

- Jalankan `npm run dev` atau `bun run dev`.
- Buka route yang diubah:
  - Landing: `http://localhost:3000/`
  - Demo: `http://localhost:3000/<template>`
  - Dinamis: `http://localhost:3000/[slug]/[subslug]` dengan data valid.
- Cek console: tidak ada hydration error, key warning, atau error runtime.
- Cek Network: tidak ada aset 404.
- Cek responsive 360px, 768px, 1024px, 1440px.
- Cek interaksi: menu, popup, audio, tombol, dan form bila ada.

## Definition of Done

- [ ] Komponen reusable sudah dicek; tidak ada duplikasi.
- [ ] Struktur folder dan penamaan mengikuti template target.
- [ ] Warna, font, dan tipografi memakai token `@theme`; tidak ada hex/font hardcode yang bisa diganti token.
- [ ] Spacing dan layout mengikuti pola section existing.
- [ ] Aset kompleks tersimpan di `public/<template>/` dan dapat di-resolve.
- [ ] Ikon sederhana memakai `lucide-react` atau `@phosphor-icons/react`.
- [ ] Layout responsif dari mobile sampai desktop.
- [ ] Section terintegrasi ke wrapper route yang benar.
- [ ] `npx eslint` pada file yang diubah tidak menambah error baru.
- [ ] `npx tsc --noEmit` tidak menambah error baru.
- [ ] Route dapat dirender tanpa error console dan tanpa aset 404.
- [ ] Perubahan tidak merusak template atau route lain.

## Anti-pattern

- Menyalin seluruh section dari template lain tanpa menyesuaikan data, aset, dan token.
- Membuat `src/assets` baru padahal aset proyek berada di `public/<template>/`.
- Menambah `tailwind.config.js` atau mengubah tema di luar `globals.css`.
- Menulis `bg-[#9E354A]` padahal `bg-rose1` tersedia.
- Menambah ikon SVG baru padahal ikonnya ada di `lucide-react`/Phosphor.
- Memakai `framer-motion` untuk kode baru; gunakan `motion/react`.
- Menambah Zustand/Redux/React Query untuk state UI sederhana.
- Fetch Firestore langsung di section presentasional.
- Memakai tinggi tetap (`h-[800px]`) yang memotong konten mobile.
- Menghapus `"use client"` dari komponen interaktif.
- Mengabaikan ESLint/TypeScript karena build mengabaikan error.
- Melakukan rename/format massal yang tidak terkait desain.