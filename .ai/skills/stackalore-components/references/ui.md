# Komponen situs

Komponen di luar MDX: dipakai di halaman Next.js (`src/app/`) dan di dalam komponen lain.

## Button

`src/components/ui/button.tsx`. Satu-satunya tombol situs. Untuk tautan yang tampil seperti tombol, pakai `buttonVariants` pada `<Link>`.

| Prop | Nilai |
| --- | --- |
| `variant` | `primary` (bawaan) \| `outline` \| `ghost` \| `secondary` |
| `size` | `default` (h-9) \| `sm` \| `lg` \| `icon` \| `icon-sm` \| `icon-xs` |
| `color` | Sama dengan `variant`; dipakai komponen Fumadocs |

```tsx
import { Button, buttonVariants } from '@/components/ui/button';

<Button variant="outline" size="sm" onClick={reset}>
  <RotateCcw aria-hidden="true" /> Reset
</Button>

<Link href="/docs/cpp" className={buttonVariants({ variant: 'primary' })}>Belajar C++</Link>
```

- Satu tombol `primary` per area. Aksi lain `outline` atau `ghost`.
- Tombol ikon tanpa teks wajib punya `aria-label` berbahasa Indonesia.
- Ikon dari `lucide-react`, selalu dengan `aria-hidden="true"`.

## Bagian situs (`src/components/site/`)

| Komponen | Kegunaan |
| --- | --- |
| `SiteHeader` | Header halaman beranda, playground, lisensi |
| `SiteFooter` | Footer halaman non-docs |
| `Logo`, `LogoMark` | Logo Stacklore |
| `ThemeToggle` | Tombol tema terang/gelap |
| `SearchTrigger`, `SearchIconButton` | Pembuka pencarian |

Halaman `/docs` memakai tata letak Fumadocs (`src/app/docs/layout.tsx`), bukan `SiteHeader`.

## Halaman docs (`src/components/docs/`)

| Komponen | Kegunaan |
| --- | --- |
| `LessonList` | Daftar materi bernomor per subjek (juga dipakai di MDX) |
| `SubjectGrid` | Kartu pilihan subjek, dibaca dari `src/lib/subjects.ts` |
| `PageSources` | Kotak "Atribusi" di bawah halaman, **hanya** jika frontmatter `sumber` punya entri `jenis: diadaptasi`. Sumber rujukan tidak tampil di halaman; semuanya dikumpulkan di `/lisensi`. Otomatis; jangan ditulis manual |
| `ReadingHistoryTracker`, `useReadingHistory` | Riwayat halaman yang dibaca (dipakai `BackToLesson`) |

## Playground (`src/components/playground/`)

| Komponen | Kegunaan |
| --- | --- |
| `Playground` | Editor + input + output. Props: `sources` (kode awal per bahasa), `defaultLanguage`, `onClose?` |
| `PlaygroundLoader` | `Playground` yang dimuat dinamis. Pakai ini di halaman |
| `CodeEditor` | Editor CodeMirror untuk C++/Python |
| `RunnableCodeBlock` | Blok kode dengan tombol Jalankan. Dipasang otomatis oleh `remarkRunnable`; jangan dipakai langsung |

Mesin eksekusi ada di `engine.ts` dan `public/playground/*.worker.js`. Versi compiler dan Pyodide dikunci di worker; jika diganti, uji ulang di laptop dan HP.

Program C++ dijalankan `cpp-run.worker.js` dengan satu folder berkas di memori yang kosong pada setiap kali Jalankan, sehingga `ofstream` lalu `ifstream` di program yang sama bisa saling membaca (tanpa subfolder). Python memakai sistem berkas di memori milik Pyodide.

## Tanya AI (`src/components/ai/`)

`AISearch…` dan `Markdown` untuk panel Tanya AI. Route-nya di `src/app/api/chat/route.ts`.

## Rancangan halaman

Spesifikasi tata letak halaman yang sudah ada ada di `design/`: `home.md` (beranda), `docs-hub.md` (`/docs`), `cpp/welcome.md`, `cpp/learning-path.md`, `visualisasi.md`. Baca berkas yang sesuai sebelum mengubah halaman itu.
