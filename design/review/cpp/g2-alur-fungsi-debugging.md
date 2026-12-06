# Review G2 Alur program, Fungsi, Debugging

## Ringkasan

Kelima halaman berkualitas tinggi. Faktanya akurat, nilai trace dan output di teks cocok dengan kodenya, dan latihannya bertingkat dengan baik (pola "perbaiki program" dan "tebak output" sangat cocok dengan tujuan seri). Saya memverifikasi angka-angka kunci: 13!/20!, Collatz 27 (111 langkah, 9232), batas >50 miliar di bawah 1 juta, Fibonacci ke-90, 161.700 iterasi, dan semua trace/ASan/nomor baris di halaman debugging. Semua cocok. Peringatan `-Wall -Wextra` di `cek.cpp` dan soal parkir juga saya cek dengan g++ 13.3, dan hasilnya persis sama. Masalah terbesar bersifat struktural: empat dari lima halaman tidak punya bagian `## Kesalahan yang sering terjadi` sesuai aturan, padahal percabangan disebut sebagai "contoh terbaik" dan justru memakai judul serta posisi yang menyimpang. Ada dua kesalahan isi yang perlu diperbaiki: `a = tambahSatu(a);` memanggil fungsi `void` (fungsi), dan tabel jenis kesalahan yang menyebut salah ketik nama variabel di Python ketahuan "sebelum dijalankan" (debugging). Dari sisi kedalaman, celah terpenting adalah perbedaan scope blok C++ dan Python, kebingungan `print` dan `return`, debugger (breakpoint/step), dan `assert`.

## Penilaian per halaman

| Halaman | Kebenaran | Keterbacaan | Kedalaman | Catatan singkat |
| --- | --- | --- | --- | --- |
| percabangan | 5 | 5 | 4 | Rapi dan akurat. Bagian jebakan salah judul dan posisi. Belum membahas truthiness, dangling else, dan scope blok |
| perulangan | 5 | 4 | 4 | Trace dan latihan sangat baik. `break` dipakai sebelum diperkenalkan. Tidak ada bagian kesalahan baku. Perbedaan `for` C++/Python belum dibahas |
| perulangan-bersarang | 5 | 4 | 3 | Pendek. Tidak ada bagian kesalahan. Analisis jumlah langkah berhenti di "luar × dalam" |
| fungsi | 4 | 4 | 3 | `a = tambahSatu(a)` pada fungsi `void`. Belum membahas print vs return, scope blok, overloading, atau tautan ke call stack |
| membaca-error-dan-debugging | 4 | 5 | 4 | Contoh nyata dan terverifikasi. Klaim NameError Python keliru di tabel. Belum membahas debugger, `assert`, `.at()`, atau linker error |

## Temuan

### percabangan

- **[sedang] [aturan]** `content/docs/cpp/(alur-program)/percabangan.mdx:229` — "## Jebakan yang sering terjadi". Aturan materi.md meminta `## Kesalahan yang sering terjadi` yang diletakkan setelah semua konsep, tepat sebelum Rangkuman. Di sini bagian itu berada di tengah, dan sesudahnya masih ada `## Operator ternary` (L266) dan `## Contoh lengkap` (L280). Selain itu, butir `### = bukan ==` (L258) tidak berisi kode `// ✗` maupun perbaikannya, dan butir titik koma (L249) tidak menyebut perbaikannya. → Ganti judulnya, pindahkan ternary dan contoh kalkulator ke atas bagian ini, lalu lengkapi setiap butir dengan kode ✗ dan perbaikannya. Ini penting karena halaman ini dijadikan acuan oleh aturan.
- **[ringan] [kebenaran]** `percabangan.mdx:204` — "`switch` di C++ hanya bisa memeriksa **bilangan bulat** dan **`char`**". Yang benar: semua tipe integral (termasuk `bool`, `long long`) dan `enum`. Syarat penting yang belum disebut: nilai `case` harus **konstanta** yang diketahui saat kompilasi (tidak boleh variabel) dan tidak boleh ganda. → Tambahkan kalimat tentang `case` yang harus konstanta. Contohnya, `case batas:` dengan `int batas` biasa akan ditolak compiler.
- **[ringan] [keterbacaan]** `percabangan.mdx:192` — "`match pilihan:          # match tersedia sejak Python 3.10`". `match` disajikan sebagai padanan `switch` tanpa peringatan bahwa `case nama_variabel:` **tidak membandingkan**, melainkan menangkap nilai apa pun. Kode AI sering terjebak di sini. → Tambahkan satu kalimat atau Callout `warning`: "`case MAKS:` dengan nama biasa selalu cocok. Untuk membandingkan dengan konstanta, pakai literal atau nama bertitik."

### perulangan

- **[sedang] [aturan]** `content/docs/cpp/(alur-program)/perulangan.mdx:360` — "## Kesalahan "kurang satu" (off-by-one)". Halaman ini tidak punya `## Kesalahan yang sering terjadi`. Off-by-one berdiri sebagai bagian konsep tanpa ✗ dan perbaikan, sedangkan perulangan tanpa akhir hanya berupa Callout (L91). → Satukan di bawah `## Kesalahan yang sering terjadi` dengan `###`: off-by-one, lupa pembaruan (infinite loop), titik koma setelah `while (...);` atau `for (...);`, dan akumulator yang di-reset di dalam perulangan.
- **[sedang] [keterbacaan]** `perulangan.mdx:218-222` — "`# Python tidak punya do-while. Polanya: ulangi terus, keluar dengan break.` … `while True:` … `break`". `break` baru diperkenalkan di L238, tetapi di sini sudah dipakai tanpa penjelasan. → Pindahkan bagian `break`/`continue` ke atas `do-while`, atau tambahkan satu kalimat pengantar ("`break` menghentikan perulangan; dibahas di bagian berikut").
- **[ringan] [aturan]** `perulangan.mdx:92` — "tidak pernah berhenti (_infinite loop_)". Menurut glossary, kemunculan pertama ditulis `**perulangan tanpa akhir** (_infinite loop_)`. Rangkuman (L387) juga hanya memakai istilah Inggris. → Pakai istilah Indonesia yang ditebalkan saat pertama muncul.
- **[ringan] [keterbacaan]** `perulangan.mdx:364-368` — "`for (int i = 0; i <= 5; i++)   // 6 putaran ...`". Tiga kepala `for` tanpa badan, ditulis berturut-turut, adalah kode C++ yang sah dan berarti **tiga perulangan bersarang**. Pemula bisa salah mengira atau menyalinnya. → Ubah menjadi tabel (kode | banyak putaran | nilai `i`), atau beri setiap baris badan `{ }`.
- **[ringan] [keterbacaan]** `perulangan.mdx:180` — "variabel `i` yang dibuat di dalam `for` hanya bisa dipakai di dalam perulangan itu". Padanan Python-nya tidak disebut. Di Python, `i` tetap ada setelah perulangan, dan nilainya **5** untuk `range(1, 6)`, bukan 6 seperti versi `while`. Ini bertolak belakang dengan pelajaran trace di L89 ("`i` bernilai 4, bukan 3"). → Tambahkan baris di tabel perbandingan atau Callout `info`.

### perulangan-bersarang

- **[sedang] [aturan]** `content/docs/cpp/(alur-program)/perulangan-bersarang.mdx:212` — "## Rangkuman" langsung menyusul bagian `break`, tanpa `## Kesalahan yang sering terjadi`. → Tambahkan bagian itu dengan beberapa kandidat: (1) flag/akumulator diinisialisasi di luar perulangan luar, padahal harus di-reset per putaran (sudah dijelaskan di Pembahasan Soal 8 L693, cukup diangkat ke materi); (2) `endl`/`print()` diletakkan di dalam perulangan dalam; (3) memakai nama pencacah yang sama untuk kedua perulangan; (4) mengira `break` keluar dari semua perulangan.
- **[ringan] [kebenaran]** `perulangan-bersarang.mdx:147` — "karena C++ dan kebanyakan bahasa lain tidak punya jalan pintas ini". C++ punya `string(n, '*')`, dan Java/JavaScript punya `.repeat(n)`. Yang tidak ada di C++ hanyalah operator `*` untuk teks. → "C++ tidak bisa mengalikan teks dengan `*`. Cara lain dibahas di materi String. Pahami dulu versi perulangannya."
- **[ringan] [keterbacaan]** `perulangan-bersarang.mdx:16` — "Bayangkan jam digital. Setiap kali jarum jam bergerak satu langkah, jarum menit harus berputar penuh…". Jam digital tidak punya jarum, dan urutan kalimatnya terbalik: menit berputar penuh *sebelum* jam bertambah. → "Bayangkan jam digital: sebelum angka jam bertambah satu, angka menit harus berjalan dari 00 sampai 59."
- **[ringan] [keterbacaan]** `perulangan-bersarang.mdx:210` — "cara paling rapi adalah memindahkan perulangan itu ke dalam sebuah fungsi lalu memakai `return`". Fungsi baru diajarkan di materi berikutnya. Pola flag `ketemu` yang bisa langsung dipakai pembaca (dan dibutuhkan Soal 7) tidak ditunjukkan di materi. → Tampilkan pola flag lebih dulu, lalu sebut `return` sebagai alternatif setelah materi Fungsi.

### fungsi

- **[sedang] [kebenaran]** `content/docs/cpp/(fungsi)/fungsi.mdx:247` — "kembalikan hasilnya dengan `return`, lalu simpan di pemanggil (`a = tambahSatu(a);`)". `tambahSatu` di contoh tepat di atasnya (L225) bertipe `void`, jadi baris itu tidak terkompilasi (`void value not ignored as it ought to be`). → Tunjukkan versi yang benar: `int tambahSatu(int x) { return x + 1; }` lalu `a = tambahSatu(a);`.
- **[sedang] [aturan]** `fungsi.mdx:336` — "## Rangkuman" tidak didahului `## Kesalahan yang sering terjadi`. → Tambahkan bagian itu: (1) lupa `return` pada fungsi non-`void` (_undefined behavior_ di C++, `None` di Python; sekarang hanya ada di Soal 6); (2) memanggil fungsi tanpa menyimpan hasilnya (`gandakan(a);`); (3) **mencetak di dalam fungsi alih-alih `return`**; (4) fungsi dipanggil sebelum dideklarasikan; (5) Python: lupa `()` sehingga yang tercetak `<function ...>`.
- **[ringan] [keterbacaan]** `fungsi.mdx:257-268` — "`garis();          // 20 tanda -`". Pemanggilan ditulis di luar fungsi apa pun, padahal di C++ hal itu tidak sah. Pemula yang menyalinnya akan mendapat error. → Bungkus dengan `int main() { ... }`, atau beri komentar `// di dalam main`.
- **[ringan] [keterbacaan]** `fungsi.mdx:215` — "Variabel **global** … sebaiknya dihindari". Pembahasan Soal 10 (L1083) lalu memakai `const int BIAYA_TRANSFER` global tanpa penjelasan. → Tambahkan setengah kalimat: konstanta global (`const`) wajar dipakai, yang dihindari adalah variabel global yang bisa diubah.

### membaca-error-dan-debugging

- **[sedang] [kebenaran]** `content/docs/cpp/(debugging)/membaca-error-dan-debugging.mdx:29` — "**Compile error** / syntax error | Saat dikompilasi (C++) atau sebelum dijalankan (Python) | Lupa `;`, salah ketik nama variabel". Di Python, salah ketik nama variabel **tidak** ketahuan sebelum program dijalankan. Error-nya baru muncul sebagai `NameError` saat baris itu dieksekusi, dan Soal 7 halaman ini sendiri (L846) menunjukkannya. Untuk Python, kesalahan ini adalah runtime error. → Pisahkan contohnya: "Lupa `;` (C++), lupa `:` (Python), salah ketik nama (C++)". Tambahkan catatan bahwa di Python salah ketik nama baru ketahuan saat barisnya dijalankan.
- **[ringan] [aturan]** `membaca-error-dan-debugging.mdx:17` — "## Kenapa materi ini penting sebelum vibe coding". Aturan gaya bahasa justru memakai `_vibe coding_` sebagai contoh istilah yang harus miring. Istilah ini juga tidak pernah dijelaskan di badan teks. → Tulis miring, lalu tambahkan satu kalimat definisi di paragraf pertama.
- **[ringan] [aturan]** `membaca-error-dan-debugging.mdx:302` — `<Callout type="warning" title="Etika dan keamanan">`. Judulnya berupa kategori, bukan inti pesan. Isinya juga bukan jebakan yang membuat kode salah diam-diam, jadi `warning` kurang tepat. → Pakai Callout tanpa `type` dengan judul spesifik, misalnya "Jangan tempel data pribadi atau kunci API ke AI".
- **[ringan] [keterbacaan]** `membaca-error-dan-debugging.mdx:256-259` — "`print(f"[debug] {i=} {total=}")`". Padanan Python ini menulis ke stdout, bukan ke aliran error seperti `cerr`. Jadi baris debug bercampur dengan output yang diperiksa penguji, dan perbedaan ini tidak disebut. → Pakai `print(..., file=sys.stderr)`, atau tambahkan satu kalimat tentang perbedaannya.
- **[perlu-dicek] [aturan]** `membaca-error-dan-debugging.mdx:306` — halaman tidak punya `## Kesalahan yang sering terjadi`. Karena seluruh halaman membahas kesalahan, mungkin ini memang pengecualian yang disengaja. → Jika disengaja, catat pengecualiannya di materi.md. Jika tidak, tambahkan bagian berisi kesalahan saat debugging, misalnya mengubah banyak hal sekaligus, mengabaikan peringatan, dan lupa menghapus baris debug.

## Usulan pendalaman

### percabangan

- **Scope blok di C++ vs Python**: bagian `##` baru setelah "Percabangan bersarang". Jelaskan kenapa C++ harus menulis `char mutu;` *sebelum* `if` (L99), sedangkan Python boleh membuat `mutu` di dalam cabang lalu memakainya sesudahnya. Sertakan contoh error `'mutu' was not declared in this scope` jika variabel dideklarasikan di dalam blok. Ini perbedaan yang paling sering membingungkan saat menerjemahkan kode antara kedua bahasa.
- **Nilai kebenaran selain `bool` (truthiness)**: bagian baru, atau tambahan di jebakan `=`/`==`. Di C++, `if (n)` berarti `n != 0`. Di Python, `if s:` bernilai salah untuk `0`, `""`, `[]`, dan `None`. Ini menjelaskan *kenapa* `if (x = 5)` dianggap benar, dan pola ini sangat sering muncul di kode AI.
- **Dangling else**: tambahkan di "Jebakan/Kesalahan". Contohnya `if (a) if (b) x(); else y();` tanpa kurung kurawal, dengan `else` yang menempel ke `if` terdekat. Ini memperkuat aturan "selalu pakai `{}`".
- **Membandingkan bilangan pecahan**: soal BMI dan nilai akhir memakai `double`. Tambahkan Callout `warning` singkat bahwa `==` pada `double` berbahaya (`0.1 + 0.2 == 0.3` bernilai salah), sedangkan perbandingan `<`/`>=` terhadap batas biasanya aman.
- **Soal baru (menengah)**: "Tebak output `match`". Sebuah `case` memakai nama variabel biasa, dan pembaca harus menyadari bahwa cabang itu menangkap semua nilai.

### perulangan

- **`for` C++ vs `for` Python secara semantik**: tabel atau Callout `info` di bagian `range()`. Mengubah `i` di dalam badan `for` C++ mengubah putaran berikutnya, sedangkan di Python tidak berpengaruh karena nilai diambil ulang dari `range`. Variabel `i` di Python juga tetap ada setelah perulangan. Ini penting untuk membaca dan menerjemahkan kode.
- **Membaca sampai input habis**: tambahkan pola `while (cin >> x)` dan padanan Python-nya (`for baris in sys.stdin`) setelah bagian tanda berhenti. Pola ini sangat umum di soal judge dan di kode AI, tetapi belum pernah ditunjukkan.
- **Invariant sederhana**: satu paragraf atau DeepDive. Contohnya, "di awal setiap putaran, `total` = jumlah data yang sudah dibaca". Ini langsung menyiapkan materi pengurutan dan pencarian, serta keterampilan memeriksa kode.
- **Kesalahan pencacah pecahan**: contoh `for (double x = 0; x != 1; x += 0.1)` yang tidak pernah berhenti, sebagai butir di bagian Kesalahan.
- **Akumulator yang meluap**: hubungkan Soal 2 (faktorial) dengan aturan praktis untuk memilih `long long` saat menjumlah atau mengalikan banyak data.

### perulangan-bersarang

- **Menghitung langkah untuk batas dalam yang berubah**: perluas bagian "Urutan eksekusi". Batas `j` dari `i` sampai `n` menghasilkan 1 + 2 + … + n = n(n+1)/2 langkah (Soal 3 sudah menyinggungnya). Tautkan dengan DeepDive ke `pendalaman/kompleksitas-waktu` dan sebut bahwa keduanya tetap "kuadratik". Ini fondasi analisis algoritma pengurutan.
- **Pola "semua pasangan i < j"**: bagian baru. `for i …; for j = i + 1 …` untuk membandingkan setiap pasangan tepat sekali, misalnya mencari dua nilai kembar atau dua bilangan yang jumlahnya `s`. Pola ini dipakai di Soal 10 dan nanti di bubble sort, tetapi belum dijelaskan di materi.
- **Tabel trace dua tingkat**: contoh trace dengan kolom `i`, `j`, dan akumulator untuk kasus yang punya kondisi (misalnya menghitung pasangan). Di materi baru ada urutan pasangan tanpa variabel lain.
- **Keluar dari semua perulangan**: tunjukkan pola flag (yang dipakai Soal 7) di materi. Untuk Python, sebutkan juga `for … else` sebagai pengetahuan membaca kode.

### fungsi

- **`print` vs `return`**: bagian `##` baru setelah "Fungsi tanpa nilai kembalian". Tunjukkan fungsi yang mencetak hasil dan fungsi yang mengembalikan hasil, lalu `hasil = f(3) + 1` yang gagal (atau menjadi `None + 1`) pada versi `print`. Ini kesalahan konseptual nomor satu di CS1.
- **Scope blok dan `global` di Python**: perluas "Ruang lingkup variabel". Variabel di dalam `if`/`for` C++ hanya hidup di blok itu, sedangkan Python berskop fungsi. Di Python, menetapkan nilai ke nama global di dalam fungsi membuat variabel lokal baru, dan membacanya sebelum ditetapkan menghasilkan `UnboundLocalError`. Soal 5 adalah tempat yang ideal untuk menambah satu pertanyaan.
- **Tautkan call stack**: `<DeepDive>` ke `pendalaman/call-stack` setelah paragraf "eksekusi melompat" (L62), atau di Pembahasan Soal 5. Frame per panggilan menjelaskan *kenapa* tiga `x` tidak saling mengganggu. Halaman itu saat ini hanya kembali ke Rekursi, jadi perlu dicek apakah bisa dibaca dari materi Fungsi.
- **Overloading C++**: bagian pendek. Dua fungsi `maks(int, int)` dan `maks(double, double)` dengan nama sama, ditambah catatan bahwa Python tidak mengenal fitur ini (definisi kedua menimpa yang pertama).
- **Aturan nilai bawaan dan argumen bernama**: di bagian "Nilai bawaan parameter". Di C++, parameter bernilai bawaan harus di kanan. Python punya argumen bernama (`garis(simbol="=")`) yang tidak ada di C++.

### membaca-error-dan-debugging

- **Debugger (breakpoint, step over/into, watch)**: bagian baru di "Teknik debugging". Isinya alur minimal dengan debugger IDE (VS Code/Code::Blocks) atau `gdb` (`break`, `run`, `next`, `print`, `bt` untuk mencari baris penyebab segfault). Ini teknik baku CS1 yang belum ada sama sekali, dan sekaligus mengatasi masalah "C++ tidak memberi nomor baris".
- **`assert`**: perluas "Uji setiap fungsi secara terpisah". Contohnya `assert(isPrima(2));` dengan `<cassert>` dan `assert is_prima(2)` di Python, sehingga uji yang sekarang hanya dideskripsikan bisa dijalankan otomatis.
- **Pemeriksaan batas tanpa sanitizer**: `data.at(i)` (melempar `out_of_range`) dan `-D_GLIBCXX_DEBUG`. Ini jalan keluar untuk pengguna MinGW/Windows yang disebut di L218 tidak punya sanitizer.
- **Mengecilkan masalah**: bagian teknik baru. Buat contoh input sekecil mungkin yang masih gagal, nonaktifkan separuh kode, dan bandingkan dengan solusi brute force pada input acak (*stress test*). Materi algoritma sudah dilalui, jadi teknik ini relevan untuk kode AI.
- **Perbedaan runtime error antar-tipe**: di "Runtime error di C++". `1.0 / 0` pada `double` di C++ menghasilkan `inf` tanpa error, sedangkan Python tetap `ZeroDivisionError`. Rekursi tanpa akhir dan `int` yang meluap juga berperilaku diam di C++.

## Subtopik yang belum ada

| Halaman | Subtopik | Prioritas (tinggi/sedang/rendah) | Alasan |
| --- | --- | --- | --- |
| percabangan | Scope blok (variabel yang dideklarasikan di dalam `if`) C++ vs Python | tinggi | Sumber error tersering saat menerjemahkan C++ ↔ Python |
| percabangan | Truthiness (`if (n)`, `if s:`, `None`, list kosong) | tinggi | Sangat umum di kode nyata dan kode AI. Menjelaskan perilaku `if (x = 5)` |
| percabangan | Dangling else | sedang | Topik klasik CS1 dan alasan kuat untuk selalu memakai `{}` |
| percabangan | Syarat `case` konstanta, deklarasi variabel di dalam `case` (butuh `{}`) | sedang | Compile error yang sering membingungkan pemula ("jump to case label") |
| percabangan | Perbandingan `double` dengan `==` | sedang | Soal BMI/nilai akhir memakai pecahan |
| perulangan | Membaca sampai EOF (`while (cin >> x)`) | sedang | Pola input baku di judge dan di kode AI |
| perulangan | Perbedaan semantik `for` C++ vs Python (mengubah `i`, nilai `i` setelah loop) | tinggi | Diperlukan untuk menelusuri dan menerjemahkan kode dengan benar |
| perulangan | Invariant perulangan (informal) | sedang | Dasar memeriksa kebenaran kode, dipakai lagi di sorting/searching |
| perulangan | Pencacah/kondisi berbasis `double` | rendah | Penyebab klasik infinite loop |
| perulangan-bersarang | Jumlah langkah segitiga n(n+1)/2 dan tautan ke kompleksitas | tinggi | Jembatan ke analisis algoritma. Saat ini hanya "luar × dalam" |
| perulangan-bersarang | Pola pasangan `i < j` | sedang | Dipakai di soal dan di algoritma pengurutan |
| perulangan-bersarang | `continue` di perulangan bersarang, `for … else` Python | rendah | Melengkapi pembahasan `break` |
| fungsi | `print` vs `return` | tinggi | Kesalahan konseptual paling umum di CS1 |
| fungsi | `global`/`UnboundLocalError` di Python, scope blok | tinggi | Melengkapi bagian scope yang baru mencakup tingkat fungsi |
| fungsi | Overloading fungsi (C++) | sedang | Topik standar CS1 C++, sering muncul saat membaca kode |
| fungsi | Mengembalikan lebih dari satu nilai (tuple Python vs reference/struct C++) | sedang | Pertanyaan alami pemula, dan perbedaan C++/Python yang jelas |
| fungsi | Argumen bernama Python, aturan urutan nilai bawaan C++ | rendah | Sering terlihat di kode Python |
| fungsi | Call stack / frame (tautan pendalaman) | sedang | Pendalamannya sudah ada, tinggal ditautkan |
| membaca-error-dan-debugging | Debugger (breakpoint, step, watch, `bt`) | tinggi | Teknik baku yang sama sekali belum ada |
| membaca-error-dan-debugging | `assert` / uji otomatis sederhana | tinggi | Mengubah "uji fungsi terpisah" menjadi praktik yang bisa dijalankan |
| membaca-error-dan-debugging | Linker error (`undefined reference to ...`) | sedang | Muncul saat ada prototype tanpa definisi (materi Fungsi) atau salah nama `main` |
| membaca-error-dan-debugging | `vector::at()`, `-D_GLIBCXX_DEBUG` | sedang | Alternatif sanitizer untuk Windows/MinGW |
| membaca-error-dan-debugging | Error Python lain: `KeyError`, `AttributeError`, `TypeError: 'NoneType' ...`, `UnboundLocalError` | sedang | Struktur data (dict/class) dan fungsi tanpa `return` sudah dipelajari |
| membaca-error-dan-debugging | Mengecilkan masalah / stress test brute force | sedang | Teknik kunci untuk memverifikasi kode AI |
| membaca-error-dan-debugging | Program "hang" (infinite loop): cara mendeteksi dan menghentikan | rendah | Jenis kegagalan yang tidak menghasilkan pesan apa pun |
