# Review G8 Pendalaman & Pustaka

## Ringkasan
Ke-17 halaman ini (12 pendalaman dan 5 pustaka) secara umum sangat kuat. Klaim tingkat rendahnya hampir semua benar. Saya memeriksa ulang angka-angka kuncinya dengan g++ 13.3 dan Python 3.12, dan semuanya cocok: batas rekursi `jumlah` sekitar 174.000 frame (±48 byte per frame), `jumlah(998)`/`jumlah(999)` di Python, traceback `hitung_mundur`, 891.925.739 panggilan grid 16×16, `CacheInfo(hits=88, misses=91)`, offset ASan `[32, 52)`, `akanOverflow(INT_MAX)` = `false` di -O0 maupun -O2, dan nomor baris laporan sanitizer. Semua halaman sudah punya `<BackToLesson>` di awal dan akhir.

Tidak ada temuan kritis. Masalah terbesar ada lima:
1. Contoh "array lokal 40 MB → crash" di call-stack tidak crash dengan `-O1`, yaitu flag yang dipakai playground dan `check:contoh`.
2. Tabel UB menyebut dirinya "daftar", padahal tidak memuat banyak UB yang sudah ditautkan ke sana oleh materi utama (fungsi tanpa `return`, `top`/`pop` pada wadah kosong, pembanding `<=`, geser ≥ 32 bit).
3. Di `<cmath>`, padanan `fmod` ditulis `%` Python. Untuk bilangan negatif hasilnya berbeda.
4. `defaultfloat` di `<iomanip>` tidak mengembalikan presisi bawaan.
5. Halaman Pointer dibingkai untuk Linked List (struct, `->`), padahal juga menjadi prasyarat dari Fungsi dan Array & vector.

Celah seri terbesar adalah topik yang belum punya halaman: bilangan pecahan (floating point), lambda/pembanding, parsing baris dan baca sampai EOF (`stringstream`), serta iterator/`auto`/`pair`.

## Penilaian per halaman
| Halaman | Kebenaran | Keterbacaan | Kedalaman | Catatan singkat |
| --- | --- | --- | --- | --- |
| pendalaman/baris-ajaib | 4 | 5 | 4 | Rapi. Ada klaim `bits/stdc++.h` "hanya GCC" yang kurang tepat, dan dua Callout berjudul generik |
| pendalaman/bilangan-biner | 5 | 4 | 5 | Sangat baik. Semua contoh biner/heksa/komplemen dua benar. `bitset` dipakai sebelum dijelaskan |
| pendalaman/buffer | 4 | 5 | 4 | BufferStepper bagus. Urutan aturan `cin >>` sedikit menyesatkan. EOF belum dibahas |
| pendalaman/call-stack | 4 | 5 | 5 | Angka terverifikasi. Contoh array 40 MB bergantung pada `-O0` |
| pendalaman/kompleksitas-waktu | 4 | 5 | 4 | Contekan lengkap. Belum ada kompleksitas ruang dan "salinan tersembunyi" |
| pendalaman/memoisasi | 5 | 5 | 5 | Semua angka benar (25, 331.160.281, 2n−1, 155.117.520, 891.925.739, 511) |
| pendalaman/memori-dinamis | 5 | 4 | 4 | Laporan sanitizer akurat. Belum ada contoh membebaskan seluruh list dengan benar |
| pendalaman/pass-by-value-dan-reference | 5 | 4 | 3 | Benar, tetapi tipis. Range-for `&`, reference menggantung, dan `+=` pada list Python belum dibahas |
| pendalaman/pointer | 5 | 3 | 4 | Isi benar. Pembingkaian khusus Linked List padahal jalur masuknya juga dari Fungsi dan Array |
| pendalaman/pointer-dan-array | 5 | 4 | 4 | Sangat baik. Rantai prasyaratnya (Pointer → struct) bermasalah |
| pendalaman/undefined-behavior | 5 | 5 | 3 | Contoh "pemeriksaan dihapus" bagus. Daftar UB tidak lengkap |
| pendalaman/variasi-linked-list | 5 | 4 | 5 | Trace round-robin dan kasus tepi benar. Panjang (1.332 baris) karena kode diulang utuh |
| pustaka/algorithm | 4 | 4 | 3 | Contoh numerik benar. Overflow `accumulate` disajikan sebagai hasil pasti. Belum ada lambda/`*_if`/`unique` |
| pustaka/cmath | 3 | 5 | 3 | Padanan `fmod` salah untuk negatif. Klaim header `abs` usang. Jebakan `ceil(7/2)` belum ada |
| pustaka/getline | 5 | 5 | 4 | Sangat baik. Kurang `while (getline(...))`, `\r`, dan parsing baris |
| pustaka/iomanip | 4 | 5 | 4 | `defaultfloat` tidak me-reset presisi. Belum ada `printf`/pembulatan representasi |
| pustaka/vector | 5 | 4 | 3 | Benar. `rbegin/rend` tanpa penjelasan. Belum ada `reserve`/kapasitas, `v[-1]`, dan erase dalam loop |

## Temuan

### baris-ajaib
- **[ringan] [kebenaran]** `pendalaman/baris-ajaib.mdx:112`
  - Kutipan: "Baris ini hanya ada di compiler GCC (`g++`). Di compiler lain, seperti MSVC milik Visual Studio atau Clang di macOS, kode bisa gagal dikompilasi."
  - Masalah: header ini milik libstdc++ (pustaka standar GNU), bukan milik compiler-nya. Clang di Linux yang memakai libstdc++ juga menerimanya. Yang gagal adalah MSVC dan Clang + libc++ (macOS).
  - Usulan: tulis "hanya ada di pustaka standar milik GCC (libstdc++)…".
- **[ringan] [aturan]** `pendalaman/baris-ajaib.mdx:111` dan `:134`
  - Kutipan: `title="Kekurangannya"`, `title="Efek samping"`
  - Masalah: judul Callout generik. Callout di :111 juga berisi daftar 3 butir ditambah 1 kalimat, melebihi batas 1–3 kalimat di skill `stackalore-informasi`.
  - Usulan: judul berisi inti, misalnya "`bits/stdc++.h` bukan C++ standar" dan "Jangan campur `cin` dengan `scanf`". Atau jadikan daftar kekurangan :111 teks biasa di bawah `###`.

### bilangan-biner
- **[ringan] [kebenaran]** `pendalaman/bilangan-biner.mdx:315`
  - Kutipan: "`int` C++ berukuran tetap 32 bit."
  - Masalah: standar hanya menjamin minimal 16 bit. Badan teks (:146) sudah benar: "`int` di g++ berukuran 4 byte". Rangkuman menggeneralisasi berlebihan.
  - Usulan: "`int` C++ berukuran tetap, umumnya 32 bit".
- **[ringan] [keterbacaan]** `pendalaman/bilangan-biner.mdx:149-150`
  - Kutipan: "`cout << bitset<32>(13) << endl;`"
  - Masalah: `bitset` dipakai tanpa penjelasan dan tanpa `#include <bitset>`. Penjelasannya baru muncul di :219.
  - Usulan: tambahkan satu kalimat sebelum blok, misalnya "`bitset<32>(x)` dari `<bitset>` menampilkan 32 bit `x`".

### buffer
- **[ringan] [keterbacaan]** `pendalaman/buffer.mdx:43-46`
  - Kutipan: "1. Jika buffer **kosong**, program **berhenti dan menunggu**… 2. **Lewati** semua whitespace…"
  - Masalah: dengan urutan ini, jika buffer hanya berisi sisa `\n`, buffer tidak kosong (aturan 1), lalu `\n` dilewati (aturan 2). Pembaca bisa menyimpulkan `cin >>` tidak menunggu. Yang benar: whitespace dilewati dulu, lalu program menunggu jika buffer habis.
  - Usulan: gabungkan menjadi "Lewati whitespace di depan; jika buffer habis (termasuk setelah melewati `\n` sisa), berhenti dan tunggu input baru".

### call-stack
- **[sedang] [kebenaran]** `pendalaman/call-stack.mdx:171-196`
  - Kutipan: "`int data[10000000];  // ✗ 40 MB di call stack` … `// tidak sempat tercetak`" dan "program langsung crash walaupun tidak ada rekursi sama sekali"
  - Masalah: ini hanya benar tanpa optimasi. Hasil uji g++ 13.3: `-O0` menghasilkan segfault, tetapi `-O1`/`-O2` mencetak `1` dengan normal. Compiler membuang array yang hanya dipakai satu elemen. Playground (`public/playground/cpp-compiler.worker.js:15`) dan `check:contoh` memakai `-O1`, jadi pembaca yang mencobanya akan melihat program berjalan normal.
  - Usulan: buat array benar-benar dipakai, misalnya baca `n`, isi `data[i] = i` untuk semua `i < n`, lalu jumlahkan. Versi ini terverifikasi segfault di `-O1`. Alternatifnya, tulis eksplisit "dikompilasi tanpa optimasi".
- **[ringan] [kebenaran]** `pendalaman/call-stack.mdx:75`
  - Kutipan: "Detailnya bergantung pada compiler dan prosesor, tetapi tiga hal di atas selalu ada dalam bentuk tertentu."
  - Masalah: dengan optimasi (termasuk `-O1` di playground), `kuadrat` biasanya di-_inline_ sehingga tidak punya frame sama sekali. Parameter di x86-64 juga dikirim lewat register.
  - Usulan: "secara konsep selalu ada. Compiler boleh menyimpannya di register, atau menghapus frame dengan menyalin isi fungsi ke pemanggil (_inline_)".

### kompleksitas-waktu
- **[ringan] [kebenaran]** `pendalaman/kompleksitas-waktu.mdx:65` vs `:174`, `:216`
  - Kutipan: "Biasanya Big-O menggambarkan **kasus terburuk**."
  - Masalah: halaman yang sama memakai "rata-rata O(1)" dan "rata-rata O(n log n)". Big-O adalah batas atas, sedangkan terburuk/rata-rata adalah sumbu terpisah. Pembaca bisa bingung kenapa ada "rata-rata O(1)".
  - Usulan: "Big-O menyatakan batas atas pertumbuhan. Jika tidak disebut lain, yang dimaksud biasanya kasus terburuk; untuk hashing dan quick sort sering disebut kasus rata-rata."
- **[ringan] [kebenaran]** `pendalaman/kompleksitas-waktu.mdx:181`
  - Kutipan: "`v.push_back(x)`, `v.pop_back()` … O(1) amortized"
  - Masalah: `pop_back` adalah O(1) murni, tidak pernah memindah elemen. Label "amortized" hanya berlaku untuk penambahan.
  - Usulan: pisah barisnya, atau tulis "tambah: O(1) amortized; hapus: O(1)".

### memori-dinamis
- **[ringan] [kebenaran]** `pendalaman/memori-dinamis.mdx:50`
  - Kutipan: "Saat dicoba dengan g++ 13, program ini langsung crash dengan `Segmentation fault`."
  - Masalah: faktanya benar, tetapi mekanismenya menyesatkan. Saya uji `p == nullptr` dan hasilnya `1`. g++ sengaja mengganti alamat lokal yang dikembalikan dengan `nullptr`, jadi crash-nya berasal dari dereference null, bukan dari "kotak yang sudah hilang". Compiler lain bisa saja mencetak `42` dan tampak benar.
  - Usulan: tambahkan satu kalimat: "g++ sengaja mengembalikan `nullptr` di sini; compiler lain bisa mencetak 42 dan tampak benar. Itulah UB."

### pass-by-value-dan-reference
- **[ringan] [keterbacaan]** `pendalaman/pass-by-value-dan-reference.mdx:101-111`, `:146-156`
  - Kutipan: "`double rataRata(const vector<int>& data)` … `for (int x : data)`"
  - Masalah: halaman ini kembali ke Fungsi, tetapi memakai `vector`, range-for, dan `list.append` dari materi sesudahnya. `fungsi.mdx:250` sudah memberi peringatan, tetapi halaman ini sendiri tidak.
  - Usulan: beri penanda di awal butir 3 dan di bagian Python: "(lebih mudah setelah [Array & vector])".

### pointer (dan rantai pointer-dan-array)
- **[sedang] [keterbacaan]** `pendalaman/pointer.mdx:22-24`, `:139`, `:158-184`
  - Kutipan: "Di [Linked List]…, setiap node menyimpan petunjuk ke node berikutnya." dan "Pointer juga bisa menunjuk [struct]… `node->next`"
  - Masalah: ada dua jalur masuk ke halaman ini sebelum Struct dan Linked List:
    - DeepDive dari `pass-by-value-dan-reference.mdx:133` (jalur Fungsi).
    - `pointer-dan-array.mdx:21`, yang mewajibkan halaman ini dan ditautkan dari `array-dan-vector.mdx:115` serta `matriks.mdx:648`.
  - Akibatnya, pembaca modul Fungsi atau Array langsung bertemu struct, `->`, `nullptr` di linked list, dan BackToLesson ke Linked List.
  - Usulan: buat pembuka yang netral, misalnya "Pointer muncul di tiga tempat: `tukar` versi C, array, dan linked list". Tandai bagian "Pointer ke struct dan operator `->`" dengan "(baca setelah [Struct])". Pertimbangkan juga agar pointer-dan-array cukup menuntut bagian `&x`/`*p` saja (beri anchor).

### undefined-behavior
- **[sedang] [kebenaran/kelengkapan]** `pendalaman/undefined-behavior.mdx:27-39`
  - Kutipan: "Beberapa materi dan halaman pendalaman sudah menyinggung UB. Ini daftarnya:"
  - Masalah: halaman ini ditautkan dari ±20 halaman, tetapi tabelnya tidak memuat UB yang justru menjadi alasan tautan itu dibuat:

    | UB yang belum ada di tabel | Disinggung di |
    | --- | --- |
    | Fungsi non-void tanpa `return` | `fungsi.mdx:710`, `rekursi.mdx:783` |
    | Geser ≥ lebar bit atau geser kiri bilangan negatif | `operator-bitwise.mdx:191,216` |
    | `top`/`pop`/`front` pada stack/queue/priority_queue kosong | `stack.mdx:186`, `queue.mdx:150`, `heap-dan-priority-queue.mdx:745` |
    | Pembanding `sort` yang tidak valid (`<=`) | `algoritma-pengurutan.mdx:548` |
    | Indeks negatif dari `%` | `hash-table.mdx:715` |
    | Anggota struct tanpa nilai awal | `struct.mdx:126` |
    | `*v.end()` pada `min_element` vector kosong | `pustaka/algorithm.mdx:138` |

  - Usulan: lengkapi tabel. Kelompokkan per jenis (bilangan, indeks/memori, wadah kosong, fungsi) supaya tetap terbaca.
- **[ringan] [kebenaran]** `pendalaman/undefined-behavior.mdx:87`
  - Kutipan: "`.at()` **memeriksa batas** dan menghentikan program dengan pesan yang jelas"
  - Masalah: `.at()` melempar exception `std::out_of_range`. Program baru berhenti jika exception itu tidak ditangkap, dan pesan output di :95 ("terminate called after throwing…") memang menunjukkan hal itu.
  - Usulan: "…melempar `std::out_of_range`; jika tidak ditangkap, program berhenti dengan pesan…".

### variasi-linked-list
- **[ringan] [keterbacaan]** `pendalaman/variasi-linked-list.mdx:319-428`, `:670-745`
  - Kutipan: "### Program lengkap" (fungsi :135-293 ditulis ulang utuh)
  - Masalah: halaman 1.332 baris, dan sebagian besar adalah pengulangan fungsi yang sama. Pembaca pemula sulit menemukan bagian yang baru.
  - Usulan: tempatkan program lengkap di dalam blok yang bisa dilipat (jika komponennya ada), atau beri komentar `// fungsi sama seperti di atas` pada bagian yang tidak berubah.

### algorithm
- **[ringan] [kebenaran]** `pustaka/algorithm.mdx:229`
  - Kutipan: "`cout << accumulate(v.begin(), v.end(), 0) << endl;     // ✗ -294967296`"
  - Masalah: ini overflow `int` bertanda, yaitu UB. Nilai `-294967296` hanya hasil yang biasa muncul. `variabel-dan-tipe-data.mdx:555` dan `bilangan-biner.mdx:275` sudah konsisten menyebut hal ini.
  - Usulan: `// ✗ overflow (UB), biasanya tampil -294967296`.

### cmath
- **[sedang] [kebenaran]** `pustaka/cmath.mdx:33`
  - Kutipan: "| `fmod(x, y)` | sisa bagi pecahan | `fmod(7.5, 2)` | `1.5` | `7.5 % 2` |"
  - Masalah: `%` Python bukan padanan `fmod` untuk bilangan negatif. Hasil uji: `fmod(-7.5, 2)` = `-1.5`, sedangkan Python `-7.5 % 2` = `0.5`. Padanan yang tepat adalah `math.fmod`. Perbedaan tanda ini persis jebakan `%` C++ vs Python yang dibahas di materi utama.
  - Usulan: ganti kolom Python menjadi `math.fmod(7.5, 2)`, lalu tambahkan catatan bahwa `%` Python mengikuti tanda pembagi.
- **[perlu-dicek] [kebenaran]** `pustaka/cmath.mdx:96`
  - Kutipan: "`abs` untuk `int` secara resmi berada di header `<cstdlib>`, sedangkan `<cmath>` menyediakannya untuk bilangan pecahan."
  - Masalah: sejak C++17 ([c.math.abs], LWG 2192/2294), `<cmath>` dan `<cstdlib>` sama-sama mendeklarasikan semua overload `abs`, termasuk `int`/`long`/`long long`. Klaim ini benar untuk C++11/14.
  - Usulan: "Sejak C++17, `<cmath>` sudah cukup untuk semua `abs`; compiler lama mungkin butuh `<cstdlib>`".

### iomanip
- **[sedang] [kebenaran]** `pustaka/iomanip.mdx:193-198`
  - Kutipan: "Untuk kembali ke format bawaan, gunakan `defaultfloat`" dan "`cout << defaultfloat << 2.0 << endl; // 2`"
  - Masalah: `defaultfloat` hanya mematikan `fixed`. Presisi tetap 2 karena `setprecision` menempel. Hasil uji: setelah contoh itu, `cout << defaultfloat << 3.14159` mencetak `3.1`, bukan `3.14159`. Contoh `2.0` kebetulan menyembunyikan masalah ini.
  - Usulan: "kembali ke format bawaan dengan `defaultfloat << setprecision(6)`". Ganti juga contohnya dengan angka yang memperlihatkan efeknya.

### vector
- **[ringan] [keterbacaan]** `pustaka/vector.mdx:141`
  - Kutipan: "`sort(nilai.rbegin(), nilai.rend());   // turun: 90 85 70 60`"
  - Masalah: `rbegin`/`rend` (iterator mundur) dipakai tanpa penjelasan. Halaman `<algorithm>` justru memakai `greater<int>()` untuk tujuan yang sama.
  - Usulan: samakan dengan `greater<int>()`, atau tambahkan komentar "`rbegin`/`rend` menelusuri dari belakang, sehingga hasilnya terbalik".

## Usulan pendalaman

### baris-ajaib
- **Tahap kompilasi.** Tambahkan bagian singkat "preprocessor → compiler → linker" agar pembaca paham asal `undefined reference to ...` dan bedanya dengan `was not declared in this scope`. Tautkan dari debugging.
- **`#include "berkas.h"` vs `<...>`.** Satu paragraf: header buatan sendiri vs pustaka standar. Bentuk ini akan muncul di kode AI multi-berkas.
- **Melihat exit code.** `echo $?` (Linux/macOS) atau `echo %errorlevel%`, plus contoh `return 1` saat input tidak valid. Ini membuat konsep exit code bisa dicoba.

### bilangan-biner
- **Konversi bertanda ↔ tak bertanda.** `(unsigned)-1`, dan kenapa `-1 < v.size()` bernilai `false`. Bagian ini menjembatani jebakan `size()` di pustaka/vector dan menjelaskan peringatan `-Wsign-compare`.
- **Masker dan flag bit dengan heksadesimal.** `x & 0xFF`, `x | (1 << k)` untuk himpunan kecil. Ini menyiapkan subset/bitmask di rekursi.
- **Tautan ke halaman baru "Bilangan pecahan".** Menjelaskan kenapa `double` tidak bisa menyimpan 0,1 dengan tepat, sebagai lanjutan alami dari biner.

### buffer
- **Membaca sampai input habis (EOF).** `while (cin >> x)`, Ctrl+D/Ctrl+Z, dan padanan Python `sys.stdin`/`for baris in sys.stdin`. Pola ini sangat umum di soal dan di kode AI, tetapi belum ada di seri (`while (cin >>` = 0 kemunculan).
- **Output hilang saat crash.** Program yang segfault setelah `cout << "debug\n"` bisa tidak menampilkan apa pun karena buffer belum di-flush. Bandingkan dengan `cerr` (tidak di-buffer) dan `endl`. Ini sangat praktis untuk debugging dan layak ditautkan dari membaca-error-dan-debugging.
- **Kenapa `"\n"` tetap tampil langsung di terminal.** Saat output ke terminal, baris biasanya langsung muncul. Saat dialihkan ke berkas (`./program > out.txt`), tidak. Ini mencegah pembaca menyimpulkan tabel `endl` vs `"\n"` itu salah.

### call-stack
- **Mengembalikan alamat atau reference variabel lokal.** Hubungkan frame yang di-pop dengan dangling pointer (memori-dinamis:36-50) dan reference menggantung (`int& f() { int x; return x; }`).
- **Rekursi ekor (_tail recursion_).** Jelaskan bahwa C++ tidak menjamin optimasinya dan Python tidak pernah melakukannya. Ini menjelaskan Callout "Program yang diam saja" (:233) secara utuh.
- **Kasus DFS pada graph berbentuk garis.** Contoh konkret DFS dengan n = 100.000 simpul yang meluap di C++ dan langsung `RecursionError` di Python, sebagai motivasi versi stack sendiri yang ditautkan dari dfs.mdx.
- **Backtrace di gdb (`bt`).** Padanan C++ untuk traceback Python, ditaruh di halaman ini atau di debugging.

### kompleksitas-waktu
- **Kompleksitas ruang.** Bagian baru: memo O(n), matriks O(n²), kedalaman rekursi sebagai ruang. Istilah ini belum ada di seri maupun glossary. Tambahkan juga ke glossary.
- **Salinan tersembunyi.** Mengirim `vector` by value di dalam rekursi atau perulangan (O(n) per panggilan), `s = s + c` vs `s += c`, `substr`/slicing `lst[1:]` di rekursi. Tautkan ke pass-by-value.
- **Tabel "batas n → kompleksitas yang lolos".** Misalnya n ≤ 20 → 2ⁿ, n ≤ 10⁴ → n², n ≤ 10⁶ → n log n, memakai perkiraan 10⁸ langkah/detik yang sudah ada di :163.
- **Pola perulangan lain.** `for (i = 1; i < n; i *= 2)` → O(log n), dan perulangan bersarang dengan batas bergantung (`j < i`), beserta penurunan n(n−1)/2.

### memoisasi
- **Memo dengan dua parameter atau lebih.** Contoh `map<pair<int,int>, long long>` di C++ dan `dict` dengan kunci tuple / `@cache` di Python. Ini terkait butir 3 "Subset berjumlah K" yang disebut tetapi tidak ditunjukkan.
- **Overflow dan modulo.** Grid besar atau tangga n = 100 melampaui `long long`, sehingga perlu `% 1000000007`, pola yang umum di soal DP. Sebutkan bahwa Python tidak butuh modulo tetapi melambat.
- **Contoh DP non-Fibonacci kecil.** Misalnya koin/kembalian (banyak cara atau koin minimum), agar pembaca melihat pola "tentukan arti `dp[i]`, transisi, urutan pengisian" di luar deret Fibonacci.

### memori-dinamis
- **Membebaskan seluruh linked list dengan benar.** Bagian dengan kesalahan klasik `delete p; p = p->next;` (use after free), lalu versi benar dengan `berikut`. Saat ini :93 hanya menyebut "harus di-delete satu per satu".
- **Peta memori program.** Diagram empat area (kode, global/statis, heap, stack) memakai `<MemoryBoxes>` atau tabel, supaya "stack" dan "heap" tidak terasa abstrak.
- **Struct berisi pointer yang disalin.** `Node a = *p;` atau menyalin struct pemilik membuat dua pemilik, berujung double delete. Ini pintu masuk ke ide RAII/`unique_ptr` dari :245.

### pass-by-value-dan-reference
- **Range-for: `for (int x : v)` vs `for (int& x : v)` vs `const auto&`.** Ini kesalahan paling umum (mengubah salinan). Saat ini hanya ada di pustaka/vector.
- **Reference menggantung.** `int& terbesar(vector<int> v)` yang mengembalikan reference ke parameter salinan.
- **Jebakan Python.** `daftar += [1]` mengubah objek pemanggil, sedangkan `daftar = daftar + [1]` tidak. Tambahkan juga argumen bawaan mutable `def f(x, data=[])`. Keduanya sering muncul di kode AI.
- **Struct besar dikirim by value.** Kaitkan dengan tabel "Pegangan praktis" (:121): struct `Siswa` berisi `string` termasuk data besar.

### pointer
- **`cout` pada `char*`.** `cout << p` untuk `char*` mencetak teks, bukan alamat, dan `char nama[] = "Budi"`. Ini jebakan klasik yang tidak terduga.
- **`const int*` vs `int* const`.** :235 hanya menyebut yang pertama.
- **Pointer liar (belum diisi).** Contoh `int* p; *p = 5;` dan bedanya dengan `nullptr`. Tunjukkan peringatan `-Wuninitialized`.
- **`Node*&` / `Node**` sebagai parameter.** Cara fungsi linked list mengubah `head` milik pemanggil. Ini menjelaskan kenapa linked-list/variasi memakai `return head` atau struct `DList&`.

### pointer-dan-array
- **Lokalitas cache.** Kenapa elemen bersebelahan membuat `vector` jauh lebih cepat daripada linked list walaupun Big-O-nya sama. Ini menguatkan klaim di variasi-linked-list:1321 dan matriks.
- **String gaya C.** `char s[] = "Budi"` berukuran 5 karena `'\0'`, serta hubungan `"Umur: " + 19` (UB) dengan aritmetika pointer.
- **Aturan "tepat setelah akhir".** Menghitung `nilai + 6` pun sudah UB, bukan hanya membacanya. Tambahkan satu kalimat di :132.

### undefined-behavior
- **Lengkapi tabel UB** (lihat temuan) dan kelompokkan per jenis.
- **UB vs unspecified vs implementation-defined.** Contoh `f() + g()` (urutan tidak ditentukan), `cout << i++ << i++`, dan `sizeof(int)`, agar "tidak ditetapkan" tidak dicampur dengan "bergantung compiler".
- **Contoh UB yang "menjalar".** Misalnya `for (int i = 0; i <= 4; i++) a[i]` pada `int a[4]` yang di `-O2` bisa menjadi perulangan tanpa akhir. Ini memperkuat pesan :66 "tidak bisa diuji dengan mencoba".
- **Jebakan saat memindahkan kode Python.** `a[-1]` sah di Python tetapi UB di C++. Tambahkan sebagai baris tabel karena sering muncul saat menerjemahkan kode AI.

### variasi-linked-list
- **Node penjaga (_dummy head_).** Implementasi singkatnya: setelah disebut di :1107 untuk `std::list`, tunjukkan bagaimana node penjaga menghapus semua cabang `if` di `hapusNode`.
- **Deteksi siklus Floyd (kura-kura dan kelinci).** Ini topik CS2 klasik dan cocok dengan bagian circular: "bagaimana tahu sebuah list melingkar?".
- **LRU cache (doubly list + map).** Contoh nyata kenapa "hapus node yang sudah dipegang O(1)" penting.
- **Masalah Josephus.** Variasi round-robin yang klasik, bisa dijadikan soal di linked-list.

### algorithm
- **Lambda sebagai pembanding dan predikat.** `sort(..., [](const Siswa& a, const Siswa& b) { return a.nilai > b.nilai; })`, `count_if`, `find_if`, `all_of`, beserta padanan `key=lambda`. Lihat usulan halaman baru.
- **`unique` + `erase`.** Menghapus duplikat setelah `sort`, padanan `sorted(set(v))`.
- **`next_permutation`.** Mencoba semua urutan, terhubung ke rekursi/brute force. Tambahkan `max({a, b, c})`, `fill`, `iota`, dan `gcd`/`lcm` dari `<numeric>`.
- **Kenapa pembanding harus `<`.** Satu kalimat dengan tautan ke algoritma-pengurutan:548. Saat ini :83 hanya melarang tanpa alasan.

### cmath
- **Jebakan `ceil(7 / 2)`.** Hasil uji: `3`, karena `7 / 2` sudah dibulatkan sebagai `int`. Tambahkan juga pola bilangan bulat `(a + b - 1) / b`. Contoh di :46 memakai `7.0 / 2` tanpa menyebut alasannya.
- **`pow` untuk bilangan bulat besar.** `(long long)pow(10, 18)` atau `pow(3, 35)` kehilangan presisi di atas 2⁵³, sehingga perlu fungsi pangkat bulat sendiri. Python `**` pada `int` selalu tepat.
- **NaN dan inf.** `sqrt(-1)`, `log(0)`, `1.0 / 0` tidak crash tetapi menghasilkan `nan`/`inf`. Python `math.sqrt(-1)` melempar `ValueError`.
- **Fungsi lain.** `log`, `log2`, `log10`, `exp`, dan trigonometri dalam radian (`sin(30)` bukan sin 30°).

### getline
- **`while (getline(cin, baris))`.** Membaca semua baris sampai EOF, padanan `for baris in sys.stdin`.
- **Memecah baris menjadi angka.** `istringstream` sebagai padanan `input().split()`. Lihat usulan pustaka baru.
- **Karakter `\r` dari berkas Windows (CRLF).** Teks hasil `getline` berakhiran `\r`, sehingga perbandingan string gagal diam-diam.

### iomanip
- **Pembulatan bergantung representasi dan mode.** Hasil uji: `fixed << setprecision(0) << 2.5` mencetak `2`, padahal `round(2.5)` mencetak `3`. `setprecision(2) << 2.675` mencetak `2.67` di kedua bahasa. Penting karena pustaka/cmath:87 menyatakan C++ membulatkan `.5` menjauhi nol, yang hanya berlaku untuk `round()`.
- **`printf("%.2f\n", x)`.** Padanannya dengan `fixed << setprecision(2)`, karena sering muncul di kode AI dan kode lama. Tambahkan bahaya mencampurnya setelah `sync_with_stdio(false)` (tautan ke baris-ajaib).
- **`setfill` menempel.** Contoh jam `07:05` diikuti `setw(5) << 42` yang tercetak `00042`.

### vector
- **Kapasitas dan `reserve`.** Tunjukkan `size()` vs `capacity()` yang berlipat dua saat `push_back`. Ini membuat "O(1) amortized" di kompleksitas-waktu bisa dilihat.
- **`v[-1]` bukan elemen terakhir.** Tabel :42 memasangkan `v.back()` ↔ `v[-1]`. Tambahkan peringatan bahwa `v[-1]` di C++ adalah UB.
- **Menghapus sambil menelusuri.** `erase` di dalam perulangan indeks melompati elemen, dan iterator menjadi tidak berlaku. Tambahkan pola `remove`/`erase` atau perulangan dari belakang.
- **`emplace_back`, `resize`, `assign`, dan membandingkan dua vector dengan `==`.** Bentuk-bentuk ini sering ditemui di kode AI.

### Halaman pendalaman/pustaka BARU yang paling dibutuhkan
Diurutkan dari prioritas tertinggi. Bukti celah diambil dari grep di `content/docs/cpp`.

1. **`pendalaman/bilangan-pecahan` (floating point, IEEE 754)** — prioritas tinggi.
   - Isi: kenapa `0.1 + 0.2 != 0.3`, membandingkan dengan toleransi (epsilon), `float` vs `double`, batas presisi 2⁵³, pembulatan `2.675`, serta `nan`/`inf`.
   - Celah: tidak ada satu pun halaman yang membahas ini (grep `0.1 + 0.2`/`epsilon`/`IEEE`/`presisi` = 0). Padahal pustaka/cmath:77 bergantung padanya ("Bilangan pecahan di komputer tidak selalu tepat").
   - Ditautkan dari: variabel-dan-tipe-data, operator-aritmatika, operator-perbandingan-dan-logika (`==` pada `double`), pustaka/cmath, pustaka/iomanip, bilangan-biner.
2. **`pendalaman/lambda-dan-pembanding`** — prioritas tinggi.
   - Isi: sintaks lambda `[](...) { ... }`, capture `[&]`, pembanding untuk `sort`/`priority_queue`/`set`, aturan _strict weak ordering_ (kenapa `<=` merusak `sort`), `count_if`/`find_if`, dan padanan `key=lambda` serta `functools.cmp_to_key` di Python.
   - Celah: grep `[](` dan `lambda` = 0 di seluruh seri, padahal lambda adalah bentuk paling umum di kode C++ dan Python buatan AI.
   - Ditautkan dari: algoritma-pengurutan (fungsi pembanding), heap-dan-priority-queue (`greater<pair<...>>`), map-dan-set, graph/bfs (urutan khusus), pustaka/algorithm.
3. **`pustaka/sstream` (+ membaca sampai EOF)** — prioritas tinggi.
   - Isi: `istringstream` untuk memecah satu baris menjadi angka atau kata (padanan `input().split()`), `while (cin >> x)`, `while (getline(cin, baris))`, `ostringstream` untuk menyusun teks, `stoi` dan exception-nya.
   - Celah: grep `stringstream` dan `while (cin >>` = 0.
   - Ditautkan dari: input-dan-output, perulangan (input sampai habis), string, matriks (membaca grid), pustaka/getline, pendalaman/buffer.
4. **`pendalaman/iterator-auto-dan-pair`** — prioritas tinggi-sedang.
   - Isi:
     - iterator (`begin`/`end`, `*it`, `it->second`, `rbegin`), `auto`, `pair`/`tuple`, _structured binding_ `auto& [k, v]`;
     - iterator tidak berlaku lagi setelah `push_back`/`erase`.
   - Celah: fitur-fitur ini sudah dipakai tetapi hanya dijelaskan sepintas di masing-masing halaman: `auto it` di trie (10×), `auto [nama, jumlah]` di debugging, `pair<int,string>` di heap, `posisi - v.begin()` di pustaka/algorithm, `find` di map-dan-set:122.
   - Ditautkan dari: array-dan-vector, map-dan-set, heap-dan-priority-queue, trie, linked-list (`std::list`), pustaka/vector, pustaka/algorithm.
5. **`pustaka/map` (map, unordered_map, set)** — prioritas sedang.
   - Isi: referensi ringkas operasi (`[]` yang menyisipkan diam-diam, `at`, `find`, `count`, `contains` C++20, `erase` saat iterasi, `lower_bound` pada `map`), urutan kunci, dan kenapa `unordered_map` bisa lambat (input anti-hash).
   - Catatan: map-dan-set sudah panjang (1.154 baris) dan bersifat materi. Halaman pustaka cukup menjadi tabel cepat seperti pustaka/vector.
   - Ditautkan dari: map-dan-set, hash-table, graph (adjacency), trie.
6. **`pustaka/string`** — prioritas sedang.
   - Isi: referensi `find`/`npos`, `substr`, `erase`/`insert`, `compare`, `to_string`/`stoi` (dan exception `invalid_argument`), fungsi `<cctype>` (`isdigit`, `toupper`), serta biaya `s = s + c` vs `s += c`.
   - Catatan: string.mdx punya tabel di :159, tetapi belum ada halaman referensi tempat AI-code idiom berkumpul.
   - Ditautkan dari: string, input-dan-output, trie, pustaka/getline.
7. **`pendalaman/const-dan-constexpr`** — prioritas sedang.
   - Isi: `const` pada variabel, parameter `const&`, `const int*` vs `int* const`, `constexpr`, dan konstanta ukuran array (`const int MAKS = 100005;` yang umum di kode lomba).
   - Catatan: `const` muncul di 28 berkas tanpa satu tempat penjelasan.
   - Ditautkan dari: variabel-dan-tipe-data, fungsi, pass-by-value, pointer, struct.
8. **`pustaka/random`** — prioritas rendah-sedang.
   - Isi: `mt19937` + `uniform_int_distribution` vs `rand() % n` (bias, seed `time(0)`), dan padanan modul `random` di Python.
   - Ditautkan dari: algoritma-pengurutan (pivot acak quick sort), membaca-error-dan-debugging (membuat data uji acak / _stress test_), hash-table.
9. **`pendalaman/assert-dan-pengujian`** — prioritas rendah.
   - Isi: `assert` di kedua bahasa, uji kasus tepi (kosong, satu elemen), dan _stress test_ brute force vs solusi cepat.
   - Ditautkan dari: membaca-error-dan-debugging dan variasi-linked-list:1188 ("uji dengan list kosong…").
10. **`pustaka/fstream` dan `pendalaman/template-dasar`** — prioritas rendah.
    - `fstream`: membaca/menulis berkas. Pengalihan `./program < input.txt` lebih relevan untuk seri ini.
    - `template-dasar`: membaca `template <typename T>` di kode AI. Cukup ditautkan dari pustaka/vector ("kenapa `vector<int>` pakai `< >`").

## Subtopik yang belum ada
| Halaman | Subtopik | Prioritas | Alasan |
| --- | --- | --- | --- |
| (seri) | Representasi bilangan pecahan / perbandingan `double` | tinggi | Tidak dibahas di mana pun. Sumber bug paling umum setelah overflow |
| (seri) | Lambda dan pembanding kustom | tinggi | 0 kemunculan. Selalu ada di kode AI dan di `sort`/`priority_queue` |
| buffer / getline | Membaca sampai EOF, `istringstream` | tinggi | Pola input standar di soal dan kode nyata, 0 kemunculan |
| kompleksitas-waktu | Kompleksitas ruang | tinggi | Belum ada di seri maupun glossary. Dibutuhkan memoisasi, rekursi, BFS |
| undefined-behavior | Fungsi tanpa `return`, wadah kosong, pembanding `<=`, geser bit | tinggi | Sudah ditautkan dari materi utama tetapi tidak ada di daftar |
| kompleksitas-waktu | Salinan tersembunyi (by value, `s = s + c`, slicing) | sedang | Penyebab O(n²) tak terduga yang tidak terlihat dari perulangan |
| pass-by-value-dan-reference | Range-for `&`, reference menggantung, `+=` pada list Python | sedang | Kesalahan pemula yang sangat sering |
| memori-dinamis | Membebaskan seluruh linked list (use-after-free `p = p->next`) | sedang | Kesalahan klasik tepat di materi yang menautkannya |
| vector | `reserve`/`capacity`, `v[-1]`, erase dalam loop | sedang | Menjembatani amortized O(1), UB, dan iterator invalidation |
| cmath | `ceil(int/int)`, `pow` untuk bilangan bulat besar, NaN/inf | sedang | Bug diam-diam yang sering muncul |
| iomanip | Pembulatan `fixed` (2.5 → 2), `printf` | sedang | Bertentangan dengan intuisi dari halaman cmath |
| pointer | `char*` dicetak sebagai teks, `int* const`, pointer liar | sedang | Jebakan klasik CS1 |
| pointer-dan-array | Lokalitas cache | sedang | Menjelaskan kenapa vector > linked list dalam praktik |
| variasi-linked-list | Node penjaga (implementasi), deteksi siklus Floyd | sedang | Teknik CS2 standar |
| call-stack | Rekursi ekor, return alamat lokal, gdb `bt` | sedang | Melengkapi model frame dan alat debug C++ |
| algorithm | `unique`+`erase`, `next_permutation`, `count_if`/`find_if`, `gcd` | sedang | Idiom pustaka yang umum di kode AI dan soal |
| memoisasi | Memo multi-parameter (map/tuple), modulo 1e9+7, DP koin | sedang | Pola DP berikutnya setelah Fibonacci |
| baris-ajaib | Tahap preprocess/compile/link, `#include "..."` | rendah | Menjelaskan `undefined reference` |
| bilangan-biner | Konversi signed↔unsigned, masker bit | rendah | Jembatan ke jebakan `size()` dan bitmask |
| (seri) | `<random>`, `assert`, `fstream`, template | rendah | Berguna untuk pengujian dan membaca kode, bukan inti CS1 |
