---
name: stackalore-source-code
description: Menulis kode di Stacklore — contoh kode C++/Python di materi MDX (tab, tombol Jalankan, input, check) dan kode situs TypeScript/React di src/. Pakai saat menambah atau mengubah blok kode di content/, atau berkas di src/, scripts/, atau public/playground/.
---

# Source code

Dua jenis kode, dua bagian. Kerjakan bagian yang sesuai, lalu bagian **Periksa**.

- **A. Contoh kode di materi**: blok kode di `content/**/*.mdx`. Dilisensikan MIT-0 dan dibaca pemula.
- **B. Kode situs**: `src/`, `scripts/`, `public/playground/`. Dilisensikan MIT dan dibaca pengembang.

## A. Contoh kode di materi

### Pasangan bahasa

Setiap contoh ditulis berpasangan, blok C++ lebih dulu, langsung diikuti blok Python:

````mdx
```cpp tab="C++" input="3\n70 50 90"
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    ...
    return 0;
}
```

```python tab="Python"
n = int(input())
...
```
````

- Kedua versi melakukan hal yang **sama** dan menghasilkan output yang **sama persis** (spasi, ganti baris, format angka), karena pemeriksa membandingkannya.
- Python ditulis secara Python (idiomatik), bukan terjemahan baris per baris dari C++. Jika caranya berbeda jauh, jelaskan perbedaannya dengan tabel C++ vs Python di bawah contoh.
- Pengecualian subjek ML/DL yang hanya Python: lihat [`rules/materi.md`](/.ai/rules/materi.md#kode).

### Gaya kode

| | C++ | Python |
| --- | --- | --- |
| Indentasi | 4 spasi | 4 spasi |
| Nama variabel dan fungsi | Bahasa Indonesia, `camelCase`: `nilaiTertinggi`, `cariLinear` | Bahasa Indonesia, `snake_case`: `nilai_tertinggi`, `cari_linear` |
| Komentar | Bahasa Indonesia, singkat, menjelaskan **kenapa** | Sama |
| Header | `#include` satu per satu sesuai kebutuhan + `using namespace std;` | – |
| Output | `cout << ... << endl;` | `print(...)` |
| Fitur bahasa | Hanya yang sudah diajarkan di materi itu atau sebelumnya | Sama |
| Exception | C++ dikompilasi dengan `-fno-exceptions` (Playground dan `check:contoh`), jadi blok berisi `try`/`catch`/`throw` diberi `run="none"` | Boleh dan bisa dijalankan |
| Berkas | Playground dan `check:contoh` mulai dari folder kosong setiap kali dijalankan. Contoh yang membaca berkas harus **menulisnya dulu** di program yang sama, dengan nama berkas tanpa folder. Contoh berkas yang tidak ada memakai nama yang tidak pernah ditulis contoh lain | Sama |

- Tanda `// ✗` / `# ✗` menandai baris yang salah dalam contoh kesalahan; `// ✓` / `# ✓` untuk versi benarnya.
- Data contoh kecil dan bermakna (nilai ujian, nama, harga), cukup untuk ditelusuri dengan tangan.
- Program utuh (punya `int main`) harus bisa dikompilasi **apa adanya**: semua `#include` ditulis lengkap.

### Meta blok kode

| Situasi | Meta |
| --- | --- |
| Program utuh tanpa input | (tidak perlu apa-apa; tombol Jalankan muncul otomatis) |
| Program membaca input (`cin`, `getline`, `input()`) | `input="..."` di blok C++, `\n` sebagai pemisah baris. Susun sesuai cara Python membacanya: satu `input()` = satu baris |
| Contoh yang sengaja gagal: error kompilasi, crash, _undefined behavior_ | `check="skip"` |
| Berjalan normal, tetapi output C++ dan Python memang berbeda (`true` vs `True`, kode soal yang sengaja keliru) | `check="no-compare"` |
| Potongan dengan `int main` yang bergantung pada fungsi di blok lain | `run="none"` |
| Potongan tanpa `int main` | (tidak perlu apa-apa; tidak bisa dijalankan) |
| Kode di `<Pembahasan>` | Program utuh dengan `input` dari contoh input soal. `npm run check:contoh -- --fill-soal` bisa mengisinya |

### Contoh Python saja (Machine Learning, NLP)

Subjek yang hanya memakai Python menulis satu blok tanpa `tab`, dengan `run="python"`. Blok itu mendapat tombol Jalankan, dan `check:contoh` menjalankannya (batas 30 detik). Tulis output-nya tepat sesudahnya sebagai blok `txt` berjudul `Output`; `check:contoh` membandingkannya.

````mdx
```python run="python"
import numpy as np
nilai = np.array([70, 85, 90])
print(nilai.mean())
```

```txt title="Output"
81.66666666666667
```
````

- Pustaka yang boleh dipakai: yang tersedia di Pyodide (Playground memuatnya otomatis dari `import`) **dan** terpasang di `python3` lokal: NumPy, pandas, scikit-learn, SciPy. Hindari matplotlib di blok yang dijalankan; grafik dibuat dengan komponen visualisasi atau tabel.
- Data dibuat di dalam kode atau dimuat dari dataset bawaan scikit-learn (`load_iris`, dan sejenisnya). Tidak ada unduhan berkas atau korpus dari internet, karena Playground dan `check:contoh` tidak bisa mengaksesnya.
- Hasil acak harus tetap: beri `random_state` / `np.random.default_rng(42)`.
- Output yang memang bisa berbeda antarversi pustaka: `check="no-compare"`, dan jangan tulis blok `Output`.

**Selesai jika:** `npm run check:contoh -- <nama-berkas>` lolos untuk setiap berkas yang diubah: semua contoh terkompilasi, berjalan tanpa error, output C++ = Python, output soal sesuai `Contoh output`, dan output contoh Python saja sesuai blok `Output`.

## B. Kode situs

### Letak berkas

| Kode | Lokasi |
| --- | --- |
| Komponen | **Sebelum membuat komponen, pakai skill `stackalore-components`**; letak berkas ada di sana |
| Logika langkah visualisasi | `src/lib/visualisasi/<nama>.ts` + `<nama>.test.ts`. TypeScript murni: tanpa React, DOM, atau alias `@/`, impor relatif dengan ekstensi `.ts` (agar `node --test` bisa menjalankannya) |
| Data sumber | `src/lib/references.ts`, tanpa impor apa pun (dibaca `source.config.ts` saat build) |
| Daftar subjek | `src/lib/subjects.ts` |
| Plugin MDX | `src/lib/mdx/` |
| Route dan halaman | `src/app/` |
| Worker Playground | `public/playground/*.worker.js` |

### Konvensi

- TypeScript `strict`. Hindari `any`; jika terpaksa (misalnya peta komponen MDX), batasi di satu tempat.
- Nama berkas `kebab-case.tsx`; komponen `PascalCase`; fungsi dan variabel `camelCase`.
- Identifier dan komentar kode situs dalam **bahasa Inggris**. Pengecualian: nama komponen dan props yang ditulis penulis materi di MDX (`Soal`, `judul`, `operasi`), istilah domain yang sama dengan materi (`Role = 'aktif' | ...`, `kasus`), dan semua teks yang tampil ke pembaca (bahasa Indonesia).
- Komentar JSDoc `/** ... */` di setiap komponen dan prop yang diekspor: apa gunanya dan nilai bawaannya. Komentar baris menjelaskan **kenapa**, bukan apa.
- Gaya: Tailwind dengan token dari `references/design-tokens.md` di skill `stackalore-components`, digabung dengan `cn()` dari `@/lib/cn`; varian dengan `cva`.
- `'use client'` hanya pada komponen yang butuh state, efek, atau API browser. Komponen MDX statis tetap komponen server.
- Dependensi baru hanya jika tidak ada yang sudah terpasang bisa melakukannya; sebutkan alasannya. Lisensinya dicatat di `THIRD-PARTY-NOTICES.md` jika kodenya ikut dibundel.
- Logika baru di `src/lib/visualisasi/` diuji dengan `node:test` + `node:assert/strict`, membandingkan hasil akhirnya dengan implementasi sederhana (contoh: `stack.test.ts`).

**Selesai jika:** `npm run lint` dan `npm run types:check` lolos, dan `npm test` lolos jika `src/lib/` berubah.

## Periksa

Jalankan perintah di daftar periksa [`.ai/guidelines/AGENTS.md`](/.ai/guidelines/AGENTS.md#daftar-periksa-sebelum-selesai) yang sesuai dengan berkas yang kamu ubah. Laporkan hasil setiap perintah; jika ada yang tidak bisa dijalankan (misalnya `g++` tidak terpasang), sebutkan secara jelas.
