# Design tokens

Sumber kebenaran: `src/app/global.css`. Gaya Tailwind yang lebih rinci (spasi, tipografi, hover, motion): skill `stackalore-tailwind`. Jika skill itu berbeda dengan `global.css` (misalnya palet visualisasi dan efek glow di skill itu belum ada di kode), **ikuti `global.css`**.

## Warna dasar

Selalu pakai token Fumadocs, tidak pernah warna hex atau `zinc-*` langsung, agar mode terang dan gelap otomatis benar.

| Token Tailwind | Untuk |
| --- | --- |
| `bg-fd-background`, `text-fd-foreground` | Latar dan teks utama |
| `bg-fd-card` | Permukaan kartu dan panel |
| `bg-fd-muted`, `text-fd-muted-foreground` | Latar redup, teks sekunder, metadata |
| `border` / `border-fd-border` | Semua garis tepi (1px) |
| `bg-fd-primary`, `text-fd-primary`, `text-fd-primary-foreground` | Aksen utama (biru): tombol utama, label kartu, tautan aktif |
| `bg-fd-secondary`, `bg-fd-accent` | Tombol sekunder, hover |
| `ring-fd-ring` | Fokus keyboard: `focus-visible:ring-2 focus-visible:ring-fd-ring` |

Warna semantik di luar token hanya untuk arti yang tetap:

| Arti | Kelas | Dipakai di |
| --- | --- | --- |
| Mudah / benar / `true` | `emerald-500/…`, teks `emerald-700 dark:emerald-300` | Level soal, `TruthTable` |
| Menengah | `amber-500/…`, teks `amber-700 dark:amber-300` | Level soal |
| Sulit / salah / `false` | `rose-500/…`, teks `rose-700 dark:rose-300` | Level soal, `TruthTable` |

## Peran warna visualisasi

Didefinisikan sebagai `--viz-*` dan dipakai lewat atribut `data-role` (`.viz-cell`, `.viz-swatch`) atau kelas `.viz-text-*`. Arti setiap peran **sama di semua visualisasi**.

| Peran (`Role`) | Warna | Arti |
| --- | --- | --- |
| `aktif` | Biru | Sedang diproses / dibandingkan |
| `khusus` | Kuning | Penanda khusus: `top`, `mid`, pivot |
| `selesai` | Hijau | Selesai, ditemukan, sudah di posisi akhir |
| `dibuang` | Abu-abu | Dibuang, di luar rentang pencarian |
| `error` | Merah | Error, operasi tidak sah |

Elemen tanpa peran digambar biasa. Peran baru hanya boleh ditambahkan di `src/lib/visualisasi/types.ts` dan `global.css` sekaligus, lalu dicatat di tabel ini.

## Warna flowchart

`--fc-*` di `global.css`: terminal hijau, input/output biru, proses abu-abu, keputusan kuning. Dipakai otomatis oleh `<Flowchart>`.

## Bentuk dan teks

| Hal | Aturan |
| --- | --- |
| Radius | `rounded-md` kontrol kecil · `rounded-lg` tombol, input, sel · `rounded-xl` kartu dan panel · `rounded-full` badge |
| Huruf | `font-sans` (Inter) untuk teks, `font-mono` (JetBrains Mono) untuk kode, indeks, nilai, nama variabel |
| Judul | `font-semibold tracking-tight text-fd-foreground` |
| Label kecil | `text-[0.6875rem] font-semibold tracking-[0.08em] uppercase` (contoh: label `DeepDive`) |
| Jarak antarblok di MDX | `my-6` |
| Komponen di dalam prosa MDX | Tambahkan `not-prose` di elemen terluar agar gaya prosa tidak bocor |
| Ikon | `lucide-react`, `size-4` di teks, `aria-hidden="true"` |
| Gerak | Motion dengan pegas yang sudah ada (`arraySpring`, `treeSpring`); hormati `prefers-reduced-motion` |
| Kelas kondisional | `cn()` dari `@/lib/cn`; varian dengan `cva` seperti `buttonVariants`. Nama kelas Tailwind ditulis utuh, tidak dirakit dari string |
