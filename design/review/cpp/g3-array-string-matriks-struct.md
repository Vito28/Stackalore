# Review G3 Struktur data dasar

## Ringkasan
Keempat halaman (array-dan-vector, string, matriks, struct) secara teknis sangat rapi. Semua nilai trace, output contoh, tabel, dan hitungan di Pembahasan sudah saya hitung ulang dan cocok dengan kode, termasuk prefix sum, bubble sort, perkalian matriks, grid tetangga, spiral, sudoku, klasemen, dan titik terdekat. Kekuatannya: perbandingan C++/Python yang tajam (UB vs `IndexError`, salinan vs alias), soal "perbaiki" dan "tebak output" yang melatih membaca kode, dan kesadaran overflow (`long long`). `matriks` adalah halaman terkuat dan satu-satunya yang punya `## Kesalahan yang sering terjadi`. Masalah terbesar ada tiga. Pertama, tiga halaman lain tidak punya bagian kesalahan umum, sehingga jebakan penting tersebar atau belum ada. Kedua, model salinan vs alias (C++ `=` menyalin, Python `=` berbagi objek) dan `for (T& x : v)` baru dijelaskan di matriks/struct, padahal pertama kali dibutuhkan di array. Ketiga, `string` memakai `string("apel")` dan `size_t` tanpa penjelasan, dan belum membedakan string literal dari `std::string`.

## Penilaian per halaman
| Halaman | Kebenaran | Keterbacaan | Kedalaman | Catatan singkat |
| --- | --- | --- | --- | --- |
| array-dan-vector | 5 | 4 | 3 | Akurat; belum ada bagian kesalahan umum, salinan vs alias, nilai awal array, `for (int& x : v)` |
| string | 5 | 3 | 3 | Akurat; `string("apel")`, `size_t`, dan "literal = alamat" muncul tanpa dasar; belum ada C-string/Unicode |
| matriks | 5 | 4 | 5 | Sangat lengkap dan benar; hanya catatan kecil |
| struct | 5 | 4 | 4 | Akurat; Callout salinan for-each salah jenis dan tanpa perbaikan; belum ada bagian kesalahan umum |

## Temuan

### array-dan-vector
- **[sedang] [aturan]** `content/docs/cpp/(struktur-data)/array-dan-vector.mdx:341` — "## Rangkuman" langsung setelah bagian Array dua dimensi — Tidak ada `## Kesalahan yang sering terjadi` (materi.md, susunan langkah 4). Jebakan off-by-one hanya ada di Callout (baris 56) dan bagian "Indeks di luar batas". (Catatan: contoh teladan `stack.mdx` juga menamai bagiannya "Jebakan", jadi aturan ini memang belum seragam.) → Tambahkan bagian berisi `### i <= n`, `### v[i] pada vector kosong` (`vector<int> v; v[0] = 5;` adalah UB; pakai `push_back` atau `vector<int> v(n)`), `### Mengubah x di for (int x : v)`, `### Nilai awal terkecil = 0` (sudah jadi Soal 5).
- **[ringan] [aturan]** `array-dan-vector.mdx:17-19` — "## Masalah: data yang banyak / Menyimpan nilai lima mahasiswa…" — Pembuka tidak menautkan materi sebelumnya. Tautan pertama baru muncul di baris 62 (perulangan). → Tambahkan satu kalimat yang menghubungkan ke [Fungsi]/[Perulangan], misalnya "dengan perulangan kamu bisa membaca 100 nilai, tetapi di mana menyimpannya?".
- **[ringan] [aturan]** `array-dan-vector.mdx:352` — "Kerjakan setiap soal sendiri dulu… Kecuali disebutkan lain, input diawali…" — Paragraf pengantar Latihan tidak menyebut batas konsep yang dipakai. Hal yang sama ada di `string.mdx:243`, `matriks.mdx:714`, dan `struct.mdx:448`. → Tambahkan kalimat seperti "Soal hanya memakai array/vector, perulangan, dan fungsi."
- **[ringan] [kebenaran]** `array-dan-vector.mdx:768` — "`%` di Python selalu menghasilkan nilai positif untuk pembagi positif" — Hasilnya bisa 0, jadi yang benar "tidak negatif". → Ganti dengan "tidak pernah negatif (0 sampai pembagi − 1)".
- **[ringan] [keterbacaan]** `array-dan-vector.mdx:1016` — "cout << p[r] - p[l - 1] << endl;" — Soal 9 menjamin q sampai 100.000, tetapi memakai `endl`. Padahal `matriks.mdx:1577` justru menjelaskan bahwa untuk 100.000 baris sebaiknya `"\n"`. → Samakan: pakai `"\n"` dan tautkan `pendalaman/buffer#endl-vs-n` di sini, karena halaman ini yang lebih dulu dibaca.
- **[ringan] [keterbacaan]** `array-dan-vector.mdx:46` vs `:346` — "Python memakai list, padanan array yang lebih fleksibel" / "Padanannya di Python adalah `list`" (untuk vector) — Padanan list tidak konsisten (array di satu tempat, vector di tempat lain), dan "lebih fleksibel" tidak dijelaskan. → Sebutkan sekali saja: list Python paling mirip `vector` (ukurannya bisa berubah), dan boleh berisi tipe campuran.
- **[ringan] [keterbacaan]** `array-dan-vector.mdx:787` — "Matriks dengan ukuran dari input dibuat dengan `vector<vector<int>> m(r, vector<int>(c));`" — Soal 7 bergantung pada konstruksi yang tidak dijelaskan di materi utama (baris 319 hanya menunjukkan bentuk `{{…}}`). Soal ini juga hampir sama dengan contoh di `matriks.mdx:130-186`. → Pindahkan Soal 7 ke materi Matriks dan ganti dengan soal 1D, atau jelaskan konstruktor itu satu kalimat di bagian Array dua dimensi.

### string
- **[sedang] [keterbacaan]** `string.mdx:96` — "`cout << boolalpha << (string("apel") < "jeruk") << endl;`" — `string("apel")` tidak dijelaskan. Pembaca yang menulis `"apel" < "jeruk"` akan membandingkan dua alamat literal, dan hasilnya tidak ditentukan (_unspecified_), bukan urutan abjad. Ini jebakan nyata yang sejalan dengan baris 83. → Tambahkan satu kalimat: "Kedua sisi harus `string`; dua teks literal dalam kutip tidak bisa dibandingkan dengan `<` atau `==`. Bungkus salah satunya dengan `string(...)` atau simpan di variabel." (`boolalpha` juga sebaiknya diberi komentar singkat.)
- **[sedang] [keterbacaan]** `string.mdx:171` — "`size_t at = email.find('@');`" — Tipe `size_t` muncul pertama kali tanpa penjelasan, dan `string::npos` (baris 161) tidak dijelaskan nilainya. → Jelaskan: `find` mengembalikan bilangan tak bertanda `size_t`, `npos` adalah nilai terbesarnya yang berarti "tidak ada", dan tautkan `pustaka/vector#jebakan-size-unsigned`.
- **[sedang] [aturan]** `string.mdx:67` — "### Jebakan: menggabung angka" — Tidak ada `## Kesalahan yang sering terjadi`. Satu-satunya jebakan diselipkan di bawah bagian konsep. → Buat bagian kesalahan berisi: `"Umur: " + umur` (pindahkan ke sini), `s[0] == "a"` (char dibandingkan dengan teks literal, error kompilasi; Python menerimanya), `if (s.find("x"))` (salah saat ditemukan di indeks 0 dan saat tidak ditemukan), dan `for (int i = 0; i < s.length() - 1; i++)` pada string kosong.
- **[ringan] [keterbacaan]** `string.mdx:83` — "Teks literal `"Umur: "` diperlakukan sebagai alamat memori, sehingga `+ 19` menggeser alamat itu" — Konsep alamat/pointer belum diajarkan, jadi kalimat ini menggantung. → Tambahkan `<Term>` atau `<DeepDive>` ke `/docs/cpp/pendalaman/pointer-dan-array`.
- **[ringan] [keterbacaan]** `string.mdx:221-224` — "`print(ord(c))` / `print(chr(ord(c) + 2))`" — `ord` dan `chr` hanya muncul di kode tanpa penjelasan di teks, padahal dipakai lagi di Soal 4 dan 8. → Tambahkan satu kalimat: `ord` mengubah karakter menjadi angka, `chr` kebalikannya. Python tidak bisa menulis `c + 2` langsung.
- **[ringan] [aturan]** `string.mdx:237` — "`substr`/`find` di C++ setara dengan _slicing_/`find` di Python" — Istilah _slicing_ pertama kali muncul di Rangkuman, tidak pernah di isi. → Perkenalkan istilahnya (tebal + Inggris miring) di baris 159 atau 191.

### matriks
- **[ringan] [kebenaran]** `matriks.mdx:505` — "Untuk matriks persegi pun, menulis ke matriks yang sama akan menimpa nilai yang belum sempat dipindahkan." — Ini benar hanya untuk rumus `hasil[j][r-1-i]` yang ditulis langsung. Rotasi matriks persegi di tempat tetap mungkin: transpos di tempat (Soal 7) lalu balik setiap baris (baris 503). → Ubah menjadi "…jika rumus ini dipakai langsung pada matriks yang sama…", lalu sebutkan bahwa matriks persegi bisa diputar di tempat dengan transpos lalu balik baris.
- **[ringan] [keterbacaan]** `matriks.mdx:632` — "`a[1][2]` adalah kotak ke-`1 × 4 + 2` = 6" — "kotak ke-6" mudah dibaca sebagai kotak keenam (1-based), padahal maksudnya indeks 6 (kotak ketujuh). → Tulis "berada di indeks 6 (dihitung dari 0)".
- **[ringan] [aturan]** `matriks.mdx:114-116` — "Untuk membuat matriks berisi nol, jangan menulis `[[0] * c] * r`…" — Callout `warning` hanya berisi larangan. Perbaikannya baru ada di blok kode sesudahnya (skill informasi: warning wajib menyertakan perbaikan). → Tambahkan "Pakai `[[0] * c for _ in range(r)]`."

### struct
- **[sedang] [aturan]** `struct.mdx:242-244` — `<Callout type="info" title="Perulangan for-each menghasilkan salinan">` — Ini jebakan yang membuat kode salah diam-diam, jadi seharusnya `warning`, dan Callout-nya tidak menyertakan perbaikan. `for (Mahasiswa& m : kelas)` baru muncul di Pembahasan Soal 3 (baris 634). Istilah "for-each" juga berbeda dengan "range-based for" di `array-dan-vector.mdx:86`. → Ubah ke `warning`, tambahkan "Tulis `for (Mahasiswa& m : kelas)` agar `m` adalah elemen aslinya", dan samakan istilahnya.
- **[sedang] [aturan]** `struct.mdx:436` — "## Rangkuman" langsung setelah "Bahan dasar struktur data berikutnya" — Tidak ada `## Kesalahan yang sering terjadi`. Kesalahan khas struct tersebar di dua Callout warning dan di Soal 2, 3, dan 9. → Kumpulkan di satu bagian: lupa `;`, memakai nama tipe (`Buku.halaman`), lupa `self.`, salinan di for, lupa `&` saat fungsi harus mengubah (catatan Soal 9, baris 1346), `a == b` pada struct, dan urutan inisialisasi tertukar antar-anggota bertipe sama.
- **[ringan] [aturan]** `struct.mdx:125-127` — "`Mahasiswa d;` tanpa nilai awal… Membacanya termasuk… Cara aman… Anggota `string` otomatis berisi teks kosong." — Isinya 4 kalimat, sedangkan batas skill informasi 3 kalimat. → Pindahkan kalimat terakhir ke komentar kode di baris 131 (yang sudah ada `// otomatis ""`), cukup hapus dari Callout.
- **[ringan] [kebenaran]** `struct.mdx:429` — "Bedanya hanya pada hak akses bawaan anggotanya" — Perbedaan `struct` dan `class` juga mencakup hak akses bawaan pewarisan. → Tulis "Bedanya hanya pada hak akses bawaan (anggota dan pewarisan)", atau cukup "hak akses bawaan".
- **[ringan] [aturan]** `struct.mdx:434` — "struct kecil bernama _node_" — Glossary memasukkan `node` ke Tetap Inggris, yang ditulis tanpa huruf miring. → Tulis "node".
- **[ringan] [keterbacaan]** `struct.mdx:426` — "[keterangan tipe](/docs/cpp/fungsi)" — `fungsi.mdx:66` menamainya "Petunjuk tipe di Python", dan tautannya tanpa anchor. → Samakan istilahnya dan arahkan ke Callout tersebut.
- **[ringan] [keterbacaan]** `struct.mdx:1065-1067` — Soal 8 "Irisan dua persegi panjang" — Batas koordinat tidak disebutkan, padahal `lebar * tinggi` dihitung sebagai `int`. Di soal lain halaman ini overflow justru ditekankan. → Tambahkan batas, misalnya |koordinat| ≤ 10.000, agar jelas `int` cukup.

## Usulan pendalaman

### array-dan-vector
- **Menyalin: C++ menyalin, Python berbagi.** Tambahkan bagian baru setelah "`vector`: array yang bisa bertambah": `vector<int> b = a;` menyalin seluruh isi, array biasa tidak bisa di-assign (`b = a` error), sedangkan Python `b = a` membuat dua nama untuk list yang sama (`b = a.copy()` / `a[:]` untuk salinan). Sertakan contoh output dan `MemoryBoxes`. Ini penting karena `matriks.mdx:682-699` dan `struct.mdx:142-162` mengandalkan konsep ini, tetapi pertama kali dibutuhkan di sini (Soal 3 pun sudah mengubah list).
- **Nilai awal array.** Di bagian "Membuat dan mengakses array": `int a[5];` lokal berisi sampah, `int a[5] = {};` semua 0, `int a[5] = {1, 2};` sisanya 0, `vector<int> v(5)` selalu 0. Ini jebakan klasik pemula dan kode AI, dan sejalan dengan Callout "Anggota yang belum diisi" di struct.
- **`for (int& x : v)` untuk mengubah elemen.** Di bagian "Mengolah array dengan perulangan", tunjukkan bahwa `x += 5` di `for (int x : v)` tidak mengubah vector, lalu versi `int&`. Saat ini hal ini baru muncul di struct dan `pustaka/vector.mdx:93`.
- **Biaya operasi.** Tabel kecil di akhir bagian vector: akses `v[i]` O(1) (alamat dihitung langsung), pencarian linear O(n), `push_back` cepat rata-rata, sisip/hapus di depan O(n). Tautkan ke `pendalaman/kompleksitas-waktu`. Ini menyiapkan Soal 9 yang sudah berbicara soal "langkah".
- **`at()` sebagai alat debugging.** Satu paragraf di "Indeks di luar batas": `v.at(i)` menghentikan program dengan pesan jelas. Saat ini hanya disebut di DeepDive pustaka.

### string
- **String literal vs `std::string`.** Tambahkan bagian pendek atau `info` + DeepDive: teks dalam kutip adalah array `char` berakhiran `'\0'`, bukan `string`. Inilah sebabnya `"Umur: " + 19` (baris 83) dan `"apel" < "jeruk"` salah, `"a" + "b"` gagal dikompilasi, dan `string("…")` diperlukan. Bagian ini menjelaskan dua hal yang sekarang menggantung.
- **Aturan perbandingan leksikografis.** Di "Membandingkan string": bandingkan per karakter dari kiri, awalan yang lebih pendek lebih kecil (`"ab" < "abc"`), dan jebakan angka sebagai teks (`"10" < "9"` bernilai true). Ini sering muncul saat data dibaca sebagai string. Cocok juga sebagai soal tebak output.
- **Biaya menyambung string di perulangan.** String Python _immutable_, jadi `hasil += c` (dipakai di Soal 4 dan 5) membuat string baru setiap kali. Tunjukkan pola list + `"".join(...)`, dan di C++ bedakan `s += c` dengan `s = s + c` (yang terakhir menyalin seluruh string). Taruh sebagai `info` di bagian "Mengubah isi string".
- **Karakter non-ASCII.** `info` di "Karakter adalah angka": `string("é").length()` bernilai 2 (byte UTF-8), sedangkan `len("é")` di Python bernilai 1. `toupper` hanya untuk huruf ASCII, dan `ord` Python mengembalikan kode Unicode. Ini perbedaan C++/Python yang nyata dan belum disebut.

### matriks
- **Delapan arah.** Perluas "Tetangga dan empat arah" dengan `dr[8]`/`dc[8]` (termasuk diagonal) untuk soal seperti Minesweeper atau langkah raja catur. Bisa juga menjadi variasi soal "hitung bom di sekitar".
- **Kasus tepi ukuran.** Fungsi-fungsi di halaman ini memakai `a[0].size()` (baris 289, 323, 482), yang UB jika `r = 0`. List Python juga bisa punya baris dengan panjang berbeda (_jagged_). Tambahkan satu paragraf di "Kesalahan yang sering terjadi" tentang memvalidasi ukuran sebelum `a[0]`.
- **Rotasi di tempat untuk matriks persegi.** Lanjutan Soal 7: transpos di tempat + balik setiap baris = putar 90° tanpa matriks baru. Ini melengkapi klaim di baris 503-505.

### struct
- **Bagian "Kesalahan yang sering terjadi"**, lihat temuan. Ini yang paling berdampak, karena kesalahan-kesalahannya sudah ada di soal tetapi tidak dirangkum.
- **Banyak nilai kembalian di Python.** Di "Mengembalikan struct dari fungsi", sebutkan pola Python yang paling umum: `return terkecil, terbesar, rata` + `a, b, c = f(...)` (tuple). Bandingkan kapan memilih tuple vs class/dataclass, dan sebutkan `pair` di C++ sebagai jembatan ke materi map. Pembaca akan sering melihat pola ini di kode Python buatan AI.
- **Nilai awal nol tanpa nilai bawaan.** Di Callout "Anggota yang belum diisi" atau sesudahnya: `Mahasiswa d{};` mengisi semua anggota angka dengan 0, dan `{"Budi"}` mengisi sisa anggota dengan 0 walau tanpa nilai bawaan. Pembaca jadi paham bahwa sampah hanya muncul pada `Mahasiswa d;` lokal.
- **Struct berisi vector.** Contoh `struct Mahasiswa { string nama; vector<int> nilai; };` (nilai per mapel), menyambung ke tabel di awal `matriks.mdx`. Ini menunjukkan bahwa salinan struct juga menyalin vector di dalamnya, sehingga `const&` makin penting.

## Subtopik yang belum ada
| Halaman | Subtopik | Prioritas (tinggi/sedang/rendah) | Alasan |
| --- | --- | --- | --- |
| array-dan-vector | Menyalin array/vector vs alias list Python | tinggi | Dasar model memori yang dipakai di matriks dan struct, sumber bug paling umum saat membaca kode Python |
| array-dan-vector | Inisialisasi array (`{}`, sebagian, tanpa nilai awal) | tinggi | Nilai sampah adalah bug klasik CS1 |
| array-dan-vector | Mengirim array biasa (bukan vector) ke fungsi, ukurannya hilang | sedang | Lazim di kuliah CS1 dan kode lama/AI (`int a[], int n`) |
| array-dan-vector | `std::array` | rendah | Alternatif modern array tetap, cukup disebut di DeepDive |
| string | C-string / `char[]` dan `'\0'` | tinggi | Menjelaskan perilaku literal yang dipakai halaman ini, umum di CS1 |
| string | Memecah string dengan pemisah (`stringstream`/`getline` dengan delimiter, `split`) | sedang | Pekerjaan sangat umum; Soal 9 menulisnya manual tanpa menyebut cara pustaka |
| string | `insert`, `erase`, `replace`, `reverse` | sedang | Operasi dasar `std::string` yang belum ada di tabel operasi |
| string | Fungsi `<cctype>` (`isalpha`, `isdigit`, `isspace`) di materi utama | rendah | Saat ini hanya disebut di akhir Pembahasan Soal 2 |
| string | `stoi` gagal pada input tidak valid | rendah | Perbedaan perilaku dengan `int()` Python (exception) |
| matriks | Tetangga 8 arah | sedang | Pola grid yang umum setelah 4 arah |
| matriks | Array 2D bawaan sebagai parameter (`int a[][4]`) | rendah | Masih muncul di soal kuliah dan kode lama |
| matriks | Memeriksa simetri / segitiga atas-bawah | rendah | Latihan klasik pemakaian syarat `i`/`j` yang sudah ditabelkan di baris 215-220 |
| struct | `pair` / `tuple` dan tuple Python | sedang | Pembungkus dua nilai paling umum; dipakai di map/set dan graph berikutnya |
| struct | Mengurutkan vector berisi struct menurut satu anggota | sedang | Penerapan paling umum struct di CS1; minimal tautan ke materi pengurutan |
| struct | Struct berisi vector/array | rendah | Melengkapi "struct di dalam struct" dan biaya salinan |
