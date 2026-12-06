# Review kualitas seri C++

Tanggal: 5 Desember 2026. Cakupan: seluruh 50 halaman `content/docs/cpp/` (±48 ribu baris).

## Kesimpulan

| Pertanyaan | Jawaban singkat |
| --- | --- |
| **Sudah benar?** | **Ya, sangat akurat.** 432 contoh kode lolos `npm run check:contoh` tanpa satu masalah pun. Reviewer menghitung ulang ratusan trace, tabel, dan output; hampir semuanya cocok. Ada **17 kesalahan isi** yang terverifikasi, tidak ada yang fatal, semuanya lokal (satu kalimat, satu angka, satu contoh). |
| **Mudah dipahami?** | **Ya, umumnya baik (nilai keterbacaan rata-rata 4,3 dari 5 untuk materi utama).** Kekuatannya: contoh konkret, trace langkah demi langkah, perbandingan C++/Python, visualisasi. Masalah yang berulang: beberapa konsep **dipakai sebelum diajarkan** (`break`, `size_t`, iterator/`auto`/`pair`, `class` di versi Python, runtime error). |
| **Lengkap?** | **Struktur data & algoritma: sangat lengkap** untuk CS1/CS2. **"Menulis program sungguhan" belum**: berkas/CSV, exception, class & objek, modul/`import`/`pip`, dan pengujian belum ada, padahal kelimanya CS Core (ACM CS2023) dan bekal langsung seri Machine Learning. |
| **Kedalaman per materi?** | Bagus di matriks, hash table, operator bitwise, BFS. Halaman yang paling bisa diperdalam: perulangan bersarang, fungsi, array & vector, string, map & set. |

## Cara review

- `npm run check:contoh`: mengompilasi dan menjalankan semua contoh, membandingkan output C++ dan Python. Hasil: **432 contoh, 0 masalah**.
- 8 reviewer membaca semua halaman utuh, dibagi per modul, dengan kriteria kebenaran, keterbacaan, kepatuhan `.ai/rules`, kedalaman, dan kelengkapan topik. 1 reviewer memetakan seluruh seri terhadap CS Core ACM CS2023 (SDF dan AL) dan kebutuhan seri ML.
- Setiap temuan **kebenaran** berlabel sedang diverifikasi ulang secara manual (membaca baris aslinya, menjalankan kode dengan g++ 13 dan Python 3.12). Satu angka dari reviewer ternyata salah dan sudah dikoreksi (lihat no. 13).
- Rincian lengkap per kelompok, termasuk semua temuan ringan dan usulan pendalaman per halaman: [`cpp/`](cpp/).

| Kelompok | Halaman | Sedang | Ringan | Perlu dicek | Lampiran |
| --- | --- | --- | --- | --- | --- |
| G1 | Pengantar, Pengenalan, Dasar | 7 | 16 | 0 | [g1](cpp/g1-pengenalan-dasar.md) |
| G2 | Alur program, Fungsi, Debugging | 7 | 13 | 1 | [g2](cpp/g2-alur-fungsi-debugging.md) |
| G3 | Array, String, Matriks, Struct | 6 | 17 | 0 | [g3](cpp/g3-array-string-matriks-struct.md) |
| G4 | Stack, Queue, Linked list, Map & set, Hash table | 1 | 20 | 0 | [g4](cpp/g4-stack-sampai-hash-table.md) |
| G5 | Rekursi, Pengurutan, Pencarian, D&C | 3 | 13 | 0 | [g5](cpp/g5-algoritma.md) |
| G6 | Tree, BST, Heap | 1 | 14 | 0 | [g6](cpp/g6-tree-bst-heap.md) |
| G7 | Trie, Graph, DFS, BFS | 2 | 13 | 1 | [g7](cpp/g7-trie-graph-dfs-bfs.md) |
| G8 | 12 pendalaman, 5 pustaka | 5 | 14 | 1 | [g8](cpp/g8-pendalaman-pustaka.md) |
| G9 | Kelengkapan seri | – | – | – | [g9](cpp/g9-kelengkapan.md) |
| **Total** | 50 | **32** | **120** | **3** | |

Tidak ada temuan **kritis**.

## 1. Kesalahan isi yang terverifikasi (perbaiki semua)

| # | Lokasi | Masalah | Perbaikan | Status |
| --- | --- | --- | --- | --- |
| 1 | `(fungsi)/fungsi.mdx:247` | Menganjurkan `a = tambahSatu(a);`, padahal `tambahSatu` di atasnya `void`; baris itu tidak terkompilasi | Tunjukkan versi `int tambahSatu(int x) { return x + 1; }` | Diperbaiki (`1e255fd`) |
| 2 | `(debugging)/membaca-error-dan-debugging.mdx:29` | Salah ketik nama variabel disebut ketahuan "sebelum dijalankan" di Python | Di Python itu `NameError` saat baris dijalankan (runtime). Pisahkan contoh per bahasa | Diperbaiki (`1e255fd`) |
| 3 | `(dasar)/operator-aritmatika.mdx:199`, `:259` | "Prioritas sama → kiri ke kanan" tidak berlaku untuk `**`: `2 ** 3 ** 2` = 512, `-2 ** 2` = -4 | Tambahkan pengecualian `**` (dari kanan, lebih kuat dari minus di depan) | Diperbaiki (`724c94f`) |
| 4 | `(dasar)/operator-aritmatika.mdx:116` | "`1` berarti ganjil": di C++ `-3 % 2` = `-1` | Ajarkan `n % 2 != 0` untuk ganjil, beri catatan bilangan negatif | Diperbaiki (`724c94f`) |
| 5 | `(dasar)/variabel-dan-tipe-data.mdx:40` | "Pengisian nilai pertama kali disebut inisialisasi", tetapi `umur = 19;` di bawahnya disebut penugasan | Inisialisasi = memberi nilai **saat dideklarasikan** | Diperbaiki (`724c94f`) |
| 6 | `(pengenalan)/algoritma-dan-flowchart.mdx:36` | Contoh "effective" ("tuliskan semua bilangan prima") sebenarnya melanggar "finite" | Ganti, misalnya "bagi dengan bilangan yang paling mendekati nol" atau "tebak angka yang dipikirkan teman" | Diperbaiki (`724c94f`) |
| 7 | `(algoritma)/algoritma-pengurutan.mdx:737` | Bubble sort dengan `>=` pada `2 2 3 8` disebut menghasilkan 1 pertukaran; sebenarnya 3 (setiap putaran menukar kedua angka 2, berhenti lebih awal tidak pernah terjadi) | Ganti jadi 3 dan jelaskan kenapa | Diperbaiki (`dccb964`) |
| 8 | `(algoritma)/divide-and-conquer.mdx:1483` | `5 -3 4` (indeks 1–3) disebut melintasi titik tengah; rentang itu sepenuhnya di bagian kiri | Rentang terbaik ditemukan oleh rekursi kiri; rentang melintas terbaik di tingkat teratas bernilai 3 | Diperbaiki (`dccb964`) |
| 9 | `(tree-dan-graph)/binary-search-tree.mdx:996` | "Di node 11 fungsi tidak turun ke kiri": node 11 tidak pernah dikunjungi | Pemangkasan terjadi di node 23 (`23 < 25`, subtree kiri dilewati) | Diperbaiki (`493071d`) |
| 10 | `(tree-dan-graph)/trie.mdx:859` | "indeks 3 tetap berarti elemen ketiga" | Elemen **keempat** | Diperbaiki (`493071d`) |
| 11 | `(tree-dan-graph)/dfs.mdx:830` | Rantai 100.000 simpul disebut crash; terbukti hanya crash dengan `-O0`. Dengan `-O1` (dipakai Playground dan `check:contoh`) dan `-O2` berjalan normal. 1.000.000 simpul crash di semua level | Pakai 1.000.000, atau sebut bahwa batasnya bergantung pada optimasi compiler | Diperbaiki (`493071d`) |
| 12 | `pendalaman/call-stack.mdx:171-196` | Array lokal 40 MB disebut crash; terbukti hanya di `-O0`, di `-O1` mencetak `1` (compiler membuang array yang tidak terpakai) | Isi seluruh array dari input agar tidak bisa dibuang, atau jelaskan perilakunya | Diperbaiki (`2fd8cd2`) |
| 13 | `(tree-dan-graph)/bfs.mdx:654` | Grid 15 × 15 disebut "lebih dari lima juta"; jumlah sebenarnya C(30,15) − 1 = **155.117.519** (rumus yang sama dengan 184.755 untuk 10 × 10) | "lebih dari 155 juta" | Diperbaiki (`493071d`) |
| 14 | `pustaka/cmath.mdx:33` | Padanan `fmod` ditulis `%` Python; untuk negatif berbeda: `fmod(-7.5, 2)` = -1.5, `-7.5 % 2` = 0.5 | Padanannya `math.fmod` | Diperbaiki (`2fd8cd2`) |
| 15 | `pustaka/iomanip.mdx:193-198` | `defaultfloat` disebut mengembalikan tampilan semula; presisi tetap 2, `3.14159` tercetak `3.1` | Tambahkan `setprecision(6)` untuk benar-benar kembali ke bawaan | Diperbaiki (`2fd8cd2`) |
| 16 | `(tree-dan-graph)/heap-dan-priority-queue.mdx:489` | Priority queue "bisa diwujudkan dengan … `set`": `set` membuang nilai kembar | `multiset` | Diperbaiki (`493071d`) |
| 17 | `pustaka/cmath.mdx:96` | `abs` untuk `int` disebut "resmi di `<cstdlib>`" | Sejak C++17 `<cmath>` juga mendeklarasikannya; cukup `<cmath>` | Diperbaiki (`2fd8cd2`) |

## 2. Pola masalah lintas halaman

### a. Aturan "Kesalahan yang sering terjadi" tidak cocok dengan isi

`.ai/rules/materi.md` mewajibkan bagian `## Kesalahan yang sering terjadi` sebelum Rangkuman. Kenyataannya **18 dari 32** materi utama tidak punya judul bagian itu, termasuk `stack.mdx` yang dijadikan contoh di aturan. Di halaman yang punya, banyak subbagian tidak punya kode `✗` dan perbaikannya. Ini perlu **keputusan** (lihat bagian 5).

### b. Konsep dipakai sebelum diajarkan

| Konsep | Dipakai pertama di | Diajarkan di |
| --- | --- | --- |
| `break` | `perulangan.mdx:218` (pola do-while Python) | `perulangan.mdx:238` |
| Runtime error | `bahasa-pemrograman.mdx` Soal 9 | badan materi hanya membahas syntax dan logic error |
| Flowchart perulangan, tabel trace | `algoritma-dan-flowchart.mdx` Soal 4, 8 | tidak di badan materi |
| `size_t`, `string::npos` | `string.mdx:161`, `:171` | tidak dijelaskan |
| `string("apel") < "jeruk"`, literal vs `std::string` | `string.mdx:96` | tidak dijelaskan |
| iterator, `->`, `pair`, `end()`, `auto` sekaligus | `map-dan-set.mdx:122` (satu paragraf) | — |
| `class` + method di versi Python | `stack.mdx`, `queue.mdx`, `linked-list.mdx`, `tree.mdx`, … | `struct.mdx:110` sengaja melewatinya |
| `import` modul Python | belasan halaman | tidak dijelaskan |
| Peringatan `long long x = a * b` tetap meluap | `variabel-dan-tipe-data.mdx` Soal 8–9 | saran di `:199` tanpa peringatan |
| Pencarian biner gaya setengah terbuka `[lo, hi)` | `lower_bound`, `bisect` | `algoritma-pencarian.mdx:182-188` menyebut `lo < hi` dan `hi = n` salah secara mutlak |

### c. Istilah tidak konsisten dengan glossary

- `tree.mdx` memakai "edge" dan "parent"; glossary dan `graph.mdx` memakai "sisi" dan "induk".
- "memory leak" ditulis tanpa padanan "memori bocor"; "Priority queue" dipakai lagi setelah "antrean prioritas" diperkenalkan.
- Istilah yang dipakai tetapi belum ada di glossary: load factor, bucket, separate chaining, rehash, dangling pointer, successor, complete binary tree, sift up/down, adjacency list/matrix, flood fill, bipartit, urutan topologis, iterator.

### d. Jenis Callout

- `struct.mdx:242`: "for-each menghasilkan salinan" memakai `info`, padahal ini jebakan yang membuat hasil salah diam-diam (seharusnya `warning`), dan perbaikannya (`for (T& x : v)`) tidak disebut.
- Beberapa Callout di `linked-list.mdx` lebih dari 3 kalimat.

## 3. Usulan pendalaman (yang paling berdampak)

Semua usulan per halaman ada di lampiran. Ini yang paling penting, per modul:

| Halaman | Usulan |
| --- | --- |
| variabel-dan-tipe-data | Galat bilangan pecahan: `0.1 + 0.2 != 0.3`, bandingkan dengan toleransi. Tidak ada di seluruh seri. ✅ Bagian baru + pendalaman `bilangan-pecahan` (`fe56a4b`) |
| operator-aritmatika | Pembagian dengan nol (C++ vs Python). ✅ (`257f3b7`) |
| operator-perbandingan-dan-logika | Truthiness Python, De Morgan di badan materi. ✅ Juga perbandingan `double` dengan toleransi (`633c1db`) |
| percabangan | Scope blok (C++ vs Python), dangling else. ✅ Juga kondisi bukan `bool`, `==` pada `double`, variabel di dalam `case` (`60c61fc`) |
| perulangan-bersarang | Menghitung langkah n(n+1)/2 pada perulangan segitiga; flag yang harus di-reset per putaran. ✅ Juga pola pasangan `i < j` (`260524c`) |
| fungsi | `print` vs `return`, scope, overloading, tautan ke call stack. ✅ Juga `UnboundLocalError`, mengembalikan beberapa nilai, argumen bernama (`d2bf0c8`) |
| membaca-error-dan-debugging | Debugger (breakpoint, step), `assert`, `.at()`, linker error. ✅ Juga `-D_GLIBCXX_DEBUG`, error Python lain, pendalaman `debugger`, `stress-test` (`f4436ab`), `membaca-diff` (`cb09eb3`) |
| array-dan-vector | ✅ `c1570b0`. Salinan vs alias, `for (int& x : v)`, nilai awal array lokal |
| string | C-string vs `std::string`, `size_t`/`npos`, sekilas Unicode |
| queue | ✅ `7bb662d` (plus tabel biaya operasi). Circular queue dari array |
| map-dan-set | ✅ `e7a359b`. `at()`, `lower_bound`/`upper_bound`, multiset |
| algoritma-pengurutan | ✅ `0df577b` (tabel terbaik/rata-rata/terburuk dan invarian; contoh ketidakstabilan selection sort sudah ada). Kasus terbaik tiap algoritma, contoh ketidakstabilan selection sort |
| algoritma-pencarian | ✅ `7c06ffc`. Gaya rentang setengah terbuka, invariant sebagai alat memeriksa kode |
| divide-and-conquer | ✅ `4d995ba` (partisi tiga arah). Quick sort dengan banyak nilai kembar |
| binary-search-tree | ✅ `f26c4aa` (`lower_bound` pada `set` ada di map-dan-set `e7a359b`). Floor/ceil, `lower_bound` pada `set` |
| heap-dan-priority-queue | ✅ `f95dfc0` (pembanding struct di pendalaman lambda-dan-pembanding). Lazy deletion, pembanding untuk struct |
| dfs | ✅ `8a65693`. Siklus graph berarah (tiga status) dan urutan topologis, naik dari soal ke badan materi |
| bfs | ✅ `f95dfc0`. Dijkstra sebagai pendalaman (heap dan `Edge` sudah ada) |
| pendalaman/undefined-behavior | ✅ lima item sudah ada sebelumnya; ditambah `end()`, iterator tidak berlaku, wadah kosong, array lokal di `4869759`. Lengkapi daftar UB yang ditautkan dari materi utama (fungsi tanpa `return`, `top`/`pop` pada wadah kosong, pembanding `<=` di `sort`, geser ≥ lebar bit, struct tanpa nilai awal) |
| pendalaman/pointer | ✅ sudah dibingkai ulang sebelum putaran ini (paragraf pembuka menyebut fungsi, array, linked list); tidak diubah. Bingkai ulang agar juga cocok sebagai prasyarat Fungsi dan Array, bukan hanya Linked list |

## 4. Kelengkapan: celah topik

Patokan: CS Core ACM CS2023 (SDF dan AL) dan bekal seri Machine Learning. Peta lengkap: [g9-kelengkapan](cpp/g9-kelengkapan.md).

| Topik | Prioritas | Bentuk yang diusulkan | Catatan |
| --- | --- | --- | --- |
| Berkas & CSV (`fstream`, `with open`, `csv`) | **tinggi** | Materi utama baru | ✅ `7a937c3` (modul Membangun Program; Playground C++ kini punya sistem berkas di memori, `4f3df9e`) |
| Exception (`try/except/raise`, `try/catch/throw`) | **tinggi** | Materi utama baru | ✅ `407bd6c`. Playground dan `check:contoh` mengompilasi C++ dengan `-fno-exceptions`, jadi contoh `try/catch` C++ **tidak bisa dijalankan** di situs. Perlu keputusan: Python saja yang runnable, atau ubah konfigurasi compiler |
| Class & objek (method, constructor, `self`, pewarisan dasar) | **tinggi** | Materi utama baru setelah Struct | ✅ `4c29e2f`. Versi Python banyak halaman sudah memakai `class`; PyTorch butuh `nn.Module`, scikit-learn butuh `.fit()` |
| Modul, `import`, multi-berkas, `pip`/venv | **tinggi** | Materi utama + pendalaman | ✅ `7a937c3`, tautan dari `import` pertama `c1fc8be`. `import` sudah dipakai di belasan halaman |
| Pengujian (`assert`, test case) | **tinggi** | Materi utama kedua di modul Debugging | ✅ `35c705c`. Cara paling langsung memeriksa kode AI |
| Python idiomatik (comprehension, `enumerate`, `zip`, `lambda`, slicing) | sedang (tinggi untuk ML) | Materi "jembatan ke Python" atau halaman pembuka seri ML | ✅ Materi "Python untuk ML" di awal seri ML |
| Galat bilangan pecahan | sedang | Bagian di variabel + pendalaman `bilangan-pecahan` | ✅ `fe56a4b` |
| Lambda & pembanding (C++) | sedang | Pendalaman | ✅ `f95dfc0`. Lambda tidak muncul di seluruh seri |
| Pemrograman dinamis | sedang | Materi utama setelah Divide & Conquer | ✅ `c052cf7`. Sekarang hanya ada di pendalaman Memoisasi |
| Greedy | sedang | Materi utama atau bagian baru | ✅ `c052cf7`. Tidak disebut sama sekali, padahal dipakai diam-diam di beberapa soal |
| Urutan topologis, siklus berarah | sedang | Bagian di DFS/BFS | ✅ `8a65693` |
| Dijkstra | sedang | Pendalaman dari BFS | ✅ `f95dfc0` |
| Debugger IDE, invariant, git dasar (membaca `diff`) | sedang | Bagian/pendalaman | invariant ✅ `7c06ffc`, `0df577b`; debugger ✅ `f4436ab`, membaca diff ✅ `cb09eb3` |
| `stringstream`, iterator/`auto`/`pair`, `<random>` | sedang–rendah | Pustaka | ✅ `8ea1bee` |
| MST, union-find, Big-Θ/Ω, P vs NP | rendah | Pendalaman singkat | Big-Θ/Ω ✅ `bede052` (plus kompleksitas ruang); MST, union-find, P vs NP belum |

Sengaja tidak perlu: automata/teori komputasi, rotasi AVL/red-black, OOP C++ lanjutan, algoritma string lanjutan (alasan di lampiran g9).

## 5. Keputusan yang dibutuhkan

1. ✅ **Diputuskan: aturan dilonggarkan** (`648b355`; wajib jika ada 3 jebakan atau lebih). **Aturan `## Kesalahan yang sering terjadi`**: wajibkan dan tambahkan ke 18 halaman, atau ubah aturan menjadi "jebakan boleh tersebar di bagian konsep, asal tiap jebakan punya ✗ dan perbaikan"?
2. ✅ **Diputuskan: semua diperbaiki** (lihat kolom Status di bagian 1). **17 kesalahan isi**: perbaiki semuanya sekarang (sekitar satu commit kecil)?
3. ✅ **Diputuskan: diperbaiki sekarang** untuk temuan di rencana `design/plans/2026-12-05-perbaikan-review-cpp.md`; sisanya bersama materi baru. **Konsep sebelum diajarkan dan istilah glossary**: perbaiki sekarang, atau bersamaan dengan penulisan materi baru?
4. ✅ **Diputuskan: kelimanya di seri C++** (class setelah Struct, pengujian di Debugging, exception/berkas/modul di modul baru Membangun Program); seri ML dibuka dengan "Python untuk ML". **Materi baru prioritas tinggi** (berkas, exception, class, modul, pengujian): ditulis di seri C++ sebelum seri ML, atau sebagian dipindah ke awal seri ML sebagai "Python untuk ML"?
5. ✅ **Diputuskan: Playground tetap `-fno-exceptions`**; contoh `try/catch` C++ diberi `run="none"` dan versi Python-nya ditulis sebagai blok yang bisa dijalankan (aturan di `.ai/rules/materi.md`). **Exception di C++**: hanya Python yang bisa dijalankan, atau aktifkan exception di compiler Playground (perlu cek dukungan YoWASP Clang)?

## 6. Status perbaikan lanjutan (2026-12-05)

- **Semua temuan [kebenaran], [keterbacaan], [istilah], dan [aturan] di laporan g1–g8** sudah ditangani (commit `d012474`–`6c42968`), lalu diperiksa dua reviewer baru dan temuannya diperbaiki (`53e6ab3`, commit sesudahnya). Temuan "tidak ada `## Kesalahan yang sering terjadi`" diselesaikan menurut aturan baru di `.ai/rules/materi.md` langkah 4.
- **Pola 2b–2d** selesai, kecuali `class` dan `import` di versi Python, yang menunggu materi baru (bagian 4).
- Usulan pendalaman (bagian 3), celah topik (bagian 4), dan keputusan 4–5 kemudian dikerjakan; lihat bagian 7.
- **Sumber:** Knuth (TAOCP) kini terdaftar dengan lisensi `'Hak cipta'` (hanya rujukan) dan dipakai di Algoritma & Flowchart.

## 7. Status pendalaman dan materi baru (2026-12-06)

- Bagian 3 dan 4 dikerjakan tiga agen paralel lalu digabung: pendalaman Pengenalan–Debugging (`fe56a4b`–`9d81cc5`), Struktur Data–Tree & Graph plus DP, greedy, Dijkstra, lambda, pustaka baru (`c052cf7`–`192be1e`), dan lima materi utama baru (`4c29e2f`–`35c705c`).
- Usulan sedang dari lampiran g3/g4/g6/g7 dan pendalaman prioritas rendah (agen cpp-d):
  - ✅ infix → postfix: `pendalaman/infix-ke-postfix`, plus tabel biaya di Stack (`5bf071a`)
  - ✅ dummy head, sisip/hapus di posisi i: `pendalaman/node-bayangan` (`5fd8c23`)
  - ✅ hash untuk pair/struct: bagian baru di Hash Table (`38c0db0`)
  - ✅ tetangga 8 arah: Matriks dan DFS/flood fill (`91508ff`)
  - ✅ `insert`/`erase`/`replace`/`reverse` string (`88f1a40`)
  - ✅ preorder iteratif di Tree, pohon ekspresi: `pendalaman/pohon-ekspresi` (`897b47c`)
  - ✅ sisip BST iteratif (`ac31210`)
  - ✅ intuisi build-heap O(n) di pembahasan Heap (`cdd6da0`)
  - ✅ BFS per lapis dan BFS pada graph berarah (`46471c8`)
  - ✅ DFS semua jalur dengan runut-balik (`b11d07a`)
  - ✅ trie array 26 dan trie pointer: `pendalaman/trie-array-dan-pointer` (`9d976f5`)
  - ✅ union-find dan MST (Kruskal, Prim): `pendalaman/union-find`, `pendalaman/mst` (`4880684`)
  - ✅ P vs NP: `pendalaman/p-dan-np` (`7228810`)
  - ✅ BST kunci–nilai dan penghitung nilai kembar: `pendalaman/bst-sebagai-map` (`27972c8`)
- **Masih terbuka:** visualisasi tabel DP dan Dijkstra (butuh `npm run build` dan pemeriksaan visual di `npm run dev`, yang tidak bisa dijalankan agen).
