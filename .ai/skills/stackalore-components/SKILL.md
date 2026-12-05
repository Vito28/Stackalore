---
name: stackalore-components
description: Katalog dan aturan komponen UI Stacklore. Wajib dipakai sebelum membuat atau mengubah tampilan apa pun — JSX/TSX, komponen MDX, visualisasi, halaman Next.js, atau gaya Tailwind — karena setiap tampilan harus disusun dari komponen yang sudah ada.
---

# Komponen Stacklore

Setiap tampilan **harus** disusun dari komponen yang sudah ada. Komponen baru adalah jalan terakhir, dan begitu dibuat, ia langsung masuk ke katalog di `references/`.

## Katalog

| Berkas | Isi |
| --- | --- |
| [`references/mdx.md`](references/mdx.md) | Komponen yang bisa ditulis di MDX: Callout, Tabs, Accordion, DeepDive, Term, BackToLesson, Soal, Flowchart, Pipeline, MemoryBoxes, blok kode |
| [`references/visualisasi.md`](references/visualisasi.md) | 21 visualisasi `<Visualisasi…>` beserta props, dan bagian-bagian untuk membuat visualisasi baru |
| [`references/ui.md`](references/ui.md) | Komponen situs: `Button`, header/footer, Playground, komponen halaman docs |
| [`references/design-tokens.md`](references/design-tokens.md) | Warna, peran warna visualisasi, radius, tipografi, gerak |

### Cari berdasarkan kebutuhan

| Kebutuhan | Pakai | Rujukan |
| --- | --- | --- |
| Catatan penting, peringatan, info sampingan | `<Callout>` | skill `stackalore-informasi` |
| Tautan ke penjelasan panjang di halaman lain | `<DeepDive>` (kartu) atau `<Term>` (dalam kalimat) | `mdx.md` |
| Kembali ke materi asal dari halaman pendalaman | `<BackToLesson>` | `mdx.md` |
| Contoh kode C++ dan Python | Blok kode `tab="C++"` / `tab="Python"` | `mdx.md`, skill `stackalore-source-code` |
| Isi alternatif selain bahasa pemrograman | `<Tabs>` / `<Tab>` | `mdx.md` |
| Detail opsional yang bisa dilipat | `<Accordions>` / `<Accordion>` | `mdx.md` |
| Soal latihan | `<Soal>`, `<Petunjuk>`, `<Pembahasan>` | `mdx.md` |
| Diagram alur atas–bawah | `<Flowchart>` | `mdx.md` |
| Rangkaian tahap kiri ke kanan | `<Pipeline>` | `mdx.md` |
| Variabel sebagai kotak memori | `<MemoryBoxes>` | `mdx.md` |
| Perbandingan atau data kecil | Tabel Markdown | `mdx.md` |
| Proses yang berubah langkah demi langkah | `<Visualisasi…>` yang ada, atau `Visualizer` + tampilan yang ada | `visualisasi.md` |
| Daftar materi bernomor | `<LessonList>` | `mdx.md` |
| Halaman subjek yang belum siap | `<ComingSoon>` | `mdx.md` |
| Tombol atau tautan berbentuk tombol | `Button` / `buttonVariants` | `ui.md` |
| Warna, radius, huruf | Token Fumadocs dan peran `--viz-*` | `design-tokens.md` |

## Langkah

### 1. Cari di katalog

Mulai dari tabel **Cari berdasarkan kebutuhan**, lalu buka berkas `references/` yang sesuai.

**Selesai jika:** kamu bisa menyebut komponen mana saja yang mendekati kebutuhanmu, atau yakin tidak ada.

### 2. Cocokkan dengan kode

Katalog bisa tertinggal dari kode. Pastikan:

- Daftar komponen MDX: `src/components/mdx.tsx` dan `src/components/visualisasi/keluarga-*.tsx`.
- Pemakaian nyata: `grep -rn "<NamaKomponen" content src`.
- Props dan komentar di berkas komponennya.

Jika kode berbeda dari katalog, **kode yang benar**; perbaiki katalognya di langkah 5.

### 3. Pilih jalur, berurutan

1. **Pakai apa adanya**: komponen yang ada sudah cukup, mungkin dengan props berbeda.
2. **Susun**: gabungkan beberapa komponen yang ada (misalnya `Visualizer` + `ArrayView` + `ChoicePicker`).
3. **Perluas**: tambahkan prop opsional ke komponen yang ada. Bawaannya tetap perilaku lama, sehingga pemakaian lama tidak berubah. Jangan menyalin komponen untuk membuat versi yang mirip.
4. **Buat baru**: hanya jika 1–3 tidak bisa. Tulis satu kalimat alasannya di laporan akhir.

### 4. Kerjakan dengan aturan yang sama

**Letak berkas:**

| Jenis | Folder | Didaftarkan di |
| --- | --- | --- |
| Komponen MDX untuk semua subjek | `src/components/mdx/` | `src/components/mdx.tsx` |
| Komponen MDX khusus satu subjek | `src/components/mdx/<slug-subjek>/` (contoh: `mdx/cpp/`, `mdx/machine-learning/`) | `src/components/mdx.tsx` |
| Visualisasi | `src/components/visualisasi/` + logika di `src/lib/visualisasi/` | `keluarga-*.tsx` → `registry.tsx` |
| UI dasar (tombol, input) | `src/components/ui/` | – |
| Bagian situs (header, footer, logo) | `src/components/site/` | – |
| Bagian halaman docs | `src/components/docs/` | – |

**Aturan:**

- Nama komponen dan props yang ditulis penulis materi di MDX boleh bahasa Indonesia (`Soal`, `VisualisasiStack`, `judul`, `operasi`, `kasus`). Komponen internal memakai bahasa Inggris (`Visualizer`, `ArrayView`).
- Warna hanya dari token dan peran warna di [`references/design-tokens.md`](references/design-tokens.md). Sorotan visualisasi selalu memakai peran (`aktif`, `khusus`, `selesai`, `dibuang`, `error`).
- Detail kelas Tailwind (spasi, tipografi, hover, motion): skill `stackalore-tailwind`. Jika bertentangan dengan `src/app/global.css`, ikuti `global.css`.
- Semua teks untuk pembaca berbahasa Indonesia, sesuai `.ai/rules/glossary.md`.
- **Aksesibilitas**: tombol ikon punya `aria-label`; ikon dekoratif `aria-hidden="true"`; fokus keyboard terlihat (`focus-visible:ring-2 focus-visible:ring-fd-ring`); informasi tidak dibedakan hanya dengan warna.
- **Responsif**: muat di layar HP 360px tanpa gulir mendatar, kecuali tabel lebar yang dibungkus `overflow-x-auto`.
- **Tema**: benar di mode terang **dan** gelap.
- Komponen di dalam prosa MDX diberi `not-prose` dan `my-6`.
- Kode TypeScript mengikuti skill `stackalore-source-code`.

### 5. Dokumentasikan

Untuk setiap komponen yang dibuat atau prop yang ditambahkan, perbarui berkas `references/` yang sesuai pada perubahan yang sama: nama, lokasi berkas, kegunaan, tabel props, contoh MDX. Tambahkan juga barisnya di tabel **Cari berdasarkan kebutuhan** jika ia menjawab kebutuhan baru. Visualisasi baru juga ditambahkan ke tabel visualisasi di `README.md` proyek.

**Selesai jika:** agen berikutnya bisa memakai komponen itu hanya dari katalog, tanpa membuka kodenya.

### 6. Periksa

- `npm run lint` dan `npm run types:check` lolos; `npm test` jika menyentuh `src/lib/visualisasi/`.
- Buka halamannya di `npm run dev`: mode terang dan gelap, lebar desktop dan HP, navigasi dengan keyboard saja.

## Laporan akhir

Sebutkan komponen yang dipakai ulang, komponen yang diperluas atau dibuat (dengan alasannya), dan berkas `references/` yang diperbarui.
