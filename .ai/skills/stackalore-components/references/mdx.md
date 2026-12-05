# Komponen MDX

Semua komponen di sini terdaftar di `src/components/mdx.tsx` dan bisa langsung ditulis di berkas `.mdx` tanpa `import`.

## Teks dan tabel

Markdown biasa (judul, daftar, tabel, kode inline, tautan) adalah pilihan pertama. Tabel Markdown dipakai untuk perbandingan C++ vs Python, trace nilai variabel, dan contoh input/output.

- Judul halaman berasal dari frontmatter `title`; isi dimulai dari `##`.
- Tautan antarmateri memakai path absolut: `[flowchart](/docs/cpp/algoritma-dan-flowchart#contoh-percabangan)`.
- ID judul kustom: `## Jebakan: cin lalu getline [#jebakan-cin-dan-getline]`.

## Callout

Bawaan Fumadocs. Cara memilih jenis dan menulis isinya ada di skill `stackalore-informasi`.

```mdx
<Callout type="warning" title="Urutan kondisi penting">
  Isi singkat, 1–3 kalimat.
</Callout>
```

## Blok kode

Contoh kode ditulis berpasangan dengan meta `tab`. Pilihan tab bahasa tersinkron di semua halaman dan diingat browser.

````mdx
```cpp tab="C++" input="3\n70 50 90"
#include <iostream>
using namespace std;

int main() { ... }
```

```python tab="Python"
...
```
````

| Meta | Fungsi |
| --- | --- |
| `tab="C++"` / `tab="Python"` | Mengelompokkan blok berurutan menjadi satu grup tab |
| `input="..."` | Contoh input untuk tombol Jalankan dan pemeriksa. `\n` = ganti baris |
| `check="skip"` | Contoh sengaja salah (error kompilasi, crash, UB). Dilewati pemeriksa, tetap bisa dijalankan |
| `check="no-compare"` | Program jalan normal, tetapi output C++ dan Python memang berbeda |
| `run="none"` | Potongan dengan `int main` yang bergantung pada blok lain; tanpa tombol Jalankan |

Aturan lengkap menulis kodenya: skill `stackalore-source-code`.

## Tabs

Bawaan Fumadocs, untuk isi alternatif yang **bukan** pasangan bahasa pemrograman (misalnya cara instalasi per sistem operasi).

```mdx
<Tabs items={['Windows', 'Linux']}>
  <Tab value="Windows">...</Tab>
  <Tab value="Linux">...</Tab>
</Tabs>
```

## Accordion

Bawaan Fumadocs, untuk detail opsional yang boleh dilewati pembaca.

```mdx
<Accordions>
  <Accordion title="Kenapa hasilnya 0?">...</Accordion>
</Accordions>
```

## DeepDive

`src/components/mdx/deep-dive.tsx`. Kartu tautan ke halaman `pendalaman/` atau `pustaka/`, agar materi utama tetap ringkas.

| Prop | Tipe | Keterangan |
| --- | --- | --- |
| `href` | string | Wajib. Path halaman tujuan, boleh dengan `#anchor` |
| `title` | string | Wajib. Judul yang tampil |
| `kind` | `'konsep'` \| `'pustaka'` | Bawaan `konsep` (label "Pendalaman"); `pustaka` berlabel "Pustaka C++" |
| `label` | string | Mengganti label kecil, misalnya `"Pustaka Python"` |
| `children` | MDX | Satu kalimat: apa yang akan didapat pembaca |

```mdx
<DeepDive href="/docs/cpp/pendalaman/pointer" title="Pointer">
  Apa yang sebenarnya disimpan sebuah pointer, dan arti tanda `&` dan `*`.
</DeepDive>
```

## Term

Tautan dalam kalimat ke halaman pendalaman, dengan ikon kecil yang membedakannya dari tautan biasa.

```mdx
Setiap node menyimpan <Term href="/docs/cpp/pendalaman/pointer">pointer</Term> ke node berikutnya.
```

## BackToLesson

`src/components/mdx/back-to-lesson.tsx`. Wajib di awal **dan** akhir halaman `pendalaman/` dan `pustaka/`. Kembali ke materi yang terakhir dibaca pembaca; `href`/`label` hanya cadangan.

```mdx
<BackToLesson href="/docs/cpp/linked-list" label="Linked List" />
```

## Soal

`src/components/mdx/exercise.tsx`. `<Soal no level judul>` membungkus satu latihan; `<Petunjuk>` dan `<Pembahasan>` di dalamnya tertutup sampai dibuka. `level`: `mudah` | `menengah` | `sulit`. Susunan bagian Latihan ada di [`../rules/materi.md`](/.ai/rules/materi.md#latihan).

## Flowchart

`src/components/mdx/flowchart.tsx`. Diagram SVG atas–bawah yang mengikuti tema terang/gelap. `<FlowchartSymbols />` menampilkan arti setiap simbol.

| Prop | Keterangan |
| --- | --- |
| `nodes` | Larik simpul. Jenis: `terminal` (Mulai/Selesai), `io` (input/output), `process`, `decision` (dengan `yes`/`no` berisi simpul sederhana), `loop` (dengan `body`). `label` boleh memakai `\n` |
| `caption` | Keterangan di bawah diagram |

```mdx
<Flowchart
  caption="if-else: menentukan kelulusan"
  nodes={[
    { type: 'terminal', label: 'Mulai' },
    { type: 'io', label: 'Input nilai' },
    { type: 'decision', label: 'nilai >= 60 ?', yes: [{ type: 'io', label: 'Output "Lulus"' }], no: [{ type: 'io', label: 'Output "Tidak lulus"' }] },
    { type: 'terminal', label: 'Selesai' },
  ]}
/>
```

## Pipeline

`src/components/mdx/pipeline.tsx`. Tahap berurutan kiri→kanan (atas→bawah di HP). `tool: true` menyorot tahap yang mengerjakan sesuatu (compiler, interpreter, model).

```mdx
<Pipeline steps={[
  { label: 'program.cpp', note: 'kode sumber' },
  { label: 'Compiler', tool: true },
  { label: 'program.exe', note: 'siap dijalankan' },
]} />
```

## LessonList

`src/components/docs/lesson-list.tsx`. Daftar materi bernomor dari pohon halaman. Props: `subject` (bawaan `'cpp'`), `hideReferences`. Dipakai di `index.mdx` subjek.

## ComingSoon

`src/components/mdx/coming-soon.tsx`. Pengganti isi `index.mdx` subjek yang belum siap. Prop: `subject`. Hapus saat materi pertama subjek terbit.

## Komponen khusus C++

Di `src/components/mdx/cpp/`. Boleh dipakai subjek lain jika cocok; jika perlu dibuat umum, pindahkan ke `src/components/mdx/`.

| Komponen | Kegunaan | Props |
| --- | --- | --- |
| `<MemoryBoxes>` | Variabel sebagai kotak: tipe, nilai, nama | `items: { name, type, value }[]`, `caption?` |
| `<TruthTable>` | Tabel kebenaran AND/OR/NOT dengan notasi C++ dan Python | – |
| `<BufferStepper>` | Langkah demi langkah isi buffer input `cin` | `code`, `steps` (lihat tipe `BufferStep` di berkasnya) |

## Visualisasi

Semua `<Visualisasi…>` ada di [`visualisasi.md`](visualisasi.md).
