# Visualisasi

Visualisasi langkah demi langkah untuk konsep yang punya **proses** (operasi stack, pencarian, pengurutan, penelusuran graph). Rancangan lengkapnya: `design/visualisasi.md`.

## Kapan dipakai

- Hanya untuk konsep yang berubah dari langkah ke langkah. Konsep statis cukup dengan tabel, `<MemoryBoxes>`, atau `<Flowchart>`.
- Taruh tepat **setelah** penjelasan atau tabel trace-nya, tanpa menghapus isi yang sudah ada.
- Data awal sama dengan contoh di materi. Semua visualisasi di bawah sudah memakai contoh materinya sebagai bawaan, jadi `<VisualisasiStack />` tanpa props biasanya sudah tepat.
- Semua prop opsional. `judul` mengganti judul bawaan.

## Katalog

### Struktur linear

| Komponen | Isi | Props |
| --- | --- | --- |
| `<VisualisasiStack />` | push, pop, top, size | `operasi="push(3) push(7) top pop size"` |
| `<VisualisasiQueue />` | enqueue, dequeue, front, back, size | `operasi` |
| `<VisualisasiLinkedList />` | Tambah depan/belakang, cari, hapus, telusuri | `jenis`: `semua` (bawaan, ada pilihan) \| `singly` \| `doubly` \| `circular-singly` \| `circular-doubly`; `operasi`: `telusuri` \| `depan` \| `belakang` \| `cari` \| `hapus`; `data="3 7 9"`; `nilai` |
| `<VisualisasiHashTable />` | Hash mainan (jumlah ASCII mod 10) dengan chaining | `operasi="tambah(budi,21) cari(dina) hapus(andi)"` |

### Pohon

| Komponen | Isi | Props |
| --- | --- | --- |
| `<VisualisasiTraversal />` | Preorder, inorder, postorder, level-order | `mode`: `semua` (bawaan) \| `preorder` \| `inorder` \| `postorder` \| `level-order` |
| `<VisualisasiBST />` | Sisip, cari, hapus | `awal="45 23 71"`, `operasi="sisip(11) cari(36) hapus(45)"` |
| `<VisualisasiHeap />` | Min-heap sebagai priority queue (pohon + array) | `operasi="push(35) push(20) pop"` |
| `<VisualisasiTrie />` | Sisip kata, cari kata, cek awalan | `operasi="sisip(kata) cari(kita) awalan(kat)"` |

### Graph dan grid

| Komponen | Isi | Props |
| --- | --- | --- |
| `<VisualisasiDFS />` | DFS rekursif atau dengan stack | `simpul={6}`, `sisi="1-2 1-3 2-4"`, `mulai={1}`, `mode`: `rekursif` (bawaan) \| `stack` |
| `<VisualisasiBFS />` | BFS dengan antrean, `dist`, rute | `simpul`, `sisi`, `mulai`, `tujuan` (menampilkan `induk` dan rute) |
| `<VisualisasiFloodFill />` | Menghitung ruangan di grid | `kasus`: `materi` \| `pintu-tertutup` \| `satu-ruangan` |
| `<VisualisasiLabirin />` | BFS jalur terpendek di labirin | `kasus`: `materi` \| `buntu` \| `terbuka` |

### Rekursi

| Komponen | Isi | Props |
| --- | --- | --- |
| `<VisualisasiCallStack />` | Call stack `faktorial(n)` | `n` (0–5, bawaan 4) |
| `<VisualisasiFibonacci />` | Pohon panggilan `fib(n)` | `n` (1–6, bawaan 5) |
| `<VisualisasiHanoi />` | Menara Hanoi | `cakram` (1–4, bawaan 3) |
| `<VisualisasiMemoisasi />` | Fibonacci dengan dan tanpa memo | `n` (1–6, bawaan 5), `mode`: `memo` (bawaan) \| `tanpa` |

### Pencarian dan pengurutan

| Komponen | Isi | Props |
| --- | --- | --- |
| `<VisualisasiPencarian />` | Pencarian linear dan biner | `metode`: `linear` \| `biner` (tanpa prop: pembaca bisa memilih); `kasus`: `ada` \| `tidak-ada` \| `paling-kiri` \| `paling-kanan` \| `tidak-urut` |
| `<VisualisasiBatasPencarian />` | Batas bawah dan batas atas | `jenis`: `bawah` \| `atas`; `kasus`: `kembar` \| `tidak-ada` \| `terkecil` \| `terbesar` |
| `<VisualisasiPengurutan />` | Bubble, selection, insertion sort | `algoritma`: `bubble` \| `selection` \| `insertion` (tanpa prop: bisa dibandingkan); `kasus`: `materi` \| `urut` \| `terbalik` \| `hampir` |
| `<VisualisasiMergeSort />` | Merge sort | `kasus`: `materi` \| `urut` \| `terbalik` \| `ganjil` |
| `<VisualisasiQuickSort />` | Quick sort (partisi Lomuto) | `kasus`: `materi` \| `urut` \| `terbalik` \| `kembar` |

### Machine Learning

| Komponen | Isi | Props |
| --- | --- | --- |
| `<VisualisasiPenurunanGradien />` | Penurunan gradien pada model `tebakan = w × x` (data materi Penurunan Gradien): panel kiri titik data, garis tebakan, dan selisihnya; panel kanan kurva loss (MSE), garis singgung (gradien), dan jejak `w` | `laju`: `kecil` (0,005) \| `pas` (0,03, bawaan) \| `besar` (0,1, meledak); pembaca juga bisa memilih di atas visualisasi |

## Membuat visualisasi baru

Cek dulu apakah salah satu di atas bisa dipakai dengan props lain. Jika tidak, visualisasi baru disusun dari tiga lapis yang sudah ada:

| Lapis | Lokasi | Isi |
| --- | --- | --- |
| **Logika langkah** | `src/lib/visualisasi/<nama>.ts` + `<nama>.test.ts` | Fungsi murni: data masukan → `Step<State>[]`. Setiap langkah berisi keadaan lengkap, `highlights` (id → peran warna), `caption` (1–2 kalimat Indonesia), `lines` (id baris pseudocode). TypeScript murni tanpa React, DOM, atau alias `@/`. Tipe di `src/lib/visualisasi/types.ts` |
| **Pengendali** | `Visualizer` di `src/components/visualisasi/visualizer.tsx` | Sudah menyediakan tombol Putar/Jeda/Sebelumnya/Berikutnya/Reset, kecepatan, pintasan keyboard, caption, pseudocode, legenda, daftar langkah teks, dan tempat editor data. **Selalu pakai ini**, jangan membuat pengendali sendiri |
| **Tampilan** | `src/components/visualisasi/<nama>-view.tsx` | Menggambar satu langkah. Pakai ulang tampilan yang ada sebelum membuat baru |

Tampilan dan bagian yang bisa dipakai ulang:

| Komponen | Untuk |
| --- | --- |
| `ArrayView` (`array-view.tsx`) | Satu baris sel array dengan penunjuk (`lo`, `mid`, `i`) yang bergeser dan animasi tukar |
| `TreeView` (`tree-view.tsx`) | Pohon apa pun: simpul, sisi, penanda, anak kosong |
| `GraphView` (`graph-view.tsx`) | Graph tak berarah, sisi yang sedang dilalui, label `u`/`v` |
| `GridView` (`grid-view.tsx`) | Grid karakter (dinding, lantai, angka jarak) |
| `StackView`, `QueueView`, `LinkedListView`, `HashTableView`, `DfsView`, `BfsView` | Tampilan khusus struktur masing-masing |
| `ChoicePicker`, `PickerStack` (`choice-picker.tsx`) | Baris pilihan (algoritma, kasus) dengan opsi "Acak" |
| `NumberPicker` (`number-picker.tsx`) | Pilihan satu angka kecil (`n`, jumlah cakram) |
| `OperationStrip`, `OperationChips`, `EditorMessage`, `editorButton`, `editorInput` (`tree-editor.tsx`) | Daftar operasi dan editor operasi |
| `resolveGraphSetup`, editor graph (`graph-editor.tsx`) | Mengubah props MDX graph menjadi data, dengan cadangan jika salah ketik |
| `PanelLabel`, `AdjacencyStrip` (`graph-panels.tsx`) | Panel samping: label dan daftar tetangga |
| `Caption` (`visualizer.tsx`) | Teks dengan `backtick` menjadi kode |

Langkah membuatnya:

1. Tulis logika langkah dan ujinya. Uji membandingkan hasil akhir dengan implementasi biasa. `npm test` harus lolos.
2. Buat komponen `Visualisasi<Nama>` yang memanggil `Visualizer` dengan tampilan yang ada atau tampilan baru.
3. Props berbahasa Indonesia, semuanya opsional, bawaannya contoh dari materi. Prop yang salah ketik dilaporkan saat development dan diganti data materi, bukan membuat halaman error.
4. Daftarkan di file `keluarga-*.tsx` yang sesuai (atau buat keluarga baru untuk subjek baru, lalu tambahkan ke `registry.tsx`).
5. Tambahkan barisnya ke katalog di berkas ini dan ke tabel visualisasi di `README.md` proyek.

Aturan warna: setiap sorotan memakai **peran warna** dari [`design-tokens.md`](design-tokens.md#peran-warna-visualisasi), tidak pernah warna bebas.
