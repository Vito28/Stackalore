# Review G4 Struktur data linear & asosiatif

## Ringkasan
Kelima halaman berkualitas tinggi. Semua nilai trace, tabel, output contoh, dan jawaban soal yang saya hitung ulang cocok dengan kodenya, termasuk jumlah ASCII, nomor loker, rehash 4→8, linear probing (17 loker), hash polinom (9 loker), dan jendela Rabin-Karp (6 kandidat). Kekuatan utamanya: setiap jebakan C++ vs Python dibahas dengan contoh konkret (pop tidak mengembalikan nilai, `[]` di map menambah kunci, `[[]] * 10`, sisa bagi negatif), dan soal sulitnya bermakna (monotonic stack/deque, prefix sum + hash, merge list). Tidak ada kesalahan fakta yang kritis. Masalah terbesar: (1) stack, queue, dan map-dan-set tidak punya bagian `## Kesalahan yang sering terjadi` dan memakai `## Jebakan: …`; (2) beberapa istilah baru (load factor, bucket, separate chaining, dangling pointer) belum ada di glossary, dan "memory leak" ditulis tanpa padanan glossary "memori bocor"; (3) map-dan-set belum membahas `at()` dan operasi terurut (`lower_bound`, kunci terkecil/terbesar), padahal itulah alasan utama memilih `map` daripada `unordered_map`; (4) bagian hashing di map-dan-set nyaris sama dengan pembuka hash-table, termasuk `<VisualisasiHashTable />` yang dipasang dua kali.

## Penilaian per halaman
| Halaman | Kebenaran | Keterbacaan | Kedalaman | Catatan singkat |
| --- | --- | --- | --- | --- |
| stack | 5 | 5 | 4 | Rapi dan runtut. Kompleksitas O(1) dan biaya amortized belum disebut secara eksplisit. Tidak ada bagian Kesalahan yang sering terjadi |
| queue | 5 | 4 | 4 | Isinya kaya. Template `priority_queue` 3 parameter tidak dijelaskan. Tabel deque menyamakan biaya `d[i]` di kedua bahasa |
| linked-list | 5 | 4 | 4 | Pointer dikenalkan dengan baik. Beberapa Callout lebih dari 3 kalimat. Istilah memory leak dan dangling pointer belum sesuai glossary |
| map-dan-set | 5 | 4 | 3 | Paragraf `find` terlalu padat. Belum ada `at()`, `lower_bound`, dan multiset. Bagian hashing tumpang tindih dengan hash-table |
| hash-table | 5 | 4 | 5 | Sangat lengkap. Istilah teknis baru belum masuk glossary |

## Temuan

### stack
- **[ringan] [aturan]** `stack.mdx:170` — "## Jebakan: stack kosong": halaman ini tidak punya `## Kesalahan yang sering terjadi` (susunan materi.md butir 4), padahal materi.md menjadikannya contoh terbaik. Kesalahan umum yang ada di soal juga belum dikumpulkan di satu bagian: `int atas = s.pop()`, `size() >= 0`, dan urutan `s.empty() ||` → ubah judulnya menjadi `## Kesalahan yang sering terjadi`, dengan `### Memanggil top/pop pada stack kosong`, `### Memakai nilai dari pop()`, dan `### Urutan short-circuit terbalik`, masing-masing dengan kode `// ✗`.
- **[ringan] [kebenaran]** `stack.mdx:93` — "stack berisi sejuta elemen sama cepatnya dengan stack berisi sepuluh elemen": `push_back` sesekali memindahkan seluruh isi vector saat kapasitasnya penuh, jadi yang tetap adalah biaya **rata-rata** (amortized O(1)), bukan setiap push → tambahkan "rata-rata" dan satu klausa yang menyebut pemindahan sesekali, dengan tautan ke `pendalaman/kompleksitas-waktu` (halaman itu sudah menjelaskan amortized di baris 173).
- **[ringan] [keterbacaan]** `stack.mdx:226` — "Compiler C++ dan interpreter Python melakukan pemeriksaan seperti ini setiap kali membaca kodemu": klaim ini terlalu menyederhanakan, karena parser tidak menjalankan algoritma persis seperti ini → ganti dengan "melakukan pemeriksaan **serupa**".

### queue
- **[ringan] [kebenaran]** `queue.mdx:310` — "| Elemen ke-`i` | `d[i]` | `d[i]` |": baris tabel ini menyiratkan biayanya sama. Di Python, akses `deque` ke tengah lambat: O(n), dan hanya cepat di kedua ujung (dokumentasi `collections.deque`). Di C++, `deque[i]` O(1) → tambahkan catatan "Python: cepat hanya di ujung; untuk akses indeks acak pakai list".
- **[ringan] [keterbacaan]** `queue.mdx:367` — "priority_queue<int, vector<int>, greater<int>> pqKecil;": tiga parameter template dan `greater` muncul tanpa penjelasan, dan pembaca belum pernah melihat template lebih dari satu parameter kecuali `map` → tambahkan satu kalimat: parameter kedua adalah wadah di dalamnya, parameter ketiga aturan pembandingnya, dan `greater` membalik urutan sehingga yang terkecil keluar dulu.
- **[ringan] [aturan]** `queue.mdx:134` — "## Jebakan: queue kosong": sama seperti di stack, tidak ada `## Kesalahan yang sering terjadi`. Kesalahan khas queue, yaitu `pop()` pada deque Python (soal 3), `back()` vs `front()`, dan `list.pop(0)`, tersebar di soal → kumpulkan dalam bagian tersebut.
- **[ringan] [keterbacaan]** `queue.mdx:412` — "kedua bahasa menyusun data dalam bentuk yang disebut **heap**": heap sudah dikenalkan di sini, padahal ada materi `heap-dan-priority-queue` yang akan datang. Tidak salah, tetapi perlu tautan maju → tambahkan "dibahas di [Heap & Priority Queue](/docs/cpp/heap-dan-priority-queue)" agar pembaca tahu konsepnya akan diperdalam.

### linked-list
- **[ringan] [aturan]** `linked-list.mdx:466` — "Kondisi ini disebut **memory leak**": glossary memberi padanan "memori bocor | memory leak" → tulis `**memori bocor** (_memory leak_)`. Di baris 478 ("**dangling pointer**") dan 144 ("_garbage collection_"), istilahnya belum ada di glossary → tambahkan ke glossary, misalnya "pointer menggantung" dan "pengumpulan sampah", atau masukkan ke daftar Tetap Inggris.
- **[ringan] [aturan]** `linked-list.mdx:446` dan `:464` — "### Mengakses `nullptr`" dan "### Lupa `delete` (memory leak)": kedua subbagian Kesalahan ini tidak punya blok kode bertanda `// ✗` seperti yang diwajibkan materi.md butir 4 → tambahkan potongan kode singkat, misalnya `tambahBelakang` tanpa cek kosong, dan perulangan `new` tanpa `delete`.
- **[ringan] [aturan]** `linked-list.mdx:136-138` dan `:553-555` — "Kenapa memakai new?" dan "Dalam praktik, vector sering tetap menang": isinya masing-masing 4 kalimat, sedangkan skill informasi membatasi 1–3 → padatkan, atau pindahkan kalimat terakhirnya ke teks biasa.
- **[ringan] [kebenaran]** `linked-list.mdx:551` — "| Memori tambahan | Tidak ada | Satu pointer di setiap node |": vector juga menyimpan kapasitas cadangan, yang bisa mencapai sekitar dua kali banyak elemen setelah tumbuh → ganti dengan "Kapasitas cadangan (bisa sampai ±2× ukuran)".
- **[ringan] [kebenaran]** `linked-list.mdx:544-551` — tabel perbandingan tidak punya baris **hapus di belakang**. Pada singly linked list, operasi ini tetap O(n) walaupun ada `tail`, karena node sebelum tail harus dicari. Pembaca bisa mengira `tail` membuat kedua ujung sama cepatnya (lihat juga baris 566: "Menambah di belakang cepat jika menyimpan pointer `tail`") → tambahkan baris itu, sekaligus sebagai alasan queue memakai dequeue di head.

### map-dan-set
- **[sedang] [keterbacaan]** `map-dan-set.mdx:122` — "`find` mengembalikan **posisi** … Kata `auto` meminta compiler menentukan tipe…": satu paragraf 5 kalimat mengenalkan iterator ("posisi"), `->` pada non-pointer, `pair` dengan `first`/`second`, `end()` sebagai "sesudah elemen terakhir", dan `auto` sekaligus. Bagi pemula ini lompatan besar → pecah menjadi dua paragraf (iterator + `end()`; pair + `auto`), dan tambahkan tabel kecil `it->first` / `it->second` dengan contoh nilainya.
- **[ringan] [kebenaran]** `map-dan-set.mdx:229` — "`std::map` menyimpan kunci dalam struktur pohon yang selalu terurut … sejuta kunci hanya butuh sekitar 20 langkah": angka 20 langkah hanya berlaku karena pohonnya dijaga **seimbang** (implementasi umumnya red-black tree). BST biasa yang akan dibahas di materi Binary Search Tree bisa memburuk menjadi O(n) → tambahkan kata "pohon **seimbang**", supaya pembaca tidak bingung saat bertemu BST yang miring.
- **[ringan] [aturan]** `map-dan-set.mdx:73` — "### Jebakan: `[]` di C++ ikut menambah kunci": halaman ini tidak punya `## Kesalahan yang sering terjadi`. Kandidatnya sudah ada: `[]` saat membaca, `{}` bukan set kosong, `frekuensi[kata] += 1` → `KeyError`, dan menelusuri map saat urutan kemunculan dibutuhkan (soal 4, 9).
- **[ringan] [keterbacaan]** `map-dan-set.mdx:225-269` — bagian "Kenapa pencarian di map cepat?" memakai tabel ASCII, fungsi `hashMainan`, dan `<VisualisasiHashTable />` yang persis sama dengan `hash-table.mdx:39-66` dan `:261`. Pembaca yang belajar berurutan melihat visualisasi yang sama dua kali → di map-dan-set, ringkas menjadi intuisi loker tanpa visualisasi (cukup tautan ke Hash Table), atau beri visualisasi di hash-table kasus berbeda (misalnya rehash).

### hash-table
- **[ringan] [aturan]** `hash-table.mdx:37`, `:84`, `:472`, `:498`, `:526` — "**bucket**", "**_separate chaining_**", "**load factor**", "**rehash**", "**_open addressing_**", "**_linear probing_**": istilah-istilah ini belum ada di glossary, padahal glossary.md aturan 4 mewajibkan penambahan pada commit yang sama. Penulisannya juga tidak konsisten: ada yang miring, ada yang tidak → tambahkan ke glossary (kemungkinan besar Tetap Inggris), lalu seragamkan formatnya.
- **[ringan] [aturan]** `hash-table.mdx:1901` — "jumlah semua elemen dari awal sampai posisi sekarang (jumlah prefiks)": glossary memakai "awalan" untuk _prefix_ → pakai `**jumlah awalan** (_prefix sum_)`, atau tambahkan "jumlah prefiks" ke glossary jika memang dipilih.
- **[ringan] [aturan]** `hash-table.mdx:520-522` — Callout "Tabrakan yang disengaja" berisi 4 kalimat → hapus kalimat tentang lomba pemrograman, atau jadikan teks biasa.
- **[ringan] [keterbacaan]** `hash-table.mdx:738` — "Urutan itu bisa berbeda di compiler lain, dan bisa berubah setelah rehash": untuk `set` Python berisi string, urutan juga berubah **setiap kali program dijalankan** karena hash string diacak, seperti yang sudah disebut di baris 521 → tambahkan klausa itu agar contoh nyata yang paling sering dialami pembaca ikut disebut.

## Usulan pendalaman

### stack
- **Tabel kompleksitas operasi stack** di akhir bagian "Stack dengan vector": push/pop/top O(1) (push_back amortized), dibandingkan dengan menyisipkan di depan vector O(n). Ini menambatkan klaim "tetap cepat" pada notasi yang dipakai di linked-list dan map.
- **Stack dari array berukuran tetap** (subbagian baru, atau soal menengah): `int data[100]; int top = -1;`, dengan push yang memeriksa penuh (_stack overflow_) dan pop yang memeriksa kosong (_underflow_). Ini implementasi klasik di kuliah CS1, memperlihatkan invariant `top` = indeks elemen teratas, dan menjelaskan asal nama error "stack overflow".
- **Konversi infix ke postfix** sebagai soal sulit atau bagian penerapan, menyambung soal 7. Teks soal 7 sudah menyebut bahwa kalkulator mengubah ekspresi ke postfix, tetapi tidak menunjukkan caranya. Cukup versi sederhana untuk `+ - * ( )` dengan aturan prioritas.
- **Catatan bahwa `std::stack` memakai `deque` di dalamnya** (satu kalimat di bagian `std::stack`). Ini menjelaskan kenapa `stack` disebut _adaptor_ dan menghubungkannya ke deque di materi Queue.

### queue
- **Queue melingkar dari array** (_circular buffer_): bagian baru setelah "Kenapa tidak memakai list atau vector saja?", berisi indeks `depan`, `belakang`, `(i + 1) % kapasitas`, dan kasus penuh/kosong. Ini topik standar di CS1/CS2, menunjukkan cara membuat dequeue O(1) tanpa deque, dan memakai operator `%` yang sudah dikenal.
- **Ringkasan kompleksitas** queue/deque/priority_queue dalam satu tabel: enqueue/dequeue O(1), priority_queue push/pop O(log n), top O(1). Tabel ini sekaligus menjawab "seberapa cepat" pada klaim "tetap cepat walaupun datanya besar" di baris 412.
- **Alasan greedy soal 10 benar** (dua kalimat di Pembahasan): pada setiap urutan penggabungan, berkas terkecil terhitung paling sering, jadi menukarnya ke penggabungan awal tidak pernah memperburuk total. Saat ini pembaca hanya diberi satu contoh pembanding (30 vs 29).
- **Queue dari dua stack** sebagai soal menengah atau sulit. Soal ini mengaitkan dua materi berurutan dan melatih penalaran biaya amortized.

### linked-list
- **Node bayangan (_dummy head / sentinel_)**: subbagian setelah "Menghapus sebuah nilai" yang menulis ulang `hapusNilai` atau `gabung` dengan node palsu di depan, sehingga kasus head tidak perlu ditangani terpisah. Teknik ini menghilangkan sumber bug terbesar di halaman ini (kasus 1 vs kasus 2), dan istilah "tanda berhenti (_sentinel_)" sudah ada di glossary.
- **Sisip/hapus di posisi ke-`i`** sebagai soal atau contoh: menelusuri `i - 1` langkah, menangani `i = 0`, dan menangani `i` melebihi panjang list. Ini operasi CS1 standar yang menggabungkan penelusuran dengan kasus tepi.
- **Deteksi siklus (Floyd)** sebagai lanjutan soal 9 (pointer cepat-lambat), boleh di pendalaman/variasi-linked-list. Teknik dua pointernya sudah dikenal dari soal 9, dan siklus adalah bug nyata saat `next` salah sambung.
- **Trace memori untuk `hapusNilai`** dengan `<MemoryBoxes>` sebelum dan sesudah `prev->next = target->next`, yang memperlihatkan node yang "terlepas" lalu di-`delete`. Gambar ini memperkuat model memori dangling pointer.

### map-dan-set
- **`m.at(k)`** di tabel "Cara yang aman" (`map-dan-set.mdx:124`): `at` melempar `out_of_range` jika kunci tidak ada, sehingga perilakunya paling mirip `d[k]` di Python dan tidak menambah kunci. Ini melengkapi perbandingan C++ vs Python yang menjadi inti halaman.
- **Operasi terurut pada `map`/`set`**: `begin()`/`rbegin()` untuk kunci terkecil/terbesar, serta `lower_bound(x)`/`upper_bound(x)` untuk "nilai pertama ≥ x", dalam bagian baru sebelum "Memilih struktur yang tepat" plus satu soal. Tanpa ini, satu-satunya alasan memilih `map` yang diberikan halaman adalah urutan cetak, dan istilah "batas bawah/batas atas" sudah ada di glossary.
- **`multiset`/`multimap`** dan cara menghitung duplikat terurut. Pembaca yang memakai `set` untuk data dengan duplikat sering kehilangan data tanpa sadar.
- **Kesalahan menghapus saat menelusuri** (`erase` di dalam for-each map, `RuntimeError: dictionary changed size during iteration` di Python) untuk bagian Kesalahan yang sering terjadi. Error ini sangat umum di kode buatan AI.

### hash-table
- **Hash untuk kunci gabungan di C++**: `pair<int,int>` bisa menjadi kunci `map` tetapi tidak bisa menjadi kunci `unordered_map` tanpa fungsi hash sendiri. Tambahkan satu kalimat di dekat baris 657. Ini jebakan nyata saat pembaca mencoba menerjemahkan `dict` bertupel dari Python.
- **Quadratic probing / double hashing** (satu paragraf di bagian open addressing) sebagai jawaban atas masalah penggumpalan yang baru dijelaskan. Saat ini halaman menyebut masalahnya tanpa memberi arah solusinya.
- **Grafik singkat atau tabel "rata-rata perbandingan vs load factor"** untuk chaining dan linear probing (misalnya α = 0,5; 0,75; 0,9). Ini menjelaskan secara kuantitatif kenapa Python berhenti di 2/3 dan C++ di 1.

## Subtopik yang belum ada
| Halaman | Subtopik | Prioritas (tinggi/sedang/rendah) | Alasan |
| --- | --- | --- | --- |
| queue | Queue melingkar (circular buffer) dengan array | tinggi | Implementasi queue klasik di CS1/CS2, sering diujikan |
| map-dan-set | `lower_bound`/`upper_bound`, kunci terkecil/terbesar | tinggi | Alasan utama memakai `map`/`set` terurut, dan istilahnya sudah di glossary |
| map-dan-set | `at()` sebagai pembacaan aman yang melempar error | sedang | Padanan langsung `d[k]` Python, melengkapi tabel perbandingan |
| stack | Stack dari array tetap + overflow/underflow | sedang | Implementasi standar CS1, menjelaskan istilah "stack overflow" |
| stack | Konversi infix → postfix | sedang | Penerapan stack klasik, melanjutkan soal 7 |
| linked-list | Dummy head / sentinel node | sedang | Teknik standar yang menghapus kasus khusus head |
| linked-list | Sisip/hapus di posisi ke-`i` | sedang | Operasi dasar linked list di silabus CS1 |
| map-dan-set | `multiset`/`multimap` | sedang | Kebutuhan umum (duplikat terurut) |
| stack, queue | Tabel kompleksitas operasi eksplisit | sedang | Halaman lain di kelompok ini sudah memakai notasi O, sedangkan stack dan queue belum |
| hash-table | Hash untuk `pair`/struct di `unordered_map` | sedang | Jebakan nyata saat menerjemahkan dari Python |
| linked-list | Deteksi siklus (Floyd) | rendah | Lanjutan alami soal 9, bisa di pendalaman |
| queue | Queue dari dua stack | rendah | Latihan penghubung stack–queue, pengenalan amortized |
| hash-table | Quadratic probing / double hashing | rendah | Solusi penggumpalan yang sudah dijelaskan |
