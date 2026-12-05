# Review G1 Pengenalan & Dasar

## Ringkasan
Kualitas kelompok ini tinggi. Hampir semua nilai trace, tabel output, dan hasil hitungan di soal saya cek ulang dan benar: soal 8 I/O, soal 9–10 aritmatika, soal 10 perbandingan, soal 9–10 bitwise, dan peringatan g++ yang dikutip. Peringatan g++ saya cocokkan dengan g++ 13.3, dan perilaku Python dengan Python 3.12. Kekuatan utamanya: perbandingan C++/Python konsisten, jebakan klasik dibahas dengan contoh nyata (`int / int`, `%` negatif, `^` bukan pangkat, `!x == 5`, `n & 1 == 0`), dan soal sulit benar-benar melatih penelusuran. Tidak ada temuan kritis. Masalah terbesar:
- Ada beberapa klaim umum yang tidak berlaku di semua kasus. Contohnya "prioritas sama → kiri ke kanan" padahal `**` di Python dikerjakan dari kanan, dan "`n % 2` bernilai `1` berarti ganjil" yang salah untuk bilangan negatif di C++.
- Ada konsep yang dipakai di soal tetapi tidak diajarkan di badan materi: runtime error, flowchart perulangan, dan tabel penelusuran.
- Ada subtopik penting yang belum dibahas di seluruh seri: ketelitian bilangan pecahan dan perbandingan `==` pada `double`, serta pembagian dengan nol di Operator Aritmatika.

## Penilaian per halaman
| Halaman | Kebenaran | Keterbacaan | Kedalaman | Catatan singkat |
| --- | --- | --- | --- | --- |
| index | 5 | 4 | 3 | Tidak menyebut tombol Jalankan/Playground bawaan situs |
| bahasa-pemrograman | 5 | 5 | 4 | Akurat (bytecode, contoh x86 konsisten); runtime error hanya muncul di soal |
| algoritma-dan-flowchart | 4 | 4 | 3 | Contoh "effective" keliru; flowchart perulangan dan trace table dipakai di soal, tidak diajarkan |
| input-dan-output | 5 | 4 | 4 | Model buffer bagus; soal 8 (`17-08-1945`) sangat baik |
| variabel-dan-tipe-data | 4 | 4 | 4 | Definisi inisialisasi bertentangan dengan komentar kode; peringatan `long long` hanya ada di soal |
| operator-aritmatika | 4 | 5 | 4 | Asosiativitas `**` dan `-2 ** 2` di Python; `n % 2 == 1` untuk negatif |
| operator-perbandingan-dan-logika | 5 | 4 | 4 | Belum ada truthiness, De Morgan di badan, dan perbandingan `double` |
| operator-bitwise | 5 | 4 | 5 | Sangat teliti (UB geser, sebelum/sesudah C++20, `-Wall`); belum ada `unsigned` dan hex |

## Temuan

### index
- **[ringan] [keterbacaan]** `index.mdx:55` — "Untuk menjalankan contoh kode, pilih salah satu:". Tabel di bawahnya hanya menyebut OnlineGDB/Programiz dan instalasi lokal. Padahal situs punya tombol **Jalankan** dan **Playground** sendiri (lihat glossary istilah proyek). Pemula akan mengira harus membuka situs lain. → Tambahkan baris pertama "Langsung di halaman ini: tombol Jalankan di blok kode, atau `/playground`", lalu jadikan OnlineGDB dan instalasi lokal sebagai alternatif.

### bahasa-pemrograman
- **[sedang] [keterbacaan]** `(pengenalan)/bahasa-pemrograman.mdx:166` — "**Syntax error** membuat program gagal dijalankan. **Logic error** membuat program berjalan tetapi hasilnya salah." Badan materi dan Rangkuman hanya mengenalkan dua jenis kesalahan. Jenis ketiga, **runtime error**, baru muncul di Pembahasan Soal 9 (`:462`). Soal 9 (`:447`) sendiri meminta pembaca menjelaskan kesalahan yang "bukan keduanya", padahal konsepnya belum diajarkan. → Tambahkan subbagian pendek "Runtime error" setelah logic error (contoh: pembagian dengan nol, `ZeroDivisionError`), lalu tambahkan poinnya di Rangkuman. Materi Debugging (`(debugging)/membaca-error-dan-debugging.mdx:308`) sudah memakai pembagian tiga jenis ini, jadi istilahnya akan konsisten.
- **[ringan] [keterbacaan]** `(pengenalan)/bahasa-pemrograman.mdx:165` — "Python dijalankan oleh **interpreter** baris demi baris." Rangkuman mengulang penyederhanaan yang sudah dikoreksi oleh Callout `:85-87` dan Soal 8. Pembaca yang hanya membaca Rangkuman akan mengira kesalahan sintaks di baris 10 baru ketahuan setelah baris 1–9 berjalan. → Tambahkan "(tata tulis seluruh file tetap diperiksa lebih dulu)".

### algoritma-dan-flowchart
- **[sedang] [kebenaran]** `(pengenalan)/algoritma-dan-flowchart.mdx:36` — "**Effective** … | "Tuliskan semua bilangan prima." Jumlahnya tak terhingga." Contoh ini melanggar ciri **finite** (tidak pernah berhenti), bukan **effective**. Menurut Knuth, effective berarti setiap langkah cukup dasar untuk benar-benar dikerjakan dalam waktu terbatas. Karena mirip contoh di baris Finite (`:32`), pembaca jadi tidak bisa membedakan dua ciri itu. Akibatnya bisa ragu saat mengerjakan Soal 1. → Ganti dengan langkah yang memang mustahil dikerjakan, misalnya "Bagi jumlah uang dengan 0" atau "Ukur suhu inti Matahari dengan termometer dapur" (contoh yang sudah dipakai di Soal 1 no. 4).
- **[sedang] [keterbacaan]** `(pengenalan)/algoritma-dan-flowchart.mdx:601` — "Dalam flowchart, langkah "kembali ke langkah 3" digambar sebagai panah yang naik kembali ke belah ketupat." Flowchart perulangan (node `loop` di `:608-615`) baru dikenalkan di Pembahasan soal sulit. Badan materi dan tabel padanan kode (`:122-128`) hanya membahas urutan dan percabangan. Padahal perulangan adalah salah satu dari tiga struktur dasar flowchart. → Tambahkan bagian "Contoh: perulangan" di badan, misalnya menampilkan 1 sampai n dengan panah balik. Cukup flowchart dan pseudocode, karena kodenya baru diajarkan di Perulangan.
- **[ringan] [kebenaran]** `(pengenalan)/algoritma-dan-flowchart.mdx:28` — "Menurut Donald E. Knuth, algoritma yang baik memiliki lima ciri". Kelima sifat Knuth adalah syarat agar sebuah prosedur bisa disebut algoritma, bukan ukuran algoritma yang "baik". Knuth juga tidak tercantum di frontmatter `sumber` (hanya `busbee`) maupun di `.ai/rules/sources.md`. → Ubah menjadi "lima sifat yang harus dimiliki sebuah algoritma", lalu tambahkan TAOCP Vol. 1 §1.1 ke `sumber` dan `sources.md`.
- **[ringan] [aturan]** `(pengenalan)/algoritma-dan-flowchart.mdx:91` — `<Callout type="warning" title="Kesalahan yang sering terjadi">`. Judulnya berupa kategori, bukan inti pesan (aturan stackalore-informasi langkah 2). → Ganti dengan judul seperti "Input dan output memakai jajar genjang".

### input-dan-output
- **[ringan] [kebenaran]** `(dasar)/input-dan-output.mdx:185-188` — `"""` "Teks beberapa baris seperti ini sering dipakai sebagai komentar panjang". Teks bertanda kutip tiga adalah **string**, bukan komentar. Python tetap mengevaluasinya, dan jika ditaruh di awal file (seperti di contoh ini) string itu menjadi docstring modul. Pernyataan "Komentar … **diabaikan**" (`:171`) jadi tidak berlaku untuknya. → Tambahkan satu kalimat: "Python tidak punya komentar beberapa baris. Yang resmi adalah `#` di setiap baris. Teks `"""…"""` sebenarnya string yang tidak dipakai."
- **[ringan] [kebenaran]** `(dasar)/input-dan-output.mdx:139` — "Aturannya sama di C++ dan Python." Escape sequence yang dikenal memang sama. Namun escape yang tidak dikenal (`\d`, `\=`) diperlakukan berbeda: g++ memberi peringatan dan membuang `\`, sedangkan Python mempertahankan `\` dan (sejak 3.12) memberi `SyntaxWarning`. Perbedaan ini baru disinggung di Pembahasan Soal 9 (`:831`). → Tambahkan klausa "untuk escape sequence di tabel ini" di `:139`. Sebutkan juga raw string `r"C:\data\new"` sebagai alternatif di Python.
- **[ringan] [keterbacaan]** `(dasar)/input-dan-output.mdx:308` — "`input().split()` memecah satu baris menjadi beberapa bagian di setiap spasi". `split()` tanpa argumen memecah di setiap **deretan whitespace** (spasi berlebih dan tab ikut dilewati), jadi perilakunya sejajar dengan `cin >>` di `:323` dalam satu baris. Sebaliknya, `split(" ")` menghasilkan potongan kosong. → Ubah menjadi "di setiap kelompok spasi/tab", lalu kaitkan dengan "spasi berlebih pun tidak masalah".
- **[ringan] [aturan]** `(dasar)/input-dan-output.mdx:471-482` — "## Kesalahan yang sering terjadi" disajikan sebagai tabel satu baris per kesalahan. Aturan materi.md butir 4 meminta `###` per kesalahan, berisi kode salah bertanda `// ✗`, akibatnya, dan perbaikannya. → Pecah 3–4 kesalahan terpenting (`cin >> a, b;`, `input()` tanpa `int()`, `"umur"` vs `umur`, arah panah) menjadi `###`. Sisanya boleh tetap berupa tabel.

### variabel-dan-tipe-data
- **[sedang] [kebenaran]** `(dasar)/variabel-dan-tipe-data.mdx:40` — "Pengisian nilai pertama kali disebut **inisialisasi**." Definisi ini bertentangan dengan kode tepat di bawahnya. `:44` `umur = 19; // penugasan` adalah pengisian pertama, tetapi disebut penugasan. Lalu `:46` menyebut "deklarasi sekaligus inisialisasi". Di C++, inisialisasi hanya terjadi di deklarasi, dan pengisian sesudahnya selalu penugasan. Pembedaan ini nanti penting untuk `const` (wajib diinisialisasi) dan reference. → Ubah menjadi "Memberi nilai **saat** deklarasi disebut **inisialisasi**. Mengisi nilai setelahnya dengan `=` disebut **penugasan**."
- **[sedang] [keterbacaan]** `(dasar)/variabel-dan-tipe-data.mdx:199` — "Jika angka bisa sangat besar, misalnya hasil perkalian dua angka jutaan, gunakan `long long`." Tanpa catatan tambahan, saran ini justru menuntun ke bug yang dibahas di Soal 8–9. `long long x = a * b;` dengan `a`, `b` bertipe `int` tetap meluap, karena perkaliannya dihitung sebagai `int`. Peringatan ini hanya muncul di Pembahasan soal (`:555`, `:573`). → Tambahkan satu kalimat dan satu baris contoh di badan: "Tipe variabel tujuan tidak menolong. Ubah salah satu operand: `static_cast<long long>(a) * b`."
- **[ringan] [kebenaran]** `(dasar)/variabel-dan-tipe-data.mdx:63` — "berisi **nilai sampah**, yaitu sisa data acak di memori." Membaca variabel yang belum diinisialisasi bukan sekadar menghasilkan angka acak. Itu _undefined behavior_ (compiler boleh mengoptimasi dengan cara tak terduga). → Tambahkan "membacanya adalah _undefined behavior_" dengan `<Term>` ke `pendalaman/undefined-behavior`.
- **[ringan] [aturan]** `(dasar)/variabel-dan-tipe-data.mdx:185` — "terjadi **overflow** dan hasilnya tidak bisa diandalkan." Glossary menetapkan padanan **meluap** (_overflow_), tetapi halaman ini hanya memakai istilah Inggrisnya. Istilah baru lain di halaman ini juga belum ada di glossary: _identifier_ (`:87`), _statically/dynamically typed_ (`:66`), _magic number_ (`:172`), _casting_ (`:201`). → Tulis "**meluap** (_overflow_)" saat pertama muncul, lalu tambahkan istilah lainnya ke glossary.

### operator-aritmatika
- **[sedang] [kebenaran]** `(dasar)/operator-aritmatika.mdx:199` — "Operator dengan prioritas **sama** dikerjakan dari **kiri ke kanan**." Kalimat ini diulang di Rangkuman `:259` ("dari kiri ke kanan"). Aturan ini tidak berlaku untuk `**`, padahal `**` ada di tabel yang sama. `2 ** 3 ** 2` bernilai `512` (dikerjakan dari kanan), bukan `64`. Tabel juga tidak memuat minus satu operand, sehingga `-2 ** 2` di Python bernilai `-4`. Keduanya sudah saya cek di Python 3.12. → Tambahkan pengecualian: "kecuali `**` di Python, yang dikerjakan dari kanan". Tambahkan juga satu contoh `-2 ** 2 = -4` (bandingkan dengan `(-2) ** 2 = 4`).
- **[sedang] [kebenaran]** `(dasar)/operator-aritmatika.mdx:116` — "Mengecek genap / ganjil | `n % 2` | `0` berarti genap, `1` berarti ganjil". Di C++, bilangan ganjil negatif menghasilkan `-1`. Jadi pola `n % 2 == 1` yang lahir dari tabel ini gagal untuk negatif. Ini bug klasik, dan halaman Bitwise (`:328`) sendiri memperingatkannya. → Ubah menjadi "`0` berarti genap, **bukan 0** berarti ganjil (di C++ bisa `-1`)". Sarankan juga `n % 2 != 0` untuk mengecek ganjil.
- **[ringan] [kebenaran]** `(dasar)/operator-aritmatika.mdx:240` — "# x++ tidak ada di Python (SyntaxError)". Kalimatnya benar, tetapi kebalikannya menjebak. `++x` **sah** di Python (dua kali plus satu operand), dan nilai `x` diam-diam tidak berubah. Sudah saya cek: `x = 5; print(++x)` mencetak `5`. Pembaca yang membawa kebiasaan C++ akan terkena bug ini tanpa pesan error. → Tambahkan satu baris: "`++x` tidak error, tetapi juga tidak menambah apa pun."

### operator-perbandingan-dan-logika
- **[ringan] [kebenaran]** `(dasar)/operator-perbandingan-dan-logika.mdx:503` — "`g++` sebenarnya memberi peringatan (_warning_) untuk baris yang salah tadi." Peringatan `-Wlogical-not-parentheses` hanya muncul jika kompilasi memakai `-Wall`. Tanpa opsi itu, g++ 13 diam saja (sudah saya cek). → Tambahkan "jika dikompilasi dengan `-Wall`", konsisten dengan Bitwise `:447`.
- **[ringan] [keterbacaan]** `(dasar)/operator-perbandingan-dan-logika.mdx:60` — `if (x = 5) {        // ✗ x DIISI 5 …`. Badan materi memakai `if` (juga di `:151`), padahal Percabangan baru diajarkan dua materi kemudian. Soal-soal di halaman ini justru sengaja menghindari `if`. → Contohkan jebakannya tanpa `if`, misalnya `bool cek = (x = 5);` seperti Soal 3, lalu sebut bahwa jebakan yang sama paling sering terjadi di `if`.
- **[ringan] [aturan]** `(dasar)/operator-perbandingan-dan-logika.mdx:141` — "`&&` dan `||` bersifat **malas** (_short-circuit_)." Glossary menetapkan **evaluasi malas** (_short-circuit_), lalu memakai istilah Indonesianya. Judul `:139` ("Evaluasi short-circuit"), Rangkuman `:231`, dan Bitwise `:469` masih memakai istilah Inggris. → Tebalkan "**evaluasi malas** (_short-circuit_)" saat pertama muncul, lalu pakai "evaluasi malas" di judul dan Rangkuman.

### operator-bitwise
Tidak ada temuan kebenaran. Semua nilai di tabel, soal, dan peringatan g++ (`-Wparentheses` untuk ketiga baris Soal 10, `-Wxor-used-as-pow` hanya untuk literal) cocok dengan hasil g++ 13.3 dan Python 3.12.

### Lintas halaman
- **[ringan] [aturan]** Bagian `## Kesalahan yang sering terjadi` (materi.md butir 4) tidak ada di `(pengenalan)/bahasa-pemrograman.mdx:161`, `(pengenalan)/algoritma-dan-flowchart.mdx:197`, `(dasar)/variabel-dan-tipe-data.mdx:255`, `(dasar)/operator-aritmatika.mdx:253`, dan `(dasar)/operator-perbandingan-dan-logika.mdx:224`. Di semua tempat itu, `## Rangkuman` langsung menyusul bagian konsep terakhir. Bitwise menggantinya dengan `## Urutan operasi dan jebakan` (`:404`). Bahan untuk bagian ini sudah ada, tetapi tersebar di Callout dan Pembahasan, misalnya: `rata = total / n` (aritmatika), `0 <= x <= 100` dan `=` vs `==` (perbandingan), `char c = "A"` dan overflow sebelum disimpan (variabel), input memakai persegi panjang (algoritma). → Kumpulkan 2–4 kesalahan per halaman ke bagian ini dalam format `###` + `// ✗` + akibat + perbaikan. Dengan begitu beberapa Callout warning/error bisa dihapus.

## Usulan pendalaman

### index
- **Peta "setelah seri ini kamu bisa…"**: tambahkan 4–5 poin konkret di bawah Callout vibe coding (misalnya "menelusuri isi variabel baris demi baris", "membaca pesan error compiler", "menebak kompleksitas perulangan"). Pembaca jadi tahu tolok ukur kemajuannya.

### bahasa-pemrograman
- **Runtime error sebagai jenis ketiga** (bagian baru setelah logic error): contoh pembagian dengan nol di C++ dan Python, ditambah tabel tiga kolom "kapan ketahuan / ada pesan? / contoh". Ini fondasi untuk materi Debugging dan menutup celah Soal 9.
- **Waktu kompilasi vs waktu berjalan** (_compile time_ vs _runtime_): satu paragraf plus diagram Pipeline yang menandai kesalahan mana muncul di tahap mana. Istilah ini akan sering dipakai lagi di Variabel (tipe statis) dan Debugging.
- **Kenapa C++ lebih cepat** (Callout info): interpreter menerjemahkan ulang setiap kali jalan, sedangkan compiler bisa mengoptimasi seluruh program. Cukup 2–3 kalimat agar klaim "umumnya lebih cepat" di tabel `:82` tidak dihafal tanpa alasan.

### algoritma-dan-flowchart
- **Tabel penelusuran (_trace table_) di badan materi**: teknik ini dipakai di Soal 4 dan Soal 8 dan menjadi tujuan utama seri ("menelusuri kode"), tetapi tidak pernah diajarkan secara eksplisit. Tambahkan bagian "Menelusuri algoritma" dengan contoh pseudocode luas atau tukar nilai, lengkap dengan tabel kolom per variabel.
- **Flowchart perulangan** (bagian baru setelah "Contoh: percabangan"): contoh "tampilkan 1 sampai n" dengan node `loop`, lalu tambahkan baris "Perulangan" di tabel padanan kode (C++ `while`, Python `while`) dengan catatan "dibahas di Perulangan".
- **Menguji algoritma dengan kasus tepi**: pelajaran dari Soal 8–10 (nilai 0, negatif, nilai sama) layak naik ke badan materi sebagai daftar periksa singkat: "coba nilai terkecil, nol, negatif, dan dua nilai yang sama". Ini keterampilan inti untuk memeriksa kode buatan AI.

### input-dan-output
- **Membandingkan cara membaca token di C++ dan Python**: tabel kecil yang membandingkan `cin >> a >> b`, `input().split()`, dan `int(input())` dua kali terhadap tiga format input (satu baris, dua baris, spasi berlebih). Ini merapikan informasi yang sekarang tersebar di `:293-330` dan di Callout.
- **Raw string Python** (Callout info di bagian escape sequence): `r"C:\data\new"`, dengan catatan bahwa C++ juga punya `R"(...)"`. Pembaca yang mengerjakan Soal 4 dan 9 akan menemui pola ini di kode nyata.
- **Pesan error saat input tidak cocok di Python** (`ValueError: not enough values to unpack`): tunjukkan pesannya saat pengguna menekan Enter di antara dua angka (Callout `:328-330`), supaya pembaca mengenali pesan itu saat bertemu.

### variabel-dan-tipe-data
- **Ketelitian bilangan pecahan** (bagian baru setelah "Menampilkan bilangan pecahan"): `0.1 + 0.2` di Python menampilkan `0.30000000000000004`, dan di C++ dengan `setprecision(17)` hasilnya serupa. Jelaskan bahwa `double` menyimpan pendekatan biner, lalu tautkan ke `pendalaman/bilangan-biner`. Tanpa bagian ini, Soal 5 Perbandingan (`ipk >= 3.25`) hanya kebetulan aman.
- **Model variabel Python** (Callout info di "Statically typed vs dynamically typed"): di Python, variabel adalah nama yang menunjuk objek, bukan kotak. Model ini nanti dipakai di `linked-list.mdx:142` dan `pendalaman/pointer.mdx:239`, tetapi tidak pernah diperkenalkan di awal, sehingga metafora "kotak" (`:27`) baru dikoreksi jauh kemudian.
- **`char` sebenarnya bilangan**: `'A'` disimpan sebagai 65, sehingga `char c = 'A' + 1;` menghasilkan `'B'`. Python memakai `ord`/`chr`. Cukup satu contoh kecil di catatan tipe `char`, karena materi String dan Hash Table kemudian memakai kode ASCII.
- **`auto`** (satu baris di bagian deklarasi): sebut bahwa C++ bisa menebak tipe dari nilai awal, tetapi tipenya tetap statis. Ini sering muncul di kode buatan AI.

### operator-aritmatika
- **Pembagian dengan nol** (bagian baru di "Pembagian bilangan bulat"): `int / 0` dan `% 0` di C++ adalah _undefined behavior_ (biasanya crash `SIGFPE`), `double / 0.0` menghasilkan `inf`, dan Python memunculkan `ZeroDivisionError` untuk keduanya. Materi Perbandingan (`:146-163`) sudah mengandalkan pengetahuan ini.
- **Overflow saat menghitung** (satu paragraf + tautan ke Variabel): `a * b` dengan dua `int` jutaan meluap walaupun hasilnya disimpan ke `long long`. Ini pasangan alami dari jebakan `int / int`.
- **Hubungan `/` dan `%`** (badan materi): sifat `n / k * k + n % k == n` (sekarang hanya di Soal 3) layak diangkat dan dipakai untuk menjelaskan kenapa tanda `%` mengikuti cara pembagiannya (`:104`). Dengan begitu tabel bilangan negatif bisa dipahami, bukan dihafal.
- **Rumus pembulatan ke atas `(n + k - 1) / k`** dan **pola `(x % m + m) % m`**: kedua pola ini muncul di Soal 7 dan 9 dan sangat sering dipakai. Tambahkan sebagai tabel "pola umum" di bagian Modulus.

### operator-perbandingan-dan-logika
- **Angka sebagai nilai kebenaran** (bagian baru sebelum "Jebakan `=`"): di C++, `0` adalah `false` dan selain `0` adalah `true`. Di Python, `0`, `""`, dan `None` dianggap salah. Sekarang hal ini hanya muncul sambil lalu di `:60` dan `:344`, padahal jebakan `if (x = 5)` dan bagian `&&` vs `&` di Bitwise (`:473`) bergantung padanya.
- **`and`/`or` di Python mengembalikan operand, bukan `bool`**: `0 or 5` bernilai `5`, dan `"" and x` bernilai `""`. Cukup satu Callout info. Pola `nama = masukan or "Anonim"` sering muncul di kode Python buatan AI.
- **Hukum De Morgan di badan materi**: sekarang hanya ada di Petunjuk Soal 8. Tambahkan bagian pendek dengan contoh "di luar rentang" (Soal 2) sebagai penerapannya, karena pola membalik kondisi akan terus dipakai di Percabangan dan Perulangan.
- **Membandingkan `double` dengan `==`**: tunjukkan `0.1 + 0.2 == 0.3` bernilai `false` di kedua bahasa, lalu solusinya `abs(a - b) < 1e-9`. Lihat juga usulan di Variabel.

### operator-bitwise
- **`unsigned` untuk operasi bit** (Callout info atau subbagian di "Geser"): `unsigned int` membuat `>>` selalu mengisi 0 dan `1u << 31` aman. Istilah **bilangan tak bertanda** sudah ada di glossary tetapi belum dipakai di sini.
- **Literal heksadesimal `0x`**: satu digit hex = 4 bit, sehingga mask seperti `0xFF00` jauh lebih mudah dibaca daripada `65280`. Contoh ini cocok untuk Soal 9 (warna RGB biasa ditulis `0xFFA500`).
- **Menghitung bit 1 (_popcount_)**: `bitset<32>(x).count()` atau `__builtin_popcount` di C++, `bin(x).count("1")` atau `x.bit_count()` di Python. Ini fitur bitwise yang paling sering dipakai di soal pemrograman.

## Subtopik yang belum ada
| Halaman | Subtopik | Prioritas (tinggi/sedang/rendah) | Alasan |
| --- | --- | --- | --- |
| variabel-dan-tipe-data | Ketelitian bilangan pecahan (`0.1 + 0.2`) | tinggi | Tidak dibahas di mana pun di seri C++ (sudah saya grep). Ini materi standar CS1 dan sumber bug di perbandingan dan perulangan |
| operator-perbandingan-dan-logika | Perbandingan `double` dengan toleransi | tinggi | Kelanjutan langsung dari subtopik di atas. Soal IPK dan nilai ujian berisiko |
| operator-aritmatika | Pembagian/modulus dengan nol | tinggi | Sudah dipakai di Perbandingan dan Bahasa Pemrograman, tetapi tidak pernah dijelaskan di tempatnya |
| algoritma-dan-flowchart | Flowchart perulangan | tinggi | Salah satu dari tiga struktur dasar, dan sudah dipakai di Soal 8 |
| algoritma-dan-flowchart | Tabel penelusuran (_trace table_) | tinggi | Keterampilan inti tujuan seri, tetapi hanya tersirat di soal |
| bahasa-pemrograman | Runtime error | sedang | Melengkapi taksonomi kesalahan sebelum Debugging |
| operator-perbandingan-dan-logika | Truthiness (angka sebagai `bool`) dan nilai kembalian `and`/`or` Python | sedang | Dasar untuk jebakan `if (x = 5)`, `&&` vs `&`, dan idiom Python |
| operator-perbandingan-dan-logika | Hukum De Morgan | sedang | Topik logika standar CS1, sekarang hanya ada di Petunjuk |
| variabel-dan-tipe-data | Model variabel Python (nama → objek) | sedang | Mencegah salah paham saat list/aliasing, dan sudah diandalkan materi lanjutan |
| variabel-dan-tipe-data | `char` sebagai kode ASCII | sedang | Dipakai di String, Map & Set, dan Hash Table |
| operator-bitwise | `unsigned` dan literal hex `0x` | sedang | Praktik standar untuk bit mask, dan istilahnya sudah ada di glossary |
| operator-aritmatika | Minus satu operand dan asosiativitas `**` | sedang | Menutup celah tabel prioritas (`-2 ** 2`, `2 ** 3 ** 2`) |
| input-dan-output | Raw string Python / `R"()"` C++ | rendah | Alternatif praktis untuk path Windows |
| variabel-dan-tipe-data | `auto` | rendah | Sering muncul di kode modern dan kode buatan AI |
| operator-bitwise | Popcount | rendah | Umum di soal pemrograman, tetapi tidak wajib di CS1 |
