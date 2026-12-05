# Perbaikan Hasil Review Seri C++ Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Memperbaiki 17 kesalahan isi dan masalah keterbacaan terpenting yang ditemukan review seri C++, lalu menyelaraskan aturan `.ai` dengan praktik materi yang ada.

**Architecture:** Hanya mengubah teks MDX di `content/docs/cpp/` dan berkas pedoman di `.ai/`. Tidak ada komponen atau kode situs baru. Setiap task menangani satu kelompok halaman dan diverifikasi dengan `check:contoh` serta pencarian teks lama.

**Tech Stack:** MDX (Fumadocs), C++20 (g++ `-O1 -fno-exceptions`), Python 3.

**Spec:** `design/review/cpp-kualitas.md` (bagian 1, 2, dan 5). Rincian temuan per halaman: `design/review/cpp/g*.md`.

## Global Constraints

- Gaya tulisan mengikuti `.ai/rules/materi.md` dan istilah mengikuti `.ai/rules/glossary.md`; Callout mengikuti skill `stackalore-informasi`; kode mengikuti skill `stackalore-source-code`.
- Setiap contoh C++ yang diubah harus tetap punya pasangan Python dengan output identik.
- Perbaikan sekecil mungkin: ubah kalimat, angka, atau contoh yang salah; jangan menulis ulang bagian yang benar.
- Di luar cakupan (rencana terpisah): materi baru (berkas/CSV, exception, class & objek, modul/`import`, pengujian, Python idiomatik), usulan pendalaman di bagian 3 laporan, dan semua temuan ringan yang tidak disebut di sini.

## Keputusan (bagian 5 laporan)

1. Aturan `## Kesalahan yang sering terjadi` **dilonggarkan**: bagian itu dianjurkan jika halaman punya ≥ 3 jebakan; setiap jebakan, di mana pun letaknya, wajib punya contoh `✗` dan perbaikannya.
2. Ke-17 kesalahan isi diperbaiki di rencana ini.
3. Konsep-sebelum-diajarkan dan istilah glossary diperbaiki di rencana ini, kecuali `class` dan `import` di versi Python (ikut materi baru).
4–5. Materi baru dan exception C++ ditunda ke rencana terpisah.

## Review Focus

- Angka di teks yang diubah harus dicek ulang dengan menjalankan kode, bukan dihitung di kepala (no. 7, 8, 11, 12, 13).
- Kalimat Rangkuman yang mengulang kalimat yang diperbaiki (misalnya `operator-aritmatika.mdx:259`) ikut diperbaiki.
- Soal/Pembahasan yang memakai pola yang diperbaiki (`n % 2 == 1`) dicek agar tidak bertentangan dengan teks baru.
- Penomoran baris di laporan sudah bergeser setelah edit pertama di sebuah berkas; selalu cari dengan kutipan teks, bukan nomor baris.
- Istilah baru yang ditebalkan di materi harus ditambahkan ke glossary pada task yang sama.

---

### Task 1: Selaraskan pedoman `.ai` dan simpan perubahan kotak lisensi

**Files:**
- Modify: `.ai/rules/materi.md` (bagian "Susunan materi utama" butir 4)
- Modify: `.ai/rules/glossary.md` (tabel Dasar pemrograman, Struktur data dan algoritma)
- Modify: `.ai/skills/stackalore-source-code/SKILL.md` (tabel Gaya kode)
- Sudah diubah, ikut di-commit: `src/components/docs/page-sources.tsx`, `src/app/docs/layout.tsx`, `src/app/(home)/lisensi/page.tsx`, `.ai/rules/sumber.md`, `.ai/skills/stackalore-components/references/ui.md`, `design/README.md`, `design/review/`

- [ ] **Step 1:** Ganti butir 4 susunan materi di `materi.md` menjadi aturan keputusan 1 (dianjurkan jika ≥ 3 jebakan; setiap jebakan wajib `✗` + perbaikan) dan sesuaikan kalimat "Selesai jika".
- [ ] **Step 2:** Tambah ke glossary: memori menggantung (_dangling pointer_), faktor muat (_load factor_), bucket, chaining, rehash, penerus (_successor_), complete binary tree, sift up / sift down, adjacency list / adjacency matrix, flood fill, bipartit, urutan topologis (_topological order_), iterator. Tetap-Inggris dimasukkan ke daftar "Tetap Inggris".
- [ ] **Step 3:** Tambah baris ke tabel Gaya kode skill source-code: "Exception: C++ dikompilasi dengan `-fno-exceptions` (Playground dan `check:contoh`); contoh `try/catch` C++ diberi `run="none"`".
- [ ] **Step 4:** Run `npm run types:check` dan `npx eslint src/components/docs/page-sources.tsx src/app/docs/layout.tsx "src/app/(home)/lisensi/page.tsx"`. Expected: tanpa error.
- [ ] **Step 5:** Commit: `Show attribution box only for adapted sources; add C++ review report and plan`.

### Task 2: Pengenalan & Dasar (no. 3, 4, 5, 6 + konsep sebelum diajarkan)

**Files:** `content/docs/cpp/(dasar)/operator-aritmatika.mdx`, `(dasar)/variabel-dan-tipe-data.mdx`, `(pengenalan)/algoritma-dan-flowchart.mdx`, `(pengenalan)/bahasa-pemrograman.mdx`

- [ ] **Step 1:** `operator-aritmatika.mdx`: setelah "Operator dengan prioritas **sama** dikerjakan dari **kiri ke kanan**." tambah pengecualian `**` Python (`2 ** 3 ** 2` = 512; `-2 ** 2` = -4); perbaiki Rangkuman yang sama. Tabel `%`: genap `n % 2 == 0`, ganjil `n % 2 != 0`, dengan catatan `-3 % 2` = `-1` di C++ dan `1` di Python. Cek Soal yang memakai `% 2 == 1` tetap benar untuk inputnya.
- [ ] **Step 2:** `variabel-dan-tipe-data.mdx`: definisi inisialisasi = memberi nilai **saat variabel dibuat**; saran `long long` diberi peringatan bahwa `a * b` dengan dua `int` tetap meluap (ubah salah satu ke `long long` dulu), tautkan ke Soal yang membahasnya.
- [ ] **Step 3:** `algoritma-dan-flowchart.mdx`: ganti contoh pelanggaran "effective" dengan langkah yang tidak bisa dikerjakan (misalnya "bagi dengan bilangan bulat terbesar").
- [ ] **Step 4:** `bahasa-pemrograman.mdx`: tambahkan runtime error sebagai jenis ketiga di badan materi dan Rangkuman (satu kalimat + contoh pembagian dengan nol), selaras dengan tabel di `membaca-error-dan-debugging.mdx`.
- [ ] **Step 5:** Run `npm run check:contoh -- operator-aritmatika variabel-dan-tipe-data algoritma-dan-flowchart bahasa-pemrograman`. Expected: `0 masalah`. Run `grep -n "berarti ganjil" "content/docs/cpp/(dasar)/operator-aritmatika.mdx"` → tidak ada `1` berarti ganjil.
- [ ] **Step 6:** Commit.

### Task 3: Alur program, Fungsi, Debugging (no. 1, 2 + `break`)

**Files:** `(fungsi)/fungsi.mdx`, `(debugging)/membaca-error-dan-debugging.mdx`, `(alur-program)/perulangan.mdx`

- [ ] **Step 1:** `fungsi.mdx`: kalimat "kembalikan hasilnya dengan `return`" diikuti contoh `int tambahSatu(int x) { return x + 1; }` dan `a = tambahSatu(a);` (C++ dan Python, program utuh, output `6`).
- [ ] **Step 2:** `membaca-error-dan-debugging.mdx`: baris tabel compile error hanya memuat contoh yang benar untuk kedua bahasa (lupa `;` di C++, lupa `:` di Python); "salah ketik nama variabel" dipindah dengan keterangan: C++ compile error, Python `NameError` saat baris dijalankan.
- [ ] **Step 3:** `perulangan.mdx`: pada pola do-while Python, tambahkan satu kalimat yang memperkenalkan `break` ("keluar dari perulangan sekarang juga; dibahas lengkap di bagian berikut") dengan tautan ke anchor bagian `break`.
- [ ] **Step 4:** Run `npm run check:contoh -- fungsi membaca-error perulangan`. Expected: `0 masalah`.
- [ ] **Step 5:** Commit.

### Task 4: Struktur data (string, struct, map & set)

**Files:** `(struktur-data)/string.mdx`, `(struktur-data)/struct.mdx`, `(struktur-data)/map-dan-set.mdx`

- [ ] **Step 1:** `string.mdx`: sebelum contoh `string("apel") < "jeruk"`, jelaskan bahwa teks dalam tanda kutip belum menjadi `string` C++ sehingga `"apel" < "jeruk"` tidak membandingkan abjad; di contoh `find`, jelaskan `size_t` (bilangan bulat tak bertanda untuk ukuran/posisi) dan `string::npos` ("tidak ditemukan").
- [ ] **Step 2:** `struct.mdx`: Callout "Perulangan for-each menghasilkan salinan" menjadi `type="warning"` dan memuat perbaikannya `for (Mahasiswa& m : kelas)`.
- [ ] **Step 3:** `map-dan-set.mdx`: paragraf `find` dipecah: satu kalimat per konsep (posisi/iterator, `end()`, `->first`/`->second`, `auto`), tanpa mengubah kodenya.
- [ ] **Step 4:** Run `npm run check:contoh -- string struct map-dan-set`. Expected: `0 masalah`.
- [ ] **Step 5:** Commit.

### Task 5: Algoritma (no. 7, 8 + rentang setengah terbuka)

**Files:** `(algoritma)/algoritma-pengurutan.mdx`, `(algoritma)/divide-and-conquer.mdx`, `(algoritma)/algoritma-pencarian.mdx`

- [ ] **Step 1:** Jalankan kode Pembahasan Soal 4 pengurutan dengan `>=` pada `2 2 3 8` dan catat jumlah pertukarannya (expected 3). Ganti "hasilnya menjadi 1" dengan angka itu dan alasannya (setiap putaran menukar kedua angka 2, jadi berhenti lebih awal tidak pernah terjadi).
- [ ] **Step 2:** `divide-and-conquer.mdx` Soal 9: `5 -3 4` ditemukan oleh rekursi bagian kiri; rentang melintas terbaik di tingkat teratas `5 -3 4 -6` = 3 (cek dengan menjalankan kode).
- [ ] **Step 3:** `algoritma-pencarian.mdx`: di bawah dua subjudul `lo < hi` dan `hi = n`, tambahkan Callout `info` "Gaya rentang setengah terbuka": dengan janji `[lo, hi)` (`hi = n`, `while (lo < hi)`, `hi = mid`) keduanya benar; yang salah adalah mencampur dua gaya. Sebut `lower_bound` dan `bisect` memakai gaya ini.
- [ ] **Step 4:** Run `npm run check:contoh -- algoritma-pengurutan divide-and-conquer algoritma-pencarian`. Expected: `0 masalah`.
- [ ] **Step 5:** Commit.

### Task 6: Tree & Graph (no. 9, 10, 11, 13, 16 + siklus berarah + istilah)

**Files:** `(tree-dan-graph)/binary-search-tree.mdx`, `trie.mdx`, `dfs.mdx`, `bfs.mdx`, `heap-dan-priority-queue.mdx`, `tree.mdx`

- [ ] **Step 1:** BST Soal 4: pemangkasan terjadi di node 23 (`23 < 25`, subtree kiri dilewati) dan di node 71.
- [ ] **Step 2:** trie: "indeks 3 tetap berarti elemen keempat".
- [ ] **Step 3:** dfs: kalimat crash memakai rantai 1.000.000 simpul dan menyebut bahwa batasnya bergantung pada pengaturan compiler. Di bagian deteksi siklus tambahkan Callout `warning`: cara ini hanya untuk graph tak berarah; graph berarah butuh tiga status (tautkan ke Soal 9).
- [ ] **Step 4:** bfs: "Pada grid 15 × 15, lebih dari 155 juta."
- [ ] **Step 5:** heap: "`set`" → "`multiset`" pada kalimat priority queue.
- [ ] **Step 6:** tree: istilah "edge"/"parent" di teks diganti "sisi"/"induk" sesuai glossary (kode dan nama variabel tidak diubah).
- [ ] **Step 7:** Run `npm run check:contoh -- binary-search-tree trie dfs bfs heap tree`. Expected: `0 masalah`. Run `grep -n "lima juta\|elemen ketiga" "content/docs/cpp/(tree-dan-graph)/"*.mdx` → kosong.
- [ ] **Step 8:** Commit.

### Task 7: Pendalaman & Pustaka (no. 12, 14, 15, 17)

**Files:** `pendalaman/call-stack.mdx`, `pustaka/cmath.mdx`, `pustaka/iomanip.mdx`

- [ ] **Step 1:** call-stack: contoh array lokal 40 MB diubah agar seluruh array terpakai (isi semua elemen lalu cetak jumlahnya); verifikasi crash dengan `g++ -O1` dan versi `vector` berjalan.
- [ ] **Step 2:** cmath: padanan `fmod` = `math.fmod` dengan catatan bahwa `%` Python berbeda untuk bilangan negatif (`fmod(-7.5, 2)` = -1.5, `-7.5 % 2` = 0.5); bagian `abs`: sejak C++17 `<cmath>` cukup untuk `int` maupun pecahan.
- [ ] **Step 3:** iomanip: kembali ke tampilan bawaan butuh `defaultfloat` **dan** `setprecision(6)`; verifikasi output dengan g++.
- [ ] **Step 4:** Run `npm run check:contoh -- call-stack cmath iomanip`. Expected: `0 masalah`.
- [ ] **Step 5:** Commit.

### Task 8: Verifikasi akhir dan status laporan

**Files:** `design/review/cpp-kualitas.md`

- [ ] **Step 1:** Run `npm run check:contoh` (semua), `npm run types:check`, `npm run lint`. Expected: `0 masalah`, tanpa error.
- [ ] **Step 2:** Tambahkan kolom/catatan "Status: diperbaiki (commit …)" untuk no. 1–17 di laporan, dan tandai keputusan bagian 5 yang sudah diambil.
- [ ] **Step 3:** Commit.
