# Kelengkapan seri C++

## Ringkasan

Seri C++ (50 berkas di `content/docs/cpp/`) sudah sangat kuat di sisi **struktur data dan algoritma**. Hampir semua topik CS Core AL-Foundational dan SDF-Data-Structures tercakup dengan dalam: array sampai trie, hash table dengan chaining, open addressing, dan rehash, heap, BST, DFS/BFS, merge/quick sort, serta rekursi dan memoisasi. Dasar bahasa (tipe, operator, percabangan, perulangan, fungsi, I/O konsol) juga lengkap. Debugging dan "memeriksa kode AI" sudah punya halaman sendiri.

Celah terbesar ada di sisi **"menulis program sungguhan"**, yang justru termasuk CS Core SDF-Fundamentals dan menjadi bekal seri ML/DL:

1. tidak ada **berkas/CSV** (SDF-Fundamentals #5);
2. tidak ada **exception** (`try/except`, `try/catch`, `raise/throw`) (SDF-Fundamentals #9);
3. **class dan objek** sengaja dilewati (`struct.mdx` baris 110: "OOP ... tidak dibahas di sini"), padahal CS2023 memasukkannya ke CS Core dan PyTorch mewajibkan subclass `nn.Module`;
4. **modul, `import`, program multi-berkas, `pip`/virtual env** belum dijelaskan, padahal `import` sudah dipakai di belasan halaman;
5. **pengujian** baru berupa kebiasaan informal, tanpa `assert` atau test case yang terstruktur.

Di sisi AL, celah CS Core yang tersisa adalah algoritma greedy, shortest path berbobot (Dijkstra), dan MST. Dijkstra baru disebut di `bfs.mdx`, sedangkan MST belum muncul sama sekali. Big-Θ/Ω, P/NP, dan invarian (kebenaran algoritma) juga belum ada. Untuk seri ini, celah AL tersebut prioritasnya lebih rendah daripada celah SDF di atas.

**Sumber daftar topik.** Daftar CS2023 diambil dari dokumen resmi *Computer Science Curricula 2023* (ACM/IEEE-CS/AAAI), versi HTML di https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm. Unit yang dipakai: SDF-Fundamentals, SDF-Data-Structures, SDF-Algorithms, SDF-Practices, SDF-SEP, AL-Foundational, AL-Strategies, AL-Complexity, AL-Models (CS Core #6), dan AL-SEP. Hanya topik **CS Core** yang dipetakan. Topik KA Core yang kebetulan tercakup diberi tanda.

## Peta cakupan

Singkatan berkas: `(dasar)/…`, `(alur-program)/…`, dan seterusnya, relatif terhadap `content/docs/cpp/`.

| Area CS2023 / topik | Status (lengkap / sebagian / belum) | Di halaman mana | Catatan |
| --- | --- | --- | --- |
| **SDF-Fundamentals** 1. Variabel, tipe primitif, ekspresi | lengkap | `(dasar)/variabel-dan-tipe-data.mdx`, `(dasar)/operator-aritmatika.mdx`, `(dasar)/operator-perbandingan-dan-logika.mdx`, `(dasar)/operator-bitwise.mdx`, `pendalaman/bilangan-biner.mdx` | Overflow, casting, dan urutan operasi ada. **Galat pecahan (`0.1 + 0.2`) belum dibahas**: grep `0.3000`/`epsilon`/`presisi` tidak menemukan apa pun. |
| 2. Cara kerja program imperatif: state, alur kendali | lengkap | `(pengenalan)/algoritma-dan-flowchart.mdx`, `(alur-program)/perulangan.mdx` (§Menelusuri dengan tabel trace), `(debugging)/membaca-error-dan-debugging.mdx` (§Tabel trace) | |
| 3. Penugasan, percabangan, perulangan, I/O dasar | lengkap | `(dasar)/input-dan-output.mdx`, `(alur-program)/percabangan.mdx`, `(alur-program)/perulangan.mdx`, `(alur-program)/perulangan-bersarang.mdx`, `pustaka/getline.mdx`, `pustaka/iomanip.mdx`, `pendalaman/buffer.mdx` | |
| 4. Fungsi, parameter, scope, abstraksi, **method/class, enkapsulasi** | sebagian | `(fungsi)/fungsi.mdx` (scope, nilai bawaan, salinan), `pendalaman/pass-by-value-dan-reference.mdx`, `pendalaman/pointer.mdx`, `(struktur-data)/struct.mdx` | Class dengan method, constructor, `public/private`, dan pewarisan **sengaja tidak dibahas** (`struct.mdx` §Padanannya di Python: `class`). Padahal versi Python dari `stack.mdx`, `queue.mdx`, `linked-list.mdx`, `tree.mdx`, dan lainnya sudah memakai `class` dengan `def ...(self)` tanpa penjelasan. Learning outcome CS Core #7: "create simple classes and instantiate objects". |
| 5. Input/output dengan **berkas** dan API | belum | – | grep `ifstream`/`open(`/`csv`/`with open`/`json`: 0 hasil. |
| 6. Tipe terstruktur: sequence, asosiatif, set, tuple | lengkap | `(struktur-data)/array-dan-vector.mdx`, `(struktur-data)/map-dan-set.mdx`, `(struktur-data)/struct.mdx`, `pustaka/vector.mdx` | Tuple Python dipakai dan diterangkan sekilas di `(tree-dan-graph)/bfs.mdx` (§BFS pada labirin grid) dan `(tree-dan-graph)/graph.mdx`, belum punya penjelasan sendiri. `pair` C++ dipakai di `map-dan-set.mdx` dan `heap-dan-priority-queue.mdx`. |
| 7. Pustaka bawaan bahasa | sebagian | `pustaka/*.mdx` (getline, cmath, iomanip, vector, algorithm), `pendalaman/baris-ajaib.mdx` (§`#include`) | Pustaka C++ cukup. Di Python, `import` (`collections`, `heapq`, `bisect`, `functools`, `dataclasses`, `math`) hanya **dipakai**. Cara kerja modul/`import`, modul buatan sendiri, dan `pip` belum dijelaskan. |
| 8. Rekursi | lengkap | `(algoritma)/rekursi.mdx`, `pendalaman/call-stack.mdx`, `pendalaman/memoisasi.mdx`, `(algoritma)/divide-and-conquer.mdx` | |
| 9. Menangani runtime error (**exception handling**) | sebagian | `(debugging)/membaca-error-dan-debugging.mdx` (§Runtime error di C++, §Membaca pesan error Python), `pendalaman/undefined-behavior.mdx`, `pendalaman/buffer.mdx` (§Saat input gagal) | Membaca traceback sudah ada. `try/except/raise` dan `try/catch/throw` belum ada sama sekali (grep 0 hasil). |
| 10. Konsep error, testing, debugging | sebagian | `(debugging)/membaca-error-dan-debugging.mdx` (§Tiga jenis kesalahan, §Teknik debugging 1–5) | Debugging sudah kuat. Testing masih informal: "uji dengan kasus batas" dan "uji setiap fungsi secara terpisah". Belum ada `assert`, test case yang ditulis sebagai kode, atau pembahasan keterbatasan testing. |
| 11. Dokumentasi/komentar tingkat program & modul | sebagian | `(dasar)/input-dan-output.mdx` (§Komentar) | Belum ada docstring atau komentar spesifikasi fungsi/modul. |
| 12. Pola pikir keamanan | sebagian | `pendalaman/undefined-behavior.mdx`, `(debugging)/membaca-error-dan-debugging.mdx` (sanitizer, callout "Etika dan keamanan"), `(struktur-data)/array-dan-vector.mdx` (§Indeks di luar batas) | Belum ada validasi input atau prinsip "jangan percaya input" yang dibahas secara eksplisit. |
| **SDF-Data-Structures** 1. ADT list, stack, queue, set, map | lengkap | `(struktur-data)/stack.mdx`, `queue.mdx`, `linked-list.mdx`, `map-dan-set.mdx`, `hash-table.mdx` | Istilah "ADT/tipe data abstrak" tidak pernah dipakai (grep 0). Bisa ditambah satu paragraf. |
| 2. Memilih struktur data | lengkap | `map-dan-set.mdx` (§Memilih struktur yang tepat), `hash-table.mdx` (§Memilih `map` atau `unordered_map`), `pendalaman/variasi-linked-list.mdx` (§Memilih variasi), `linked-list.mdx` (§`std::list` dan perbandingan dengan array) | |
| 3. Dampak performa pilihan struktur | lengkap | `pendalaman/kompleksitas-waktu.mdx` (§Contekan), `queue.mdx` (§Kenapa tidak memakai list atau vector saja?) | |
| 4. String & pemrosesan teks | lengkap | `(struktur-data)/string.mdx`, `pustaka/getline.mdx`, `(tree-dan-graph)/trie.mdx` | `split`/`join` dipakai di banyak halaman. Regex tidak ada (KA Core, wajar). |
| **SDF-Algorithms** 1. Konsep algoritma & efisiensi | lengkap | `(pengenalan)/algoritma-dan-flowchart.mdx`, `pendalaman/kompleksitas-waktu.mdx` | |
| 2. Algoritma umum: sorting, searching, traversal tree & graph | lengkap | `(algoritma)/algoritma-pengurutan.mdx`, `algoritma-pencarian.mdx`, `divide-and-conquer.mdx`, `(tree-dan-graph)/tree.mdx` (§Menelusuri tree), `dfs.mdx`, `bfs.mdx` | |
| 3. Dampak algoritma pada efisiensi waktu-ruang | sebagian | `kompleksitas-waktu.mdx`, `divide-and-conquer.mdx` (§Memori tambahan), `memoisasi.mdx`, `trie.mdx` (§Harga memori) | Kompleksitas ruang belum dibahas sebagai konsep tersendiri. |
| **SDF-Practices** 1. Testing dasar & desain test case | sebagian | `(debugging)/membaca-error-dan-debugging.mdx` (§3. Uji dengan kasus batas, §4. Uji setiap fungsi) | Lihat SDF-Fundamentals #10. |
| 2. IDE & **debugger** | belum | `index.mdx` hanya menyebut VS Code di tabel "Yang kamu butuhkan" | Breakpoint, step, dan watch belum ada (grep `breakpoint`/`debugger` 0). |
| 3. Gaya pemrograman yang mudah dibaca | sebagian | `variabel-dan-tipe-data.mdx` (§Aturan penamaan, §Hindari magic number), `input-dan-output.mdx` (§Komentar), `(fungsi)/fungsi.mdx` (§Contoh lengkap: memecah program menjadi fungsi) | Belum ada pedoman gaya (indentasi, PEP 8, panjang fungsi). |
| 4. Spesifikasi fungsi/modul dalam bahasa alami | sebagian | `(pengenalan)/algoritma-dan-flowchart.mdx` (§Bahasa alami, §Pseudocode) | Belum ada spesifikasi fungsi (masukan, keluaran, prasyarat). |
| **SDF-SEP** 1. HKI atas program | belum | – | Lisensi kode, termasuk kode dari AI atau internet. |
| 2. Plagiarisme & integritas akademik | sebagian | `(debugging)/membaca-error-dan-debugging.mdx` (callout "Etika dan keamanan") | Satu kalimat. |
| 3–4. Tanggung jawab & etika programmer | sebagian | idem, plus rangkuman "Kode dari AI tetap tanggung jawabmu" | |
| **AL-Foundational** 1. ADT & operasi dictionary | lengkap | `map-dan-set.mdx`, `hash-table.mdx` | Istilah ADT belum dipakai (lihat di atas). |
| 2. Array: string, satu & multidimensi | lengkap | `array-dan-vector.mdx`, `string.mdx`, `matriks.mdx`, `pendalaman/pointer-dan-array.mdx` | |
| 3. Record/struct/tuple **dan objek** | sebagian | `struct.mdx` | Objek belum dibahas. |
| 4. Linked list tunggal/ganda, linear/sirkular | lengkap | `linked-list.mdx`, `pendalaman/variasi-linked-list.mdx` | |
| 5. Stack | lengkap | `stack.mdx` | |
| 6. Queue, deque, priority queue berbasis heap | lengkap | `queue.mdx` (§Deque, §Antrean prioritas), `heap-dan-priority-queue.mdx` | |
| 7. Hash table: tabrakan, probing, chaining, rehash | lengkap | `hash-table.mdx` | |
| 8. Graph & representasinya | lengkap | `(tree-dan-graph)/graph.mdx` | Siklus dan keterhubungan juga dibahas di `dfs.mdx`. |
| 9. Tree: biner, n-ary, search; **seimbang** | sebagian | `tree.mdx`, `binary-search-tree.mdx`, `trie.mdx` (n-ary), `heap-dan-priority-queue.mdx` | AVL dan red-black hanya disebut di callout `binary-search-tree.mdx` (§Bentuk tree bergantung pada urutan sisip). Wajar untuk tujuan seri ini. |
| 10. Set | lengkap | `map-dan-set.mdx` (§Set, §Operasi himpunan) | |
| 11. Pencarian O(n), O(log n), DFS/BFS | lengkap | `array-dan-vector.mdx` (§Mencari elemen), `algoritma-pencarian.mdx`, `dfs.mdx`, `bfs.mdx` | |
| 12. Sorting O(n²), O(n log n), stabil | lengkap | `algoritma-pengurutan.mdx`, `divide-and-conquer.mdx` | Heapsort (KA Core) juga ada di `heap-dan-priority-queue.mdx`. |
| 13. **Shortest path (Dijkstra/Floyd), MST (Prim/Kruskal)** | belum | Dijkstra hanya disebut di `bfs.mdx` (§Graph berbobot: BFS tidak lagi cukup) | MST: grep 0. |
| **AL-Strategies** 1a. Brute force | lengkap | `rekursi.mdx` (§Mencoba semua kemungkinan), `algoritma-pengurutan.mdx` (selection sort) | Istilah "brute force" tidak dipakai. |
| 1b. Decrease-and-conquer | sebagian | `algoritma-pencarian.mdx`, insertion sort di `algoritma-pengurutan.mdx`, Euclid di `(alur-program)/perulangan.mdx` (Soal 9) | Contoh ada, tetapi belum disebut sebagai paradigma. |
| 1c. Divide-and-conquer | lengkap | `divide-and-conquer.mdx` | |
| 1d. **Greedy** | belum | – | grep `greedy`/`serakah` 0. |
| 1e. Transform-and-conquer, termasuk DP | sebagian | `heap-dan-priority-queue.mdx` (heapsort), `pendalaman/memoisasi.mdx` (pengantar DP, top-down & bottom-up) | DP ditaruh sebagai pendalaman. |
| 1f. Trade-off ruang vs waktu | sebagian | `memoisasi.mdx`, `hash-table.mdx`, `trie.mdx` (§Harga memori) | |
| 2. Menangani pertumbuhan eksponensial: backtracking, heuristik | sebagian | `rekursi.mdx` (§Semua himpunan bagian: pilih, coba, batalkan) | |
| 3. Iterasi vs rekursi | lengkap | `rekursi.mdx` (§Rekursi atau perulangan?), `pendalaman/call-stack.mdx` (§Mengubah rekursi menjadi perulangan) | |
| **AL-Complexity** 1. Kasus terbaik/rata-rata/terburuk, ukuran input, waktu & ruang | sebagian | `pendalaman/kompleksitas-waktu.mdx`, `divide-and-conquer.mdx` (§Cepat rata-rata, lambat di kasus terburuk), `hash-table.mdx` (§Rata-rata O(1), terburuk O(n)) | Kompleksitas ruang belum dibahas. |
| 2. Big-O/Ω/Θ & kelas kompleksitas | sebagian | `kompleksitas-waktu.mdx` (O(1) sampai O(2ⁿ)) | Ω/Θ belum ada. O(n³) dan O(n!) belum ada. Halaman ini berstatus **pendalaman**, padahal topiknya CS Core. |
| 3. Pengukuran empiris | sebagian | `kompleksitas-waktu.mdx` (`time.perf_counter`, `list.pop(0)` vs `deque.popleft()`) | Hanya versi Python. |
| 4. P, NP, NP-complete | belum | – | |
| 5. Trade-off waktu-ruang | sebagian | lihat AL-Strategies 1f | |
| **AL-Models** 6. Kebenaran algoritma: **invarian** | sebagian | Argumen kebenaran ada di `bfs.mdx` (§Kenapa jaraknya pasti terpendek) dan `binary-search-tree.mdx` (§Inorder pada BST selalu terurut) | Kata "invarian" tidak dipakai (grep 0). Belum ada invarian perulangan, misalnya pada pencarian biner. |
| AL-Models 1–5 (automata, bahasa formal, decidability) | belum | – | Lihat "Topik yang sengaja tidak perlu". |
| **AL-SEP** (fairness, transparansi, dampak algoritma) | belum | – | Lebih cocok untuk seri ML. |

## Celah yang disarankan

| Topik | Prioritas (tinggi/sedang/rendah) | Bentuk (materi utama baru / bagian di materi X / pendalaman / pustaka) | Posisi dalam urutan | Alasan |
| --- | --- | --- | --- | --- |
| **Berkas & CSV**: `ifstream`/`ofstream`, `getline` per baris, memecah per koma; Python `with open(...)`, `csv.reader`/`DictReader`, menulis berkas | **tinggi** | materi utama baru (`berkas.mdx`) + `pustaka/fstream.mdx` | Modul baru "Program Utuh" setelah `(struktur-data)`, karena butuh string, vector, struct, dan map | CS Core SDF-Fundamentals #5 & outcome #4. Seri ML dimulai dengan `pd.read_csv`. Mahasiswa perlu paham dulu bahwa CSV hanyalah teks berbaris dan berkoma, termasuk header, baris kosong, dan nilai hilang. |
| **Exception**: `try/except/else/finally`, `raise`, jenis error umum; C++ `try/catch/throw`, `stoi` yang melempar | **tinggi** | materi utama baru (`penanganan-error.mdx`) | Modul "Program Utuh", setelah berkas (contoh alami: berkas tidak ada, angka rusak di CSV) | CS Core #9. Kode Python buatan AI hampir selalu berisi `try/except`. Pembaca harus bisa menilai mana yang menelan error secara diam-diam (`except: pass`). Halaman debugging sudah mengajarkan membaca traceback, jadi ini kelanjutan alaminya. |
| **Class & objek**: method, constructor/`__init__`, `self`, enkapsulasi sederhana, satu bagian pengantar pewarisan (`class Anak(Induk)`, `super().__init__()`) | **tinggi** | materi utama baru (`class-dan-objek.mdx`) | Langsung setelah `(struktur-data)/struct.mdx`, sebelum `stack.mdx` (yang sudah memakai `class` + method di versi Python) | CS Core SDF #4/outcome #7 dan AL-Foundational #3. scikit-learn: objek ber-state dengan `.fit()`/`.predict()`. PyTorch: `class Model(nn.Module)` dengan `__init__` + `forward`. Tanpa ini, kode DL tidak bisa dibaca. |
| **Modul, `import`, dan program multi-berkas**: `import x` vs `from x import y`, modul buatan sendiri, `if __name__ == "__main__"`; C++ header `.h` + `.cpp` dan kompilasi beberapa berkas; pendalaman `pip` + `venv` | **tinggi** | materi utama baru (`modul-dan-import.mdx`) + pendalaman `pip-dan-virtual-env.mdx` | Modul "Program Utuh", setelah class | SDF #7 (pustaka). `import` sudah dipakai di belasan halaman tanpa penjelasan. Seri ML/DL bergantung penuh pada `pip install numpy pandas scikit-learn torch`. "Memeriksa kode AI" berarti membaca proyek multi-berkas. `pendalaman/baris-ajaib.mdx` sudah menyentuh `#include` dan `__main__`, jadi bisa ditautkan. |
| **Pengujian**: `assert`, menulis test case sebagai kode (masukan → keluaran yang diharapkan), kelas kesetaraan & kasus batas, keterbatasan testing; pengantar `pytest` | **tinggi** | materi utama baru `(debugging)/menguji-program.mdx` (halaman kedua modul Debugging) | Setelah `membaca-error-dan-debugging.mdx` | CS Core SDF-Practices #1 dan SDF #10. Cara paling ampuh memeriksa kode AI adalah mengujinya. Daftar periksa AI di `membaca-error-dan-debugging.mdx` (§Sebelum memakai kode dari AI, poin 3) sudah meminta "uji", tetapi belum mengajarkan caranya. |
| **Python idiomatik**: list/dict/set comprehension, `enumerate`, `zip`, `lambda` (untuk `key=`), slicing list, unpacking, `*args/**kwargs`, argumen bernama | sedang (tinggi untuk seri ML) | materi utama baru di akhir seri ("Jembatan ke Python") atau halaman pembuka seri ML | Modul terakhir sebelum seri ML | List comprehension baru dijelaskan satu paragraf di `matriks.mdx` (§Membuat matriks dari input). `enumerate`/`zip`/`lambda`: grep 0. Kode pandas, scikit-learn, dan AI penuh dengan bentuk ini. |
| **Galat bilangan pecahan**: `0.1 + 0.2 != 0.3`, membandingkan dengan toleransi (`abs(a-b) < 1e-9`, `math.isclose`) | sedang | bagian di `(dasar)/variabel-dan-tipe-data.mdx` (§Menampilkan bilangan pecahan) + pendalaman singkat (bisa diperluas dari `bilangan-biner.mdx`) | Di tempat | Jebakan klasik yang belum ada sama sekali. Penting untuk ML (`np.isclose`, loss, akurasi). |
| **Debugger di IDE**: breakpoint, step over/into, watch (VS Code untuk C++ & Python) | sedang | bagian di `membaca-error-dan-debugging.mdx` (§Teknik debugging, teknik ke-6) atau pendalaman | Di tempat | CS Core SDF-Practices #2. Pelengkap alami tabel trace. |
| **Git dasar**: repositori, commit, diff, membaca riwayat | sedang | pendalaman (`pendalaman/git-dasar.mdx`) | Setelah Debugging | Bukan CS Core SDF, tetapi `git diff` adalah cara praktis memeriksa perubahan yang dibuat AI dan membaca proyek orang lain. Cukup level membaca. |
| **Invarian & kebenaran**: invarian perulangan pada pencarian biner/akumulator, prasyarat fungsi | sedang | bagian di `(algoritma)/algoritma-pencarian.mdx` dan `(alur-program)/perulangan.mdx` (§Pola akumulator) | Di tempat | CS Core AL-Models #6. Langsung berguna untuk "memeriksa": apa yang harus selalu benar di setiap putaran. |
| **Greedy** (penukaran koin, penjadwalan interval, kapan gagal) + **Dijkstra** | sedang | materi utama baru `(algoritma)/greedy.mdx`. Dijkstra sebagai materi baru atau bagian di `bfs.mdx`/`heap-dan-priority-queue.mdx` | Greedy setelah `divide-and-conquer.mdx`. Dijkstra setelah `bfs.mdx` | CS Core AL-Strategies 1d & AL-Foundational 13a. Fondasi heap + BFS sudah ada, jadi biayanya kecil. Intuisi greedy juga muncul di decision tree. |
| **Spesifikasi & dokumentasi fungsi**: docstring, komentar "apa/masukan/keluaran", pedoman gaya (PEP 8, penamaan) | sedang | bagian di `(fungsi)/fungsi.mdx` | Di tempat | CS Core SDF #11, SDF-Practices #3–4. Kode AI dan pustaka ML dibaca lewat docstring (`help()`, `?` di Jupyter). |
| **Kompleksitas ruang** + Big-Θ/Ω sekilas, O(n³)/O(n!) | rendah | bagian di `pendalaman/kompleksitas-waktu.mdx` | Di tempat | Melengkapi AL-Complexity. Pertimbangkan memindahkan Big-O ke materi utama karena statusnya CS Core. |
| **Bilangan acak**: `rand`/`<random>`, `random` Python, seed | rendah (sedang untuk ML) | pustaka (`pustaka/random.mdx`) | Pustaka | Bekal `train_test_split(random_state=...)`, `torch.manual_seed`. |
| **MST (Prim/Kruskal)**, P vs NP | rendah | pendalaman | Setelah Tree & Graph | CS Core AL, tetapi jauh dari tujuan seri. Cukup gambaran. |
| **Etika & lisensi kode** (HKI, plagiarisme, lisensi kode AI/open source) | rendah | bagian di `membaca-error-dan-debugging.mdx` (perluas callout "Etika dan keamanan") | Di tempat | CS Core SDF-SEP 1–4. Sekarang hanya satu kalimat. |
| **Istilah ADT** | rendah | satu paragraf di `stack.mdx` atau `map-dan-set.mdx` | Di tempat | Istilah CS Core yang belum disebut. Isinya sudah ada. |

## Bekal untuk seri Machine Learning

Modul kuliah (nama berkas): ML membahas pipeline data science, regresi, klasifikasi, ensemble/validasi/imbalanced, reduksi dimensi, seleksi fitur/diagnosis error, model probabilistik/margin, dan text mining. DL membahas DNN & optimisasi, CNN, RNN, Transformer & NLP. Folder `content/docs/machine-learning/` dan `deep-learning/` saat ini hanya berisi `index.mdx` ("Segera hadir").

| Topik | Sudah ada? | Usulan |
| --- | --- | --- |
| List/dict comprehension | Sebagian. List comprehension dijelaskan satu paragraf di `matriks.mdx`, dipakai di `dfs.mdx` dan `graph.mdx`. Dict comprehension belum ada. | Halaman "Python idiomatik" (lihat celah). |
| `enumerate`, `zip`, `lambda`, unpacking, argumen bernama | Belum. `key=` dengan fungsi bernama ada di `algoritma-pengurutan.mdx`; unpacking tuple di `bfs.mdx`. | Idem. |
| Slicing list, indeks negatif | Sebagian: slicing string di `string.mdx`; `[-1]` dipakai di beberapa halaman (`bfs.mdx`, `heap-dan-priority-queue.mdx`). | Bagian di halaman Python idiomatik. Jembatan langsung ke slicing NumPy/pandas (`df.iloc[:, 1:]`). |
| Modul & `import` | Dipakai tanpa penjelasan (`queue.mdx`, `heap-dan-priority-queue.mdx`, `memoisasi.mdx`, `struct.mdx`, dan lainnya). `__main__` di `pendalaman/baris-ajaib.mdx`. | Materi `modul-dan-import.mdx` (tinggi). |
| `pip`, virtual env, Jupyter/Colab | Belum. `index.mdx` hanya menyebut python.org + VS Code. | Pendalaman `pip-dan-virtual-env.mdx`. Jupyter/Colab sebaiknya di halaman pembuka seri ML. |
| Membaca berkas teks & CSV | Belum. | Materi `berkas.mdx` (tinggi). |
| Exception (`try/except`) | Belum. | Materi `penanganan-error.mdx` (tinggi). |
| Class, objek, method, pewarisan (`nn.Module`, estimator `.fit()`) | Sebagian: `struct.mdx` (class hanya sebagai pembungkus data, `@dataclass`). | Materi `class-dan-objek.mdx` (tinggi), termasuk `super().__init__()`. |
| Matriks: indeks baris/kolom, transpos, perkalian | Ada: `(struktur-data)/matriks.mdx` (§Operasi matriks, §Di memori: baris demi baris). | Tautkan dari seri ML/DL sebagai prasyarat array 2D NumPy dan tensor. |
| Dict & frekuensi kata | Ada: `map-dan-set.mdx` (§Contoh lengkap: menghitung frekuensi). | Prasyarat W11 Text Mining (bag-of-words). Cukup ditautkan. |
| String processing (`split`, huruf kecil, karakter) | Ada: `string.mdx`, `trie.mdx` (§Huruf kapital dan karakter lain). | Cukup. Regex bisa diajarkan di seri ML (text mining). |
| Galat pecahan & perbandingan toleransi | Belum. | Bagian di `variabel-dan-tipe-data.mdx` (sedang). |
| Bilangan acak & seed | Belum. | `pustaka/random.mdx` atau bagian di seri ML (split data, inisialisasi bobot). |
| Kompleksitas & kesadaran performa (loop vs operasi vektor) | Sebagian: `kompleksitas-waktu.mdx` (Big-O, `perf_counter`). | Vektorisasi NumPy diajarkan di seri ML dengan tautan balik ke halaman ini. |
| Referensi/aliasing Python (`b = a`, salinan) | Ada: `linked-list.mdx` (§Python: setiap variabel adalah referensi), `struct.mdx`, `pendalaman/pass-by-value-dan-reference.mdx`, `matriks.mdx` (§Baris yang sama di Python, `.copy()`). | Cukup. Seri ML tinggal menautkan untuk view vs copy di NumPy/pandas. |
| `None` & nilai hilang | `None` dipakai luas (mis. `linked-list.mdx`, `tree.mdx`). | NaN/nilai hilang diajarkan di seri ML. |
| Testing sederhana (`assert`) | Belum (hanya kebiasaan di `membaca-error-dan-debugging.mdx`). | `(debugging)/menguji-program.mdx` (tinggi). Berguna untuk memeriksa bentuk array dan pipeline data. |
| Type hint | Disinggung: `(fungsi)/fungsi.mdx`, `struct.mdx` (§`@dataclass`). | Cukup untuk membaca kode modern. |

## Topik yang sengaja tidak perlu

- **Automata, bahasa formal, decidability, Church-Turing (AL-Models 1–5).** Ini CS Core di CS2023, tetapi biasanya diajarkan di mata kuliah teori komputasi, bukan CS1/CS2. Topik ini tidak membantu membaca atau memeriksa kode.
- **Tree seimbang secara rinci (rotasi AVL, red-black).** Callout di `binary-search-tree.mdx` sudah cukup untuk menjelaskan kenapa `std::map` tetap O(log n). Implementasinya panjang dan jarang muncul di kode aplikasi atau ML.
- **Floyd-Warshall, Bellman-Ford, transitive closure, topological sort lengkap.** Ini kebutuhan kompetisi atau mata kuliah algoritma lanjut. Topological sort sudah disinggung di soal `dfs.mdx`.
- **P/NP formal, reduksi, Big-Ω/Θ formal.** Cukup disebut sekilas (prioritas rendah di atas). Pembuktian formal di luar tujuan "membaca dan memeriksa kode".
- **OOP lanjutan di C++** (virtual, polimorfisme runtime, template buatan sendiri, rule of three/five, operator overloading). Pengantar class sudah cukup untuk PyTorch dan scikit-learn, yang berbasis Python. `pendalaman/memori-dinamis.mdx` (§C++ modern) sudah memberi arah ke smart pointer.
- **API web/HTTP (SDF-Fundamentals #5 bagian "APIs").** Berkas lokal sudah memenuhi kebutuhan seri ML (dataset CSV). Pemanggilan API bisa menunggu.
- **Algoritma string lanjutan (KMP, Boyer-Moore, LCS) dan regex mendalam (KA Core).** Regex dasar lebih tepat diajarkan di seri ML bagian text mining.
- **Paralel/konkurensi, kriptografi, quantum (non-core).** Kriptografi sudah punya seri sendiri (`content/docs/kriptografi`).
- **Git tingkat lanjut** (branch, merge, rebase, kolaborasi PR). Untuk tujuan seri ini cukup level membaca (`log`, `diff`), dengan prioritas sedang sebagai pendalaman.
