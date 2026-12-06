# Review materi C++ baru (branch `perbaikan-review-cpp`)

Tanggal: 2026-12-06. Reviewer independen; tidak ada berkas materi yang diubah.

Path halaman relatif dari `content/docs/cpp/`. Berkas uji ada di `/tmp/claude-1000/s/636307196699/scratchpad/review-cpp2/` (g++ 13.3 `-std=c++20`, Python 3.12.3). `gdb` tidak terpasang, sehingga temuan tentang gdb diberi label dugaan. `npm run build` dan dev server tidak dijalankan.

## Ringkasan

Total ada **98 temuan**: 45 [kebenaran], 13 [urutan], 20 [keterbacaan], dan 20 [aturan].

**Struktur wajib lengkap di semua halaman yang direview.**
- Ketujuh materi utama punya `## Rangkuman`, `## Kesalahan yang sering terjadi`, dan `## Latihan` berisi 10 soal (3 mudah, 4 menengah, 3 sulit). Nomor `no` berurutan 1–10, dan setiap soal punya `<Pembahasan>`.
- Ke-17 halaman pendalaman dan pustaka punya `<BackToLesson>` di awal dan akhir, tanpa Latihan.
- Semua anchor tautan yang dicek valid.

**Urutan yang diminta khusus untuk dicek:**
- Tidak ada `class` C++, `public:`/`private:`, atau method sebelum `class-dan-objek`. `class` Python sebagai record sudah diperkenalkan sah di `struct.mdx`.
- Tidak ada `try`/`catch`/`except`/`throw`/`raise` di materi utama sebelum `exception`, termasuk modul `(debugging)`.
- `pengujian` tidak memakai berkas, modul, atau exception.
- Materi sesudah `class-dan-objek` (stack, queue, linked-list, hash-table) tidak pernah memakai class dengan `private`/method. Hal ini tidak salah, tetapi enkapsulasi yang baru diajarkan tidak dipakai lagi. Saran opsional: beri contoh `class Stack` di `stack.mdx`.
- Masalah urutan yang nyata justru ada di **tautan DeepDive ke pendalaman**. Contohnya `dijkstra` (dari heap), `mst` (dari graph), dan `p-dan-np` (dari rekursi). Ketiganya ditautkan dari halaman yang datang sebelum konsep yang mereka pakai.

**Temuan paling penting:**
1. `pendalaman/dijkstra.mdx:251`: program di halaman ini membaca jalan dua arah. Dengan contoh bobot negatif di halaman itu sendiri, program itu **tidak pernah berhenti**, karena terbentuk siklus negatif. Padahal teks menyebutnya "kebetulan bisa memperbaiki dirinya".
2. `pendalaman/bilangan-pecahan.mdx:83`: `0.3` tersimpan sedikit **lebih kecil**, bukan lebih besar.
3. `pustaka/sstream.mdx:279`: 85.25 **tersimpan tepat**. Ia menjadi 85.2 karena aturan seri dibulatkan ke angka genap.
4. `(membangun-program)/modul-dan-import.mdx:187`: `math.py` **tidak** menutupi `math`, karena `math` adalah modul built-in. Pesan error yang dikutip juga bukan yang biasa muncul.
5. `(membangun-program)/modul-dan-import.mdx:1010`: error `multiple definition` disebut berasal dari compiler, padahal berasal dari linker. Ini bertentangan dengan isi halaman itu sendiri.
6. `(membangun-program)/berkas-dan-csv.mdx`, Soal 10: versi C++ dan Python menghitung kolom secara berbeda untuk baris yang berakhir dengan koma.
7. `(fungsi)/fungsi.mdx:539` dan `(debugging)/membaca-error-dan-debugging.mdx:165`: "mengisi variabel global dari dalam fungsi menghasilkan `UnboundLocalError`" itu salah. `x = 5` saja tidak menghasilkan error.
8. `(membangun-program)/exception.mdx:140`: `"umur: " + 20` **tidak** ditolak compiler C++. Ekspresi itu lolos kompilasi sebagai aritmetika pointer (_undefined behavior_).
9. `(algoritma)/pemrograman-dinamis.mdx:182` dan `(algoritma)/algoritma-greedy.mdx:86` saling bertentangan. Yang pertama menyebut greedy pada pecahan rupiah "kebetulan" benar, yang kedua menyebut "bukan kebetulan".

## Temuan

### Materi utama baru

| halaman | baris | kategori | temuan | bukti | usulan perbaikan |
| --- | --- | --- | --- | --- | --- |
| (membangun-program)/exception.mdx | 140 | kebenaran | Tabel menyebut `"umur: " + 20` di C++ "ditolak compiler". Literal string + int justru lolos kompilasi sebagai aritmetika pointer (_undefined behavior_). Yang ditolak hanya `string` + `int`. | `cout << ("umur: " + 20);` lolos `g++ -std=c++20` tanpa error. `string s; s + 20;` gagal dengan `no match for 'operator+'` | Pakai contoh `string nama = "umur: "; nama + 20` (ditolak compiler), atau tulis "ditolak compiler jika memakai `string`; literal `"..." + 20` malah lolos dan berbahaya" |
| (membangun-program)/exception.mdx | 556 | kebenaran | "`e.what()` hanya menghasilkan `std::exception`" adalah perilaku libstdc++ (g++). Isi `what()` milik `std::exception` ditentukan implementasi; MSVC memberi teks lain. | g++: `catch (exception e)` mencetak `std::exception` | Tambah "(di g++)" |
| (membangun-program)/exception.mdx | 523 | kebenaran | Gaya `if (cin >> x)` disebut "periksa dulu, baru bertindak" (kebalikan EAFP). Padahal `cin >> x` **mencoba** membaca dulu, lalu hasilnya diperiksa. Perbedaannya dengan Python adalah cara melapor kegagalan (status vs exception), bukan urutan periksa–bertindak. | Kode baris 506: pembacaan dilakukan di dalam kondisi `if` | "Gaya C++ di atas tidak memakai exception: kegagalan dilaporkan lewat status `cin` yang diperiksa dengan `if`." Contoh "periksa dulu" yang sebenarnya: `isdigit` atau `valid()` di Soal 5 |
| (membangun-program)/exception.mdx | 1441 | kebenaran | Soal 8: pasangan C++/Python berbeda untuk angka sangat besar. C++ `stoi` melempar `out_of_range`, yang ditangkap `catch (const exception&)` lalu dilaporkan sebagai `nilai bukan angka`. Python `int()` berhasil, lalu melaporkan `nilai di luar 0-100`. | `Budi,99999999999` → C++ `nilai bukan angka`, Python `nilai di luar 0-100` | Tangkap `out_of_range` terpisah dan lempar `nilai di luar 0-100`, atau sebutkan batas panjang input |
| (membangun-program)/exception.mdx | 108, 858 | keterbacaan | Teks hanya menyebut `stoi` melempar `invalid_argument`. Komentar di Soal 4 ("`invalid_argument` atau `out_of_range`") lalu memakai `out_of_range` dari `stoi` tanpa penjelasan sebelumnya. | Baris 108 dan 858 | Tambah satu kalimat di 108: `stoi` juga melempar `out_of_range` jika angkanya terlalu besar untuk `int` |
| (membangun-program)/exception.mdx | 1553, 1579 | keterbacaan | Soal 9 menulis "panjangnya paling banyak 9 karakter", tetapi Pembahasan baru menjelaskan bahwa tanda minus tidak dihitung | Baris 1553 dan 1579 | Tulis di soal: "paling banyak 9 digit (tanda minus tidak dihitung)" |
| (struktur-data)/class-dan-objek.mdx | 1354, 1403–1406 | kebenaran | Soal 7 (Pecahan) tidak memberi batas input. Versi C++ memakai `int`, sehingga `b×d` meluap untuk input sah. Versi Python tetap benar, jadi kedua versi memberi hasil berbeda. | Input `1 50000 1 50000` → C++ `3125/-56092728`, Python `1/25000` | Beri batas `1 ≤ a, b, c, d ≤ 1000`, atau pakai `long long` |
| (struktur-data)/class-dan-objek.mdx | 230 | kebenaran | _Member initializer list_ disebut "artinya sama dengan mengisi anggota di dalam badan constructor". Ini tidak benar untuk anggota `const`/reference dan untuk constructor induk, yang wajib memakai initializer list. Halaman ini sendiri memakai `: Rekening(pemilik)` di baris 556 tanpa menghubungkannya. | `class A { const int x; public: A(int v){ x = v; } };` → `uninitialized const member` | "Untuk anggota biasa hasilnya sama…". Tambah satu kalimat bahwa `: Rekening(pemilik)` memakai bentuk yang sama dan wajib di sana |
| (struktur-data)/class-dan-objek.mdx | 1371 | urutan | Petunjuk merujuk algoritma Euclid "dari materi Perulangan", padahal Euclid hanya ada di Latihan Soal 9 Perulangan, bukan di isi materinya. Tautannya pun tanpa anchor. | `grep -n -i euclid (alur-program)/perulangan.mdx` → hanya baris 1057–1082 (di dalam `<Soal no={9}>`) | Jelaskan Euclid dalam satu kalimat, atau tautkan ke `perulangan#soal-9` |
| (struktur-data)/class-dan-objek.mdx | 514 vs 523–549 | keterbacaan | Teks menyebut Tabungan "bisa disetor dan ditarik", tetapi `Rekening` di contoh Pewarisan tidak punya `tarik` | Kode 523–549 hanya punya `setor`, `lihatSaldo`, dan `keterangan` | Tambah `tarik`, atau ubah kalimatnya |
| (struktur-data)/class-dan-objek.mdx | 1459, 1555–1561 | aturan | Soal 8 meminta method `nama()`, tetapi Pembahasan Python memakai atribut `self.nama` | Kutipan soal dan kode Python | Ubah bunyi soal, atau rujuk konvensi Python di Soal 6 |
| (struktur-data)/class-dan-objek.mdx | 350 | aturan | `_getter_` ditulis miring, padahal glossary memasukkannya ke Tetap Inggris yang ditulis biasa | glossary.md, bagian "Class dan membangun program" | Tulis getter tanpa miring |
| (struktur-data)/class-dan-objek.mdx | 87, 161, 354 | aturan | Paragraf lebih dari 4 kalimat | Hitungan kalimat | Pecah paragraf |
| (debugging)/pengujian.mdx | 21, 142–143, 253–255 | keterbacaan | `assert` diperkenalkan ulang seolah baru, padahal sudah diajarkan di membaca-error-dan-debugging:350. Callout "assert bisa dimatikan" juga muncul dua kali. | membaca-error-dan-debugging.mdx:350 dan :400 | Buka dengan rujukan ke materi sebelumnya, lalu ringkas Callout-nya |
| (debugging)/pengujian.mdx | 257–378 | urutan | Bagian "Membandingkan dengan versi brute force" mengulang teknik stress test, termasuk input acak, tanpa menautkan pendalaman `stress-test`, `pustaka/random`, `debugger`, atau `membaca-diff` | `grep -i "stress\|debugger\|diff"` → 0 hasil | Sebut nama teknik "stress test" dan tambah `<DeepDive href="/docs/cpp/pendalaman/stress-test">` |
| (debugging)/pengujian.mdx | 142, 261, 513, 864, 957, 1338, 1425 | aturan | Paragraf lebih dari 4 kalimat (5–6 kalimat) | Hitungan kalimat | Pecah paragraf |
| (membangun-program)/berkas-dan-csv.mdx | 1348, 1408 | kebenaran | Soal 10: C++ `while (getline(ss, isi, ','))` membuang kolom kosong terakhir, sedangkan `csv.reader` mempertahankannya. Akibatnya `2303,Citra,80,` dianggap bersih di C++ (3 kolom) tetapi rusak di Python (4 kolom). Baris 390 halaman ini sendiri sudah memperingatkan jebakan ini. | C++ → 3 kolom; `csv.reader(["2303,Citra,80,"])` → 4 kolom | Pakai pemecah seperti `pecahCsv` di Soal 9, atau nyatakan bahwa baris tidak pernah berakhir dengan koma |
| (membangun-program)/berkas-dan-csv.mdx | 1369 (juga 412, 1131) | kebenaran | C++ membaca baris CSV dengan `cin >> baris`, yang berhenti di spasi. Python memakai `input()`, yang membaca satu baris utuh. Nama seperti `Siti Aminah` membuat kedua versi berbeda, dan hanya Soal 10 yang tidak menyatakan bahwa nama terdiri dari satu kata. | Perilaku `>>` | Pakai `getline` seperti di Soal 2, 4, 5, dan 6 |
| (membangun-program)/berkas-dan-csv.mdx | 388–390 | kebenaran | "`getline` untuk kolom yang tidak ada menghasilkan string kosong" hanya benar untuk kolom kosong setelah koma terakhir. Jika kolomnya tidak ada sama sekali, `getline` gagal dan variabel tetap berisi nilai lamanya. | `stringstream("Eka,90")` dengan variabel berisi `"lama"` → `[Eka][90][lama][lama]` | Bedakan kedua kasus, dan sarankan deklarasi variabel di dalam loop atau memeriksa hasil `getline` |
| (membangun-program)/berkas-dan-csv.mdx | 241, 380 | kebenaran | CSV dari Excel/Windows berakhir dengan `\r\n`. Di Linux/macOS, `getline` menyimpan `\r`, sehingga pemeriksaan `uas == ""` gagal tanpa tanda. Halaman tidak memperingatkannya. | `crlf.csv` berisi `Dodi,\r\n` → `uas` berisi `"\r"` (size 1) | Callout: buang `\r` di akhir baris. Opsional: BOM, dengan `encoding="utf-8-sig"` |
| (membangun-program)/berkas-dan-csv.mdx | 1322 | kebenaran | Batas 3 digit untuk `nilai` tidak ada di aturan soal (baris 1292). Akibatnya `0100` ditolak. | `len("0100") > 3` | Tulis batas itu di soal |
| (membangun-program)/berkas-dan-csv.mdx | 759 | keterbacaan | Soal 4 bertentangan dengan dirinya sendiri: "`n` baris CSV dengan baris pertama header" lalu "`n` baris data setelah header" | Teks 759 dan contoh di 761–767 | "Baca `n`, lalu satu baris header dan `n` baris data" |
| (membangun-program)/berkas-dan-csv.mdx | 512 | keterbacaan | Paragraf 5 kalimat | Hitungan kalimat | Pecah paragraf |
| (membangun-program)/modul-dan-import.mdx | 187–188 | kebenaran | "`math.py` … `import` akan mengimpor berkasmu sendiri" salah untuk `math`, karena `math` adalah modul built-in. Pesan "partially initialized" juga hanya muncul jika `csv.py` sendiri mengimpor `csv`. | `math.py` berisi `sqrt` palsu, lalu `import math; math.sqrt(4)` → `2.0`. `main.py` + `csv.py` → `module 'csv' has no attribute 'reader'` | Ganti `math.py` dengan `random.py` atau `statistics.py`, dan tampilkan pesan yang umum muncul |
| (membangun-program)/modul-dan-import.mdx | 1010 | kebenaran | Soal 9 menyebut "Compiler menolaknya dengan error `multiple definition`". Error itu berasal dari linker, dan halaman ini sendiri mengajarkan perbedaannya di baris 404 dan 1060. | `/usr/bin/ld: … multiple definition of 'kuadrat(int)'` | "Linker (`ld`) menolaknya…" |
| (membangun-program)/modul-dan-import.mdx | 358 | kebenaran | Tanda kutip disebut berarti "cari di folder proyek dulu". GCC sebenarnya mencari di folder **berkas yang meng-include**. | `g++ src/main.cpp nilai.cpp` dengan `nilai.h` di root → `fatal error: nilai.h: No such file or directory` | "cari dulu di folder tempat berkas yang meng-include berada" |
| (membangun-program)/modul-dan-import.mdx | 522 | kebenaran | "`#include <cmath>` tanpa `using namespace std;` harus ditulis `std::sqrt`". Di g++, `sqrt(16)` tetap lolos karena `<cmath>` juga mengisi namespace global. | Program tanpa `using` yang memanggil `sqrt(16)` → `4.000000` | Ganti contoh dengan `cout` tanpa `std::`, atau tambahkan "secara resmi…" |
| (membangun-program)/modul-dan-import.mdx | 149–152 vs 316–322 | kebenaran | Python `rata_rata` melempar `ValueError` untuk data kosong, sedangkan C++ `rataRata` mengembalikan NaN. Tabel di baris 373 menyajikan keduanya sebagai modul yang sama. | `rataRata({})` → `-nan` | Samakan perilaku kedua versi |
| (membangun-program)/modul-dan-import.mdx | 1147 | kebenaran | "fungsi … selalu dipanggil lewat modulnya" salah, karena halaman ini sendiri mengajarkan `from uang import format_rupiah` di baris 42. | Baris 42 dan 1201 | Jelaskan bahwa modul hanya dimuat sekali dan definisinya ada di satu tempat |
| (membangun-program)/modul-dan-import.mdx | 298, 416–422, 1173, 1213 | keterbacaan | Halaman menyebut definisi fungsi di header menyebabkan `multiple definition`, tetapi Soal 10 menaruh definisi class (dengan method di badan class) di header tanpa penjelasan. `inline` juga tidak disebut. | Header berisi class yang di-include dua `.cpp` → link berhasil | Tambah 1–2 kalimat tentang class di header dan `inline` |
| (membangun-program)/modul-dan-import.mdx | 359, 431 | keterbacaan | `#pragma once` disajikan sebagai satu-satunya cara. Ia bukan bagian standar, dan include guard `#ifndef` tidak disebut. | cppreference "Source file inclusion" | Tambah satu kalimat tentang include guard |
| (membangun-program)/modul-dan-import.mdx | 167–185 | keterbacaan | Folder `__pycache__` yang muncul setelah `import` tidak dijelaskan | `ls` setelah menjalankan program | Satu kalimat penjelasan |
| (membangun-program)/modul-dan-import.mdx | 265–269 | keterbacaan (dugaan) | Di PowerShell, `.venv\Scripts\activate` sering ditolak oleh execution policy | Dokumentasi venv (tidak diuji di Windows) | Peringatan singkat beserta alternatifnya |
| (membangun-program)/modul-dan-import.mdx | 30, 32, 1060 | keterbacaan | Paragraf 5 kalimat, dan 1060 sangat padat (ODR, ABI tag) | Hitungan kalimat | Pecah paragraf |
| (membangun-program)/modul-dan-import.mdx | 298 | aturan | "**Berkas header**" ditulis tanpa (_header file_) | glossary.md | Tambahkan istilah Inggrisnya |
| (algoritma)/pemrograman-dinamis.mdx | 182 (+ algoritma-greedy.mdx:86) | kebenaran | DP menulis greedy rupiah "kebetulan selalu benar", sedangkan Greedy menulis "Ini bukan kebetulan" | Kutipan kedua baris | Hapus "kebetulan" di DP, lalu rujuk ke materi Greedy |
| (algoritma)/pemrograman-dinamis.mdx | 223 | kebenaran | Alasan memakai `<` disebut "hasilnya selalu sama setiap kali dijalankan". Versi `<=` juga deterministik; bedanya hanya pemenang saat seri. | Kedua versi sama-sama tanpa unsur acak | "Dengan `<`, koin yang dicoba pertama yang dicatat saat seri" |
| (algoritma)/pemrograman-dinamis.mdx | 552 | kebenaran | "(10, lalu 3 atau 1)": hari bernilai 1 bersebelahan dengan hari bernilai 10, jadi tidak bisa diambil | `a = 3 2 7 10 1`; setelah indeks 3 dipilih, indeks 4 terlarang | "(10, lalu 3)" |
| (algoritma)/pemrograman-dinamis.mdx | 315–321 | keterbacaan | Syarat _optimal substructure_ tidak pernah disebut, padahal transisi di baris 103 bergantung padanya | Teks baris 103 dan tabel 315–319 | Tambahkan satu kalimat |
| (algoritma)/pemrograman-dinamis.mdx | 529, 595, 657, 809, 954 | aturan | Soal 4, 5, 6, 8, dan 10 tidak menyebut format input | materi.md, bagian Latihan | Tambahkan format input |
| (algoritma)/algoritma-greedy.mdx | 320 | kebenaran | Waktu DP ditulis "sering O(n × ukuran tabel)". Seharusnya banyak sel × kerja per sel, misalnya O(k × target). | DP:179 dan 382 | Perbaiki rumusnya |
| (algoritma)/algoritma-greedy.mdx | 445, 509, 571, 639, 705, 974 | aturan | Soal 3–7 dan 10 tidak menyebut format input. Di Soal 7, "3 4" ambigu (mana durasi dan mana tenggat). | materi.md | Tambahkan format input |

### Pendalaman baru

| halaman | baris | kategori | temuan | bukti | usulan perbaikan | status |
| --- | --- | --- | --- | --- | --- | --- |
| pendalaman/dijkstra.mdx | 251 | kebenaran | Versi entri usang disebut "kebetulan bisa memperbaiki dirinya pada contoh kecil ini". Kenyataannya, tanpa siklus negatif versi ini selalu benar (hanya bisa lambat). Program halaman ini membaca jalan **dua arah** (baris 113–114, 172–173), sehingga contoh `3–2` berbobot −4 membentuk siklus negatif dan programnya **tidak pernah berhenti**. | Simulasi: versi berarah → `[0,1,5]` benar; versi tak berarah → tidak berhenti (lebih dari 10.000 pop) | "Tanpa siklus negatif, versi entri usang tetap benar tetapi bisa memproses simpul berkali-kali. Dengan siklus negatif, termasuk satu jalan dua arah berbobot negatif, program tidak pernah berhenti." | ✅ c27daf7 |
| pendalaman/dijkstra.mdx | 16–18 (+ heap-dan-priority-queue.mdx:771) | urutan | Ditautkan lewat DeepDive dari Heap, yang datang sebelum Graph/DFS/BFS. Isinya memakai adjacency list berbobot, `induk` dari BFS, dan "Di materi BFS…". | `heap-dan-priority-queue.mdx:771 <DeepDive href="/docs/cpp/pendalaman/dijkstra"` | Pindahkan DeepDive ke BFS saja, atau tulis prasyaratnya di awal halaman | ✅ c27daf7 (catatan prasyarat; DeepDive dibiarkan) |
| pendalaman/dijkstra.mdx | 59 | keterbacaan | Bukti "perkiraan terkecil pasti benar" dipadatkan dalam satu kalimat abstrak | Kutipan | Pecah dan beri contoh graph desa | ✅ c27daf7 |
| pendalaman/mst.mdx | 41 vs 119–125 | kebenaran | Teks menulis "Berhenti setelah n − 1 sisi", tetapi kode tetap memeriksa semua sisi | Loop tanpa `break` | Tambah `if (dipilih == n - 1) break;`, atau ubah teksnya | ✅ b03f9bc |
| pendalaman/mst.mdx | 59 | kebenaran | Sketsa _cut property_ tidak lengkap: tidak disebut bahwa jaringan pembanding sudah memuat sisi terpilih, dan tidak jelas sisi mana yang ditukar | Kutipan | Lengkapi argumen pertukarannya | ✅ b03f9bc |
| pendalaman/mst.mdx | 13, 43, 202 (+ graph.mdx:439) | urutan | Ditautkan dari Graph (sebelum DFS/BFS). Halaman ini merujuk union-find (dibuka "Di materi DFS…") dan Prim "mirip Dijkstra" (setelah BFS). | `graph.mdx:439`, `union-find.mdx:13` | Pindahkan DeepDive ke DFS/BFS, atau jelaskan di tempat | ✅ b03f9bc (catatan prasyarat; DeepDive dibiarkan) |
| pendalaman/p-dan-np.mdx | 13–15, 138, 167, 171 (+ rekursi.mdx:729) | urutan | Ditautkan dari Rekursi (materi pertama modul Algoritma). Isinya memakai sorting, pencarian biner, DP ("Mungkin kamu ingat…"), greedy, graph, BFS, Dijkstra, dan bipartit. `<BackToLesson>` mengarah ke `kompleksitas-waktu`. | `rekursi.mdx:729` | Pindahkan DeepDive ke akhir Greedy/BFS, atau beri catatan prasyarat | ✅ 6d5d151 (catatan prasyarat; DeepDive dibiarkan) |
| pendalaman/p-dan-np.mdx | 138 | kebenaran | P didefinisikan sebagai masalah keputusan, tetapi "mengurutkan" dan "jalur terpendek" disebut sebagai anggotanya | Kutipan | Pakai versi ya/tidak-nya | ✅ 6d5d151 |
| pendalaman/p-dan-np.mdx | 171, 177–181 | kebenaran | Ransel versi memaksimalkan nilai adalah NP-hard, bukan NP-complete. Istilah NP-hard tidak dikenalkan. | Definisi di 134–155 | Tambah satu kalimat tentang NP-hard | ✅ 6d5d151 |
| pendalaman/p-dan-np.mdx | 167 | keterbacaan | Tautan "bipartit" ke `/docs/cpp/bfs` tanpa anchor; bipartit hanya ada di Pembahasan soal BFS | `bfs.mdx:1814` | Jelaskan di tempat | ✅ 6d5d151 |
| pendalaman/p-dan-np.mdx | 19 | aturan | Ejaan "voucher" vs "voucer" (pemrograman-dinamis:733) | grep | Seragamkan | ✅ 6d5d151 (diseragamkan ke "voucer") |
| pendalaman/union-find.mdx | – | – | Klaim kompleksitas sudah benar: "praktis konstan" hanya jika kedua perbaikan dipakai bersama | – | – | – (bukan temuan) |
| pendalaman/lambda-dan-pembanding.mdx | 257–261, 269 | urutan | `all(... for ...)` dan `next(...)` (_generator expression_, `StopIteration`) belum pernah diajarkan | `grep -ln comprehension` → hanya matriks dan graph | Jelaskan 1–2 kalimat, atau pakai loop biasa | ✅ 9f7cb7e (generator expression dijelaskan; `next` diganti loop) |
| pendalaman/lambda-dan-pembanding.mdx | 409 | kebenaran | "Tidak ada fungsi kunci sederhana" terlalu mutlak: `key=lambda s: s*k, reverse=True` memberi hasil yang sama | 2.000 kasus acak cocok | "…tidak langsung terlihat…" | ✅ 9f7cb7e |
| pendalaman/bilangan-pecahan.mdx | 83 | kebenaran | "Hal yang sama terjadi pada `0.2` dan `0.3`" berarti keduanya lebih besar. Padahal `0.3` tersimpan sedikit **lebih kecil**, dan justru karena itu `0.1+0.2 != 0.3`. | `setprecision(21)`: `0.3` → `0.299999999999999988898` | "`0.2` juga sedikit lebih besar, sedangkan `0.3` sedikit lebih kecil…" | ✅ c5ceddf |
| pendalaman/bilangan-pecahan.mdx | 21 | urutan | Catatan prasyarat hanya menyebut `if` dan ternary, padahal halaman memakai `for` (226–254). Halaman ini ditautkan dari variabel-dan-tipe-data. | Baris 226 dan 240 | Tambahkan Perulangan ke daftar prasyarat | ✅ c5ceddf |
| pendalaman/bilangan-pecahan.mdx | 51 | aturan | `_bug_` ditulis miring (glossary: Tetap Inggris, ditulis biasa) | glossary.md | Tulis bug tanpa miring | ✅ c5ceddf |
| pendalaman/stress-test.mdx | 146 | kebenaran | "Bug muncul **setiap kali** nilai terbesar kedua datang setelah nilai terbesar" terlalu luas | `[2,1,3,2]` → benar; `[1,3,2]` → salah | "…**hanya** muncul setelah…" | ✅ 74ba583 |
| pendalaman/stress-test.mdx | 188 | kebenaran | "Dengan benih yang sama, urutannya selalu sama" hanya berlaku di pustaka standar yang sama. Algoritma `uniform_int_distribution` tidak ditetapkan standar. | cppreference `<random>` (tidak diuji lintas compiler) | Tambah "di compiler yang sama" | ✅ 74ba583 |
| pendalaman/stress-test.mdx | 196 | kebenaran | Prosedur mengecilkan input dengan membuang separuh bisa macet jika kegagalan butuh satu elemen di tiap separuh | Analisis algoritma | Tambahkan langkah: buang potongan yang lebih kecil | ✅ 74ba583 |
| pendalaman/stress-test.mdx | 42 | keterbacaan | "urutkan lalu ambil elemen kedua" disebut brute force | Kutipan | "cara paling lugas" | ✅ 74ba583 |
| pendalaman/stress-test.mdx | 176, 184, 188, 202 | aturan | "benih" dipakai, padahal glossary menetapkan seed. `mt19937` dipakai tanpa tautan ke `pustaka/random`. | glossary.md | Ganti dengan seed, dan tambah tautan | ✅ 74ba583 |
| pendalaman/stress-test.mdx | 38, 196 | aturan | Paragraf 7 dan 6 kalimat | Hitungan kalimat | Pecah paragraf | ✅ 74ba583 |
| pendalaman/membaca-diff.mdx | 64, 78 | kebenaran | `git diff` disebut menampilkan "perubahan yang belum disimpan ke riwayat". Sebenarnya hanya perubahan yang belum di-`git add`. | Repo uji: setelah `git add`, `git diff` kosong dan `--staged` berisi perubahan | "perubahan yang belum ditandai `git add`" | ✅ 962235d |
| pendalaman/membaca-diff.mdx | 65 | keterbacaan | `git add` dan commit dipakai tanpa penjelasan | Kutipan | Satu kalimat penjelasan | ✅ 962235d |
| pendalaman/debugger.mdx | 96 | kebenaran (dugaan) | gdb dengan bahasa C++ mencetak `true` untuk `print i < n`, bukan `1` | gdb tidak terpasang; belum diverifikasi | Tulis `$1 = true` | ✅ 08b3007 (gdb tidak terpasang; di bahasa C++ gdb memberi hasil perbandingan bertipe bool, jadi mencetak `true`) |
| pendalaman/debugger.mdx | 139 | aturan | Paragraf 5 kalimat | Hitungan kalimat | Pecah paragraf | ✅ 08b3007 |
| pendalaman/bst-sebagai-map.mdx | 202, 227 | kebenaran | "`map` memakai BST yang menyeimbangkan diri" ditulis sebagai fakta standar. Standar hanya menjamin O(log n). Ini juga tidak konsisten dengan binary-search-tree.mdx:716. | cppreference std::map: "usually implemented as Red–black trees" | "di pustaka standar yang umum…; standar hanya menjamin O(log n)" | ✅ 4854063 |
| pendalaman/trie-array-dan-pointer.mdx | 61, 239 | kebenaran | Penghematan memori `map` dilebih-lebihkan: setiap anak `map` juga butuh sekitar 40 B, sehingga node dengan 1 anak hampir sama besar dengan array 26 | g++ 13: node map 56 B + 40 B per anak vs 108 B | Koreksi tabelnya; alasan utama memakai `map` adalah karakter bebas | ✅ 829c528 |
| pendalaman/infix-ke-postfix.mdx | 118, 124, 132, 150 (+ pohon-ekspresi.mdx:69, 179) | urutan | `string(1, c)` dan `stoll` belum diajarkan (string.mdx hanya mengajarkan `stoi`/`stod`) | grep | Beri komentar singkat, atau pakai `stoi` | ✅ c18c2ac |
| pendalaman/infix-ke-postfix.mdx | 42, 250, 265 | keterbacaan | Hanya membahas asosiatif kiri. Pembaca yang menambah `^` akan mendapat `2^3^2` = 64, bukan 512. | `2**3**2` = 512 | Callout: untuk operator asosiatif kanan, pakai `>` | ✅ c18c2ac |
| pendalaman/pohon-ekspresi.mdx | 44, 46, 48 | aturan | "notasi prefix" dipakai sebelum ditebalkan; "**notasi postfix**" tanpa istilah Inggris | glossary.md | Tebalkan dan beri istilah Inggris saat pertama muncul | ✅ c18c2ac |

### Pustaka baru

| halaman | baris | kategori | temuan | bukti | usulan perbaikan | status |
| --- | --- | --- | --- | --- | --- | --- |
| pustaka/sstream.mdx | 279 | kebenaran | "85.25 dibulatkan menjadi 85.2 karena tidak tersimpan tepat di `double`" salah. 85.25 = 85 + 1/4 tersimpan tepat; nilai yang tepat di tengah dibulatkan ke angka genap. Ini juga bertentangan dengan penjelasan 76.25 di modul-dan-import:596. | `Decimal(85.25)` → `85.25`; `f"{85.25:.1f}"` → `85.2` | Jelaskan pembulatan ke genap, atau ganti contoh dengan 2.675 | ✅ a569e28 |
| pustaka/sstream.mdx | 245 | urutan | "menghentikan program dengan exception `invalid_argument`": halaman ini dibuka dari string/getline, jauh sebelum materi Exception | Ditautkan dari `string.mdx`, `pustaka/getline.mdx` | "…berhenti dengan error `invalid_argument`", atau tautkan ke Exception | ✅ a569e28 |
| pustaka/iterator-auto-dan-pair.mdx | 50–57, 100, 136, 139, 194 | urutan | Dibuka dari DeepDive di struct.mdx:370 (sebelum map-dan-set, pengurutan, dan lambda), tetapi memakai `sort`, `map`, `rbegin`, dan lambda tanpa tautan. `<BackToLesson>` mengarah ke map-dan-set. | grep | Tambahkan tautan ke `pustaka/algorithm`, `map-dan-set`, dan `lambda-dan-pembanding` | ✅ f50cb37 (catatan prasyarat + tautan) |
| pustaka/iterator-auto-dan-pair.mdx | 129, 303 | kebenaran | "`auto` = tipe nilai yang diberikan" tidak menyebut bahwa `auto` membuang `&` dan `const` | `auto x = r;` (r `const string&`) → `string`; `auto e = v[0]; e = 5;` tidak mengubah `v` | Tambah satu kalimat tentang `auto&` / `const auto&` | ✅ f50cb37, 8c9c67d |
| pustaka/random.mdx | 99, 213 | kebenaran | "`random_device` memberi seed berbeda setiap kali" tidak dijamin standar. MinGW lama (Dev-C++/Code::Blocks) memberi nilai tetap. | cppreference `std::random_device`, bagian Notes | Callout beserta alternatif `chrono` | ✅ de2cee5 |
| pustaka/random.mdx | 28, 40, 74 | aturan | "**mesin**" dan "**distribusi**" ditulis tanpa (_engine_)/(_distribution_), dan tidak ada di glossary | glossary.md | Tambahkan istilah Inggris dan baris glossary | ✅ de2cee5 |

### Bagian baru di halaman lama (`git diff f8f3526`)

| halaman | baris | kategori | temuan | bukti | usulan perbaikan |
| --- | --- | --- | --- | --- | --- |
| (fungsi)/fungsi.mdx | 539 | kebenaran | Rangkuman: "mengisi variabel global dari dalam fungsi menghasilkan `UnboundLocalError`" salah. `skor = 5` diam-diam membuat variabel lokal; error hanya muncul jika variabel dibaca sebelum diisi (`skor += 1`). | Fungsi berisi `skor = 5` → tidak ada error, global tetap 0. `skor += 1` → `UnboundLocalError` | "…mengubah variabel global (mis. `skor += 10`)…" |
| (debugging)/membaca-error-dan-debugging.mdx | 165 | kebenaran | Penyebab `UnboundLocalError` di tabel disederhanakan dengan cara yang sama | Sama | "Mengubah variabel global, mis. `skor += 1`" |
| (struktur-data)/stack.mdx | 291, 296 | kebenaran | `std::stack` diberi "O(1) rata-rata" dengan alasan `push_back` memindahkan isi. Bawaannya `deque`, yang tidak memindahkan elemen. | cppreference `deque::push_back`: Constant | Kolom `std::stack`: "O(1)" |
| (struktur-data)/matriks.mdx | 716 | kebenaran | "Jika lupa melewati sel sendiri, setiap bom ikut menghitung dirinya" tidak berlaku di program ini, karena sel bom sudah di-`continue` | Output sama dengan dan tanpa pengecekan sel sendiri | Sebutkan bahwa di program ini tidak berpengaruh |
| (algoritma)/rekursi.mdx | 727 | kebenaran | Mencoba semua kemungkinan disebut "cara terbaik yang diketahui". Untuk subset sum ada meet-in-the-middle O(2^{n/2}) dan DP pseudo-polinomial. | Horowitz–Sahni 1974 | "belum diketahui cara waktu polinomial" |
| (tree-dan-graph)/heap-dan-priority-queue.mdx | 769 | kebenaran | "O(log n) per operasi" dengan entri usang hanya berlaku rata-rata, dan n termasuk entri usang | Loop `while` pop berulang | "rata-rata O(log n)…" |
| (tree-dan-graph)/bfs.mdx | 608 | kebenaran | Bug `i < q.size()` juga memotong lapis, karena `size` berkurang setiap pop | Simulasi → `[1,2,4] [3,5] [7,6] [8]` | Perbaiki penjelasannya |
| (alur-program)/perulangan-bersarang.mdx | 222 | urutan | `ketemu` disebut sebelum diperkenalkan di baris 300 | grep | Pindahkan kalimatnya |
| (dasar)/variabel-dan-tipe-data.mdx | 288 | urutan | `fabs(a - b) < 1e-9` dan `==` dipakai sebelum operator-aritmatika dan operator-perbandingan | Urutan meta | Rujuk ke depan tanpa kode |
| (struktur-data)/map-dan-set.mdx | 491 | urutan | "sama dengan yang dipakai di Algoritma Pencarian", padahal halaman itu datang sesudahnya | Urutan meta | "…akan dipakai lagi di…" |
| (tree-dan-graph)/tree.mdx | 655, 659 | keterbacaan | "Folder di awal materi" (`Basis Data`) berbeda dengan input program (`Statistika`) | tree.mdx:35 | Samakan nama, atau sebut alasannya |
| (tree-dan-graph)/heap-dan-priority-queue.mdx | 1551 | keterbacaan | Setelah tabel disisipkan, "-nya" pada "Python menyediakannya" merujuk ke hal yang salah | Isi paragraf | "Cara membangun sekaligus ini tersedia…" |
| (alur-program)/perulangan.mdx | 223 | keterbacaan | Jejak melompat dari 4 ke 7; langkah `i` = 6 hilang | Kode `i += 2`, `i++` | Tulis langkahnya lengkap |
| (tree-dan-graph)/dfs.mdx | 779–900 vs 1975 | aturan | Bagian baru tentang deteksi siklus sudah menyelesaikan Soal 9 secara utuh dengan contoh yang hampir sama | Input Soal 9 vs teks 781–795 | Ganti Soal 9 (mis. cetak simpul siklus, atau pakai algoritma Kahn) |
| (alur-program)/percabangan.mdx | 54, 70–72 | aturan | Tab Python berisi contoh `if not nama:` yang tidak punya padanan C++ | Blok C++ | Samakan isi kedua tab, atau pisahkan contohnya |
| (tree-dan-graph)/binary-search-tree.mdx | 373, 390 | aturan | C++ mengembalikan `-1` sedangkan Python `None` untuk "tidak ada" | Komentar di kedua blok | Samakan, atau jelaskan perbedaannya |
| (tree-dan-graph)/heap-dan-priority-queue.mdx | 685 | aturan | "**usang**" tanpa (_stale entry_) | glossary.md | "**entri usang** (_stale entry_)" |
| (fungsi)/fungsi.mdx | 436 | aturan | "**argumen bernama**" tanpa (_keyword argument_) | glossary.md | Tambahkan istilah Inggrisnya |
| (dasar)/operator-perbandingan-dan-logika.mdx | 165 | aturan | "nilai kebenaran" tidak ditebalkan saat pertama muncul | glossary.md | "**nilai kebenaran** (_truthiness_)" |

## Jumlah temuan per kategori

| Kategori | Materi utama baru | Pendalaman baru | Pustaka baru | Halaman lama | Total |
| --- | --- | --- | --- | --- | --- |
| kebenaran | 21 | 14 | 3 | 7 | **45** |
| urutan | 2 | 6 | 2 | 3 | **13** |
| keterbacaan | 12 | 5 | 0 | 3 | **20** |
| aturan | 7 | 6 | 1 | 6 | **20** |
| **Total** | 42 | 31 | 6 | 19 | **98** |

Catatan: jumlah dihitung per baris tabel temuan. Label "(dugaan)" ikut dihitung di kategorinya. Baris union-find berisi konfirmasi, bukan temuan, sehingga tidak dihitung.
