# Review seri Natural Language Processing

Cakupan: 18 materi dan `index.mdx` di `content/docs/nlp/`, branch `perbaikan-review-cpp`, sesuai urutan `meta.json`. Aturan acuan: `.ai/rules/materi.md`, `.ai/rules/glossary.md` (bagian NLP), `.ai/rules/sumber.md`, dan skill `stackalore-source-code` bagian "Contoh Python saja". Skrip verifikasi ada di `/tmp/claude-1000/s/636307196699/scratchpad/review-nlp/` (subfolder A–F dan `main`). Versi yang dipakai: python3 3.12, scikit-learn 1.4.1.post1, NumPy 1.26.4.

## Ringkasan

Struktur seri sudah rapi:
- Semua 18 materi punya Rangkuman dan Latihan dengan 10 soal (3/4/3), dan setiap soal punya Pembahasan.
- Semua `ref` ada di `references.ts` dan `sources.md`, dan nomor bab SLP3 cocok dengan daftar isi edisi Agustus 2026.
- Semua tautan internal valid.

Rumus inti di seri ini cocok dengan kodenya: TF-IDF buku teks dan sklearn, Laplace dengan V yang memuat `</s>`, perplexity dengan N yang menghitung `</s>`, PMI log2, gradien regresi logistik, Viterbi, dan attention /√d.

Masalah kebenaran terberat ada di empat tempat. Di keempatnya, teks menarik kesimpulan yang dibantah contoh di halaman itu sendiri:
- perplexity 1,111 untuk kosakata kecil (smoothing);
- analisis error dan penandaan negasi yang dirancang dan dilaporkan di data UJI yang sama (evaluasi);
- klaim BPE "tidak ada lagi kata yang tidak dikenal", padahal `kopi` dipecah menjadi huruf yang tidak ada di kosakata (menuju-transformer);
- contoh attention dua arah yang bertentangan dengan aturan "hanya token sebelumnya" (menuju-transformer).

Sebagai satu kesatuan, seri ini sudah konsisten dalam data contoh (ulasan toko daring, korpus kopi/teh, kata `bisa`), notasi P(w | v), dan cara menjelaskan data latih/uji. Kelemahannya ada di sambungan antarhalaman:
- NumPy dipakai sejak Bag of Words tanpa pengantar, padahal prasyarat di `index.mdx` hanya seri C++.
- Sigmoid, softmax, underflow, dan log diajarkan ulang di halaman yang ditulis agen lain, tanpa tautan ke halaman yang sudah mengajarkannya.
- Topic Modeling menganjurkan perplexity di data latih, padahal Smoothing dan Perplexity menyebutnya kesalahan.

Selain itu ada banyak pelanggaran kecil glossary: istilah Tetap Inggris ditulis miring, dan istilah kunci tidak ditebalkan saat pertama muncul.

Jumlah temuan: [kebenaran] 40 (4 di antaranya dugaan), [urutan] 17, [keterbacaan] 31, [aturan] 30.

## Temuan

Path halaman ditulis relatif terhadap `content/docs/nlp/`. "(utama)" menandai temuan yang paling perlu diperbaiki.

### [kebenaran]

| halaman | baris | kategori | temuan | bukti | usulan perbaikan |
| --- | --- | --- | --- | --- | --- |
| (model-bahasa)/smoothing-dan-perplexity.mdx | 458–475 | [kebenaran] | (utama) Perplexity 1,111 "tebak `<UNK>` terus" tidak bisa didapat dari contohnya. Hanya 3 dari 5 token yang `<UNK>`, jadi kalimat "hampir setiap token adalah `<UNK>`" salah. | Jika `<UNK>` = 0,9 dan sisanya berbagi 0,1: perplexity 4,152 (5 token) atau 5,774 (dengan `</s>`). Unigram terbaik yang mungkin pada token itu sendiri: 3,464. | Hitung perplexity kedua model pada token yang sama, atau pakai data uji yang memang hampir semuanya `<UNK>` (mis. 9 dari 10). |
| (klasifikasi-teks)/evaluasi-dan-sentimen.mdx | 171–249, 359–555 (terutama 549) | [kebenaran] | (utama) Ambang, analisis error, dan penandaan negasi dipilih atau dirancang dengan melihat kesalahan di `UJI`. Akurasi 91,7% dan "tiga dari empat kesalahan hilang" lalu dilaporkan di `UJI` yang sama. Ini bertentangan dengan baris 286 halaman ini dan Callout data validasi di smoothing-dan-perplexity.mdx:272–274. | String `UJI` identik di blok ambang, analisis error, dan negasi. Catatan "ambang dipilih dengan data validasi" baru muncul di Pembahasan soal 8 (baris 955). | Sebut data itu "data validasi" di bagian ambang, analisis error, dan negasi, lalu tambahkan Callout bahwa angka akhir dilaporkan sekali di data uji terpisah. |
| (topik-dan-lanjutan)/menuju-transformer.mdx | 142, 368 | [kebenaran] | (utama) "Tidak ada lagi kata yang tidak dikenal … paling buruk dari huruf tunggal" dibantah contohnya sendiri. `kopi` dipecah menjadi `o` dan `p`, padahal kedua huruf itu tidak ada di kosakata. | Alfabet KORPUS hanya a, d, i, j, k, l, m, n, u. | Tambahkan syarat: kosakata awal harus memuat semua karakter atau byte. Ini juga asal nama *byte*-pair. |
| (topik-dan-lanjutan)/menuju-transformer.mdx | 150, 193–214 vs 274 dan soal 9 | [kebenaran] | (utama) Pada contoh attention, `bisa` (token pertama) memperhatikan `ular` dan `berbahaya` yang datang sesudahnya. Baris 274 dan soal 9 lalu menyatakan setiap token hanya boleh memperhatikan token sebelumnya. Pada model penebak kata berikutnya, contoh pembeda makna itu tidak berlaku. | Output soal 9 baris pertama: `1.00 0.00 0.00`. | Bedakan attention dua arah (model seperti BERT) dari attention bertopeng, atau ubah contoh agar kata penentunya ada sebelum `bisa`. |
| (pelabelan-urutan)/pos-tagging-dan-ner.mdx | 280 | [kebenaran] | "Setelah `itu` … `bisa` hampir pasti kata benda" dibantah data latih halaman ini. | Baris 58: `ular/NOUN itu/DET bisa/AUX memanjat/VERB`. Satu-satunya `bisa/NOUN` ada di awal kalimat. | "Di awal kalimat sebelum kata benda seperti `ular`, `bisa` cenderung kata benda; sebelum kata kerja, ia kata bantu." |
| (pra-pemrosesan)/normalisasi-teks.mdx | 161 | [kebenaran] | "Tiga yang pertama benar", padahal kata ketiga `sampai` → `sampa` salah. Dua baris kemudian, teks sendiri memakai `sampai` sebagai contoh over-stemming. | Output baris 155. | "Dua yang pertama benar". |
| (pra-pemrosesan)/normalisasi-teks.mdx | 254, Pembahasan soal 5 (558) | [kebenaran] | Klaim "calon yang paling sedikit dipotong diperiksa lebih dulu" tidak sesuai kode. Calon tanpa awalan diperiksa sebelum calon yang hanya kehilangan akhiran. | Dengan KAMUS + {beri, ikan}: `berikan`, `memberikan`, dan `diberikan` semuanya → `ikan` (B/stem.py). | Rumuskan ulang urutannya sesuai kode dan sebut keterbatasan ini, atau ubah urutan pemeriksaan. |
| (pra-pemrosesan)/normalisasi-teks.mdx | 259 | [kebenaran] | Callout: hasil stemmer berkamus "selalu kata dasar yang ada di kamus". Jika gagal, kode mengembalikan kata asli (`pelajaran` → `pelajaran`). | Kode baris 228: `return kata`; contoh `pelajaran` di baris 256. | "Jika berhasil, hasilnya kata dasar di kamus." |
| (pra-pemrosesan)/normalisasi-teks.mdx | 554 | [kebenaran] | Tabel Pembahasan soal 5 menulis calon untuk `pembeli` sebagai `beli` dan `peli`. Kode menghasilkan `pbeli`. | `lepas_awalan("pembeli")` → `['beli', 'pbeli']`. | Ganti `peli` dengan `pbeli`. |
| (pra-pemrosesan)/normalisasi-teks.mdx | 689–698 (soal 8) | [kebenaran] | Tabel peluluhan me- tidak lengkap, dan kodenya menghasilkan bentuk tidak baku: f/v → `mem-` (memfitnah, memvonis), z → `men-`, dan kluster konsonan tidak luluh (memprotes, mentraktir). | `bentuk_me`: `mefitnah`, `mevonis`, `meziarahi`, `memrotes`, `menraktir` (main/me.py). | Tambahkan baris f/v dan z, atau tulis bahwa tabel ini disederhanakan dan tidak menangani kluster konsonan. |
| (pra-pemrosesan)/normalisasi-teks.mdx | 163 | [kebenaran] dugaan | `bagian` dijadikan contoh over-stemming. Di KBBI, `bagian` adalah turunan `bagi` + `-an`, jadi `bagi` hasil yang benar. | KBBI; tidak dicek daring. | Ganti dengan contoh yang jelas salah, mis. `pantai` → `panta`. |
| (representasi-teks)/tf-idf.mdx | 210 | [kebenaran] | "Hanya skalanya yang berbeda" menyesatkan. IDF sklearn bukan kelipatan IDF buku teks: selisih antarkata jauh lebih kecil, dan kata di semua dokumen mendapat 1, bukan 0. | Rasio sklearn/buku: semester 9,79; jadwal 5,02; beasiswa 3,18. beasiswa/semester: 4,8× (buku) vs 1,57× (sklearn). | "Urutannya sama, tetapi jaraknya jauh lebih rapat, dan kata yang ada di semua dokumen tetap berbobot 1." |
| (representasi-teks)/tf-idf.mdx | 220 | [kebenaran] | "Panjang setiap vektor menjadi tepat 1" tidak berlaku untuk dokumen tanpa kata yang dikenal; vektornya tetap nol. | `transform(["wisuda besok"]).sum()` = 0.0. | Tambahkan "kecuali vektor nol". |
| (representasi-teks)/tf-idf.mdx | 407 | [kebenaran] | "Hampir separuh ulasan" membahas pelayanan, padahal df = 25 dari 50, tepat separuh. | Tabel soal 3. | "Separuh". |
| (representasi-teks)/kemiripan-kosinus.mdx | 18 | [kebenaran] | Teks merujuk "soal terakhir materi TF-IDF" untuk pencarian dengan jumlah bobot. Itu soal 9; soal 10 adalah "Kata yang dibuang IDF". | tf-idf.mdx:633 (soal 9) vs :689 (soal 10). | "Soal 9 materi TF-IDF". |
| (representasi-teks)/kemiripan-kosinus.mdx | 132 | [kebenaran] | "Kata yang muncul di semua dokumen hampir tidak berpengaruh" terlalu kuat untuk `TfidfVectorizer` (IDF = 1 vs ±1,9), dan bertentangan dengan tf-idf.mdx:175 ("tetap punya bobot kecil (1), bukan 0"). | Dua dokumen yang hanya berbagi `kampus` (ada di semua dokumen) tetap punya kosinus 0,12. | "Bobotnya jauh lebih kecil", lalu sebut +1 dari scikit-learn. |
| (representasi-teks)/kemiripan-kosinus.mdx | 324–327 | [kebenaran] | Komentar menyebut 1,00 didapat dari "stemming dan kamus normalisasi". Padahal `dengan` juga dibuang sebagai stopword. | "kirim cepat" vs "kirim dengan cepat" tanpa stopword: 0,816. | Tambahkan "dan penghapusan stopword". |
| (model-bahasa)/model-bahasa-n-gram.mdx | 237 | [kebenaran] | "Setiap peluang bigram kurang dari 1" salah; peluang bigram bisa tepat 1. | Pembahasan soal 8 halaman ini (baris 818): P(mau ∣ dia) = 1 dan P(`</s>` ∣ mi) = 1. | "Peluang bigram paling besar 1, dan umumnya jauh lebih kecil." |
| (pelabelan-urutan)/hmm-dan-viterbi.mdx | 305 | [kebenaran] | "Peluang selalu lebih kecil dari 1", padahal peluang bisa tepat 1. | Baris 65–68: P(VERB ∣ AUX) = 1.00 ("selalu `VERB` di data ini"). | Sama seperti baris di atas. |
| (model-bahasa)/model-bahasa-n-gram.mdx | 81 (kode 59–64) | [kebenaran] | "Peluang semua kemungkinan kata berikutnya selalu berjumlah 1" tidak berlaku untuk kode pertama. Kode itu membagi dengan `kata[v]`, yang ikut menghitung v di akhir kalimat (sebelum `</s>` diperkenalkan). | Jumlah peluang setelah `teh` = 0,5; setelah `goreng` dan `apa` = 0. | Batasi klaimnya ke `mau`. Di bagian token awal/akhir (±L113–123), sebut bahwa `</s>` memperbaiki hal ini. |
| (model-bahasa)/smoothing-dan-perplexity.mdx | 428 | [kebenaran] | "Angka di data latih selalu lebih optimistis" salah sebagai klaim "selalu". | Latih `['e d','c b a b','b b','e b d a','e c']`, uji `['e d a']`, k = 0,5: perplexity latih 3,642, uji 3,175. | "Biasanya". |
| (klasifikasi-teks)/evaluasi-dan-sentimen.mdx | 39 | [kebenaran] | "Ini terjadi setiap kali satu kelas jauh lebih banyak" dan "komentar kasar selalu jauh lebih sedikit" terlalu mutlak. | Generalisasi. | "Bisa terjadi setiap kali…", "biasanya jauh lebih sedikit". |
| (klasifikasi-teks)/regresi-logistik-teks.mdx | 86 | [kebenaran] minor | Sigmoid "selalu di antara 0 dan 1" benar secara matematika, tetapi output halaman ini sendiri mencetak `0.0 1.0`. Jika p = 1.0 tepat, `-math.log(1 - p)` error. | Output blok "`math.exp` meluap" (L400–426). | Tambahkan catatan bahwa untuk z yang sangat besar, komputer membulatkannya menjadi tepat 0 atau 1. |
| (klasifikasi-teks)/regresi-logistik-teks.mdx | 189 | [kebenaran] minor | Model "selalu didahului CountVectorizer atau TfidfVectorizer" terlalu mutlak. | — | "Di klasifikasi teks, hampir selalu…". |
| (topik-dan-lanjutan)/menuju-transformer.mdx | 109 | [kebenaran] | "Tidak ada yang mengajari BPE tentang imbuhan; ia menemukannya hanya dari frekuensi" berlebihan. | Dari 19 hitungan `an_`, 11 berasal dari akhir kata dasar (makan, jalan) dan hanya 8 dari akhiran -an. `di-` tidak pernah digabung, dan `mak` bukan morfem. Soal 5 (L520) sendiri menyimpulkan BPE tidak menemukan `ber`. | "Potongan yang sering muncul kadang kebetulan sama dengan imbuhan atau kata dasar, kadang tidak." |
| (topik-dan-lanjutan)/menuju-transformer.mdx | 160 | [kebenaran] | "Setiap skor dipangkatkan e" berarti skor^e, terbalik dari rumusnya. | Rumus softmax di halaman. | "e dipangkatkan setiap skor." |
| (topik-dan-lanjutan)/menuju-transformer.mdx | 643 | [kebenaran] | "Kata yang paling mirip … selalu dirinya sendiri (jika tidak ada vektor lain yang lebih panjang ke arah yang sama)". Syaratnya salah: vektor dengan arah berbeda pun bisa menang. | q = (1,0), k = (2,1): q·q = 1 < q·k = 2. | "Sering kali dirinya sendiri, tetapi tidak dijamin, karena hasil kali titik juga dipengaruhi panjang vektor." |
| (topik-dan-lanjutan)/menuju-transformer.mdx | 217 | [kebenaran] minor | Callout menulis "Skor = query · key" tanpa /√d, tidak konsisten dengan rumus di baris 156. | Baris 156. | Tambahkan "/ √d". |
| (topik-dan-lanjutan)/menuju-transformer.mdx | 274, 282 | [kebenaran] minor | "Melihat seluruh teks sebelumnya" mengabaikan batas panjang konteks. | — | "… sampai batas panjang konteksnya". |
| (pelabelan-urutan)/pos-tagging-dan-ner.mdx | 186, 280 | [kebenaran] dugaan | `mematikan` diberi label emas ADJ dan disebut "berperan sebagai kata sifat". KBBI mencatatnya sebagai verba. | KBBI; belum dicek ke treebank UD Indonesian. | Pakai contoh yang jelas ADJ, atau beri catatan bahwa label bergantung pada pedoman korpus. |
| (makna-kata)/embedding.mdx | 394 | [kebenaran] | Alasan tebakan pasangan asli tidak mendekati 1 ("karena `di` sering terambil sebagai sampel negatif") menyesatkan. Penyebab utamanya: kata konteks asli juga ikut terambil sebagai sampel negatif (3 per pasangan). | σ optimum rata-rata 0,61; tanpa `di` sebagai sampel negatif hanya 0,65 (E/v2.py). | "Karena kata konteks asli pun ikut terambil sebagai sampel negatif; di korpus ini tebakan terbaiknya sekitar 0,6." |
| (makna-kata)/embedding.mdx | 511 | [kebenaran] minor | "Angka embedding dari dua kali menjalankan SVD … bisa berbeda tanda". Dengan pustaka dan input yang sama, hasilnya identik. | `np.linalg.svd` dua kali memberi hasil identik; TruncatedSVD dengan `random_state` 0 dan 7 memberi tanda sama (`svd_flip`). | "Dari pustaka, versi, atau algoritma yang berbeda, atau setelah data berubah". |
| (topik-dan-lanjutan)/topic-modeling.mdx | 189 | [kebenaran] | "Berita 1–9 masing-masing didominasi satu topik (lebih dari 0,8)": berita 5 = 0,797. | E/v3.py: D[4] = [0,102; 0,797; 0,102]. | "Sekitar 0,8 atau lebih". |
| (topik-dan-lanjutan)/topic-modeling.mdx | 259 (juga 108) | [kebenaran] | Tabel menyebut `components_` LDA sebagai "peluang kata per topik", padahal isinya pseudo-hitungan yang belum dinormalisasi. | Jumlah tiap baris: 51, 55, 58. | "Bobot kata per topik (bagi dengan jumlah barisnya untuk mendapat peluang)." |
| (topik-dan-lanjutan)/topic-modeling.mdx | 767 (soal 9) | [kebenaran] dugaan | "Galat selalu turun setiap kali k bertambah" dijamin untuk SVD, tetapi NMF hanya mencapai minimum lokal. | Belum ada contoh tandingan (300 matriks acak semuanya monoton). | "Biasanya turun". |
| (makna-kata)/vektor-kata.mdx | 715 (soal 6) | [kebenaran] | "`aku` dan `ke`, kata yang muncul di hampir setiap kalimat" berlebihan. | `aku` ada di 2 dari 5 kalimat, `ke` di 3 dari 5. | "Muncul di banyak kalimat". |
| (pra-pemrosesan)/tokenisasi.mdx | 202 (juga 110) | [kebenaran] | Tabel menyebut emoji sebagai "satu token per emoji". Ini tidak berlaku untuk emoji dengan variation selector, warna kulit, atau ZWJ. | `tokenisasi("suka ❤️ 🙏🏽 👨‍👩‍👧")` → `['suka','❤','️','🙏','🏽','👨','‍',…]`. | "Satu token per emoji sederhana", plus satu kalimat tentang emoji gabungan. |
| (pra-pemrosesan)/ekspresi-reguler.mdx | 129, 152, 325 | [kebenaran] minor | `$` disebut "hanya cocok di akhir teks", padahal juga cocok tepat sebelum `\n` terakhir. | `re.search(r"deh$", "jadi deh\n")` cocok. | Hapus "hanya", atau tambahkan keterangan `\n` terakhir. |
| (pra-pemrosesan)/ekspresi-reguler.mdx | 223 | [kebenaran] minor | `\1` disebut cocok dengan "karakter yang sama dengan isi grup 1"; yang benar, teks yang sama, dan teks itu bisa lebih dari satu karakter. | `re.search(r"(wk)\1", "wkwk")` → `'wkwk'`. | "Teks yang sama persis dengan isi grup 1". |
| (pra-pemrosesan)/ekspresi-reguler.mdx | 265 | [kebenaran] dugaan | Callout menyebut backreference `\1` sebagai fitur yang ditambahkan Python, padahal fitur itu sudah ada di regex POSIX BRE dan Perl. | Pengetahuan umum; tidak diverifikasi dengan dokumen. | "Regex di bahasa pemrograman, termasuk Python, punya fitur tambahan…". |

### [urutan]

| halaman | baris | kategori | temuan | bukti | usulan perbaikan |
| --- | --- | --- | --- | --- | --- |
| index.mdx; (representasi-teks)/bag-of-words.mdx; (klasifikasi-teks)/naive-bayes.mdx; (klasifikasi-teks)/regresi-logistik-teks.mdx; (makna-kata)/vektor-kata.mdx | index 50; bag-of-words 244, 578; naive-bayes 413; regresi 273; vektor-kata 117–170, 310–344 | [urutan] | (utama) Array NumPy dipakai tanpa pengantar: `toarray()`, `sum(axis=0)`, operasi per elemen, `[:, 1]`, broadcasting, `.T`, `@`. Prasyarat di index hanya seri C++, dan `import numpy` pertama baru muncul di materi ke-13 (vektor-kata). | grep urutan `meta.json`. Seri ML punya `/docs/machine-learning/numpy` dan `python-untuk-ml`, tetapi tidak ditautkan dari NLP. | Tambahkan NumPy (dan tautan `/docs/machine-learning/numpy`) ke "Yang kamu butuhkan" di index, dan tautkan di pemakaian pertama (bag-of-words:244). |
| (topik-dan-lanjutan)/topic-modeling.mdx | 311 | [urutan] | (utama) Callout menyarankan `lda.perplexity(C)` pada data yang dipakai untuk melatih. Ini bertentangan dengan smoothing-dan-perplexity.mdx:394–428, yang menyebut mengukur perplexity di data latih sebagai kesalahan. | `lda.perplexity(C)` di data latih = 88,08 (E/v3.py). | `lda.perplexity(C_uji)` pada dokumen yang tidak dipakai melatih, dengan tautan ke materi Smoothing dan Perplexity. |
| (topik-dan-lanjutan)/topic-modeling.mdx | 38–47, 73 | [urutan] | KMeans memakai jarak Euclid pada TF-IDF tanpa penjelasan. Padahal kemiripan-kosinus.mdx:286–311 mengajarkan bahwa jarak biasa salah untuk dokumen yang panjangnya berbeda. | Baris TF-IDF sudah ber-L2 = 1, jadi ‖a−b‖² = 2 − 2·cos. | Tambahkan satu kalimat: karena vektornya sudah berpanjang 1, urutan jarak Euclid sama dengan urutan kosinus. |
| (makna-kata)/embedding.mdx | 310–318, 370 | [urutan] | Sigmoid ditebalkan lagi sebagai istilah baru dengan notasi σ(x), padahal regresi-logistik-teks.mdx:56–59 sudah mengajarkannya sebagai sigmoid(z). Aturan geser word2vec sama dengan regresi logistik (L110–113), tetapi tidak ditautkan. | Kedua teks dibandingkan. | Rujuk materi Regresi Logistik untuk Teks, jangan tebalkan lagi, samakan notasi, dan sebutkan bahwa aturan gesernya sama. |
| (topik-dan-lanjutan)/menuju-transformer.mdx | 156–166, 287–307 | [urutan] | Softmax dan trik "kurangi skor terbesar" diajarkan ulang sebagai konsep baru (ditebalkan lagi), tanpa tautan ke regresi-logistik-teks.mdx:317–330 dan 400–426. Isinya konsisten, tetapi ganda. | Kedua teks dibandingkan. | Ganti dengan tautan dan ringkas "Softmax yang meluap". |
| (pelabelan-urutan)/hmm-dan-viterbi.mdx | 303–324 | [urutan] | Underflow dan log-peluang dijelaskan ulang dari nol (underflow ditebalkan lagi) tanpa tautan ke model-bahasa-n-gram.mdx:235–312, yang sudah mengajarkannya. | grep `underflow`. | Ringkas menjadi pengingat dan tautkan ke `/docs/nlp/model-bahasa-n-gram#log-peluang`. |
| (representasi-teks)/bag-of-words.mdx; (model-bahasa)/model-bahasa-n-gram.mdx | bag-of-words 307, 353, soal 9 (647); n-gram 133 | [urutan] | "Data latih" sudah dipakai sebelum didefinisikan di smoothing-dan-perplexity.mdx:160–167. | grep `data latih`. | Definisikan secara singkat di pemakaian pertama (bag-of-words), atau ubah frasanya menjadi "data lama/data yang dipakai untuk `fit`". |
| (klasifikasi-teks)/naive-bayes.mdx | 141–143, 188, 499 | [urutan] | Cara menangani kata asing berbeda dari halaman sebelumnya tanpa penjelasan. Smoothing memakai `<UNK>` dengan V = kata latih + `</s>` + `<UNK>`; NB melewati kata asing dengan V = kosakata latih. | smoothing-dan-perplexity.mdx:131, 430–455. | Satu kalimat: di klasifikasi, kata asing dilewati karena memberi bukti yang sama ke semua kelas, sedangkan model bahasa harus menebak kata itu. |
| (klasifikasi-teks)/regresi-logistik-teks.mdx | 108, 174 | [urutan] | Bobot digeser per contoh (penurunan gradien stokastik), tetapi disebut "penurunan gradien" biasa dan ditautkan ke halaman ML yang membedakan batch, stokastik, dan mini-batch. | ML penurunan-gradien.mdx:354–362; glossary ML punya "penurunan gradien stokastik". | Tambahkan setengah kalimat bahwa versi ini disebut penurunan gradien stokastik. |
| (klasifikasi-teks)/evaluasi-dan-sentimen.mdx | 557 | [urutan] | Teks menjanjikan bahwa model yang membaca urutan kata secara utuh "dibahas di modul-modul berikutnya", tetapi modul berikutnya tidak membahas model sentimen seperti itu. | Heading menuju-transformer: BPE, attention, posisi. | Rujuk Menuju Transformer, dan sebut bahwa penerapannya di luar seri ini. |
| (pra-pemrosesan)/ekspresi-reguler.mdx | 132 | [urutan] | Teks merujuk jebakan `ga`/`juga`/`harga` di "materi sebelumnya", padahal jebakan itu hanya ada di Petunjuk dan Pembahasan soal 6 apa-itu-nlp. | apa-itu-nlp.mdx:437, 441. | "Di soal 6 materi sebelumnya", atau jelaskan ulang dalam satu kalimat. |
| (pra-pemrosesan)/ekspresi-reguler.mdx; (pra-pemrosesan)/tokenisasi.mdx | ekspresi-reguler 423, 621; tokenisasi 112 | [urutan] | Alternasi `\|` dan escape karakter khusus (`\+`, `\.`) tidak diajarkan di teks materi; keduanya baru muncul di Petunjuk soal 4. Tokenisasi:112 lalu memakai `\|` seolah sudah dikenal. | grep bagian konsep ekspresi-reguler (L16–318). | Tambahkan bagian pendek "Pilihan dan karakter khusus" dengan contoh `(?:08\|\+628)` dan `\.`. |
| (pra-pemrosesan)/ekspresi-reguler.mdx | 427, 553–557, 583 | [urutan] | Tiga hal baru baru muncul di soal: `re.fullmatch` (soal 4), `findall` dengan beberapa grup yang mengembalikan tuple (soal 8), dan `re.sub` dengan fungsi pengganti (soal 9). | Tidak ada di teks L16–318; `fullmatch` hanya disebut di tabel L260. | Tambahkan contoh `fullmatch` dan `findall` dengan dua grup di teks materi. Fungsi pengganti cukup disebut di Callout. |
| (pra-pemrosesan)/tokenisasi.mdx | 577 | [urutan] | Lookahead `(?=...)` baru diperkenalkan di Petunjuk soal 8. | Tidak ada di teks materi. | Sebutkan dalam satu kalimat di bagian "Memecah kalimat", di samping lookbehind. |
| (pengantar)/apa-itu-nlp.mdx | 624, 650 | [urutan] minor | Soal 10 memakai operator set `&` dan `\|` serta set comprehension, yang hanya dijelaskan di Petunjuk dan Pembahasan. | — | Sebutkan operator set di bagian comprehension, atau biarkan karena ini soal sulit. |
| (makna-kata)/embedding.mdx | 898–923 (soal 10) | [urutan] | Korelasi Spearman belum pernah diajarkan di seri NLP; penjelasannya hanya ada di Petunjuk. | grep "korelasi" dan "Spearman" di halaman NLP lain: tidak ada. | Jelaskan korelasi peringkat di teks soal dengan contoh kecil, atau ganti dengan ukuran yang sudah diajarkan. |
| (representasi-teks)/bag-of-words.mdx | 666 | [urutan] minor | Pembahasan soal 9 memakai `build_analyzer()`, yang tidak diajarkan di materi (meskipun dijelaskan di Pembahasan). | — | Opsional: sebutkan di bagian `CountVectorizer`. |

### [keterbacaan]

| halaman | baris | kategori | temuan | bukti | usulan perbaikan |
| --- | --- | --- | --- | --- | --- |
| beberapa halaman | kemiripan-kosinus 160, 222; pos-tagging-dan-ner 280; hmm-dan-viterbi 970; evaluasi-dan-sentimen 781; embedding 394 (6 kalimat); topic-modeling 695, 752, 767; vektor-kata 917 | [keterbacaan] | Paragraf lebih dari 4 kalimat. | Hitungan kalimat (skrip `para.py`). | Pecah paragrafnya. |
| index.mdx | 35 | [keterbacaan] | "Seri ini masih ditulis. Rencana lengkapnya:" padahal kedelapan modul sudah ada. | `meta.json`: 8 modul, 18 materi. | "Isi setiap modul:". |
| (pengantar)/apa-itu-nlp.mdx | 99 | [keterbacaan] dugaan | "Representasi berupa skor angka" mengaburkan diagram tahapan, karena skor total adalah hasil model (penjumlahan). | — | Representasi = nilai +1/−1 per kata; model = penjumlahannya. |
| (pengantar)/apa-itu-nlp.mdx | 281 | [keterbacaan] | Pengantar Latihan menyebut `Counter` sebagai "Python dasar dari seri C++", padahal `Counter` diajarkan di materi ini. | L155–187. | Pindahkan `Counter` ke kelompok "materi ini". |
| (pra-pemrosesan)/tokenisasi.mdx | 649 | [keterbacaan] | Soal meminta "berapa tipe", tetapi contoh output menampilkan daftar tipe. | Contoh output L660. | "Tampilkan tipe-tipe…". |
| (pra-pemrosesan)/tokenisasi.mdx | 429 vs 433 | [keterbacaan] | Petunjuk menyuruh menulis `\(` dan `\)`, tetapi Pembahasan bilang keduanya tidak perlu di-escape di dalam kurung siku. | — | Tambahkan "kecuali di dalam kurung siku" di Petunjuk. |
| (pra-pemrosesan)/tokenisasi.mdx | 528 | [keterbacaan] | `nyanyi` disebut kata yang dilindungi, padahal tidak berakhiran `nya`. Kegagalan nyata aturan "minimal 3 huruf" tidak ditunjukkan. | Aturan soal 7 memecah `bertanya` menjadi `berta nya`. | Ganti dengan `punya` atau `hanya`, dan tunjukkan `bertanya` di Pembahasan. |
| (pra-pemrosesan)/tokenisasi.mdx | 256 | [keterbacaan] | Model modern disebut "tidak memakai daftar kata yang tetap", padahal kosakatanya tetap; isinya subkata. | — | "Tidak memakai daftar kata utuh; kosakatanya berisi potongan kata." |
| (pra-pemrosesan)/tokenisasi.mdx | 77 | [keterbacaan] minor | Format lebar f-string `{x:2}` dipakai tanpa penjelasan. | — | Satu klausa penjelasan. |
| (pra-pemrosesan)/normalisasi-teks.mdx | 128 | [keterbacaan] | Contoh lapisan 4, `diperbaiki` → `perbaik`, melewatkan pelepasan `-i` di langkah 3. Ini bertentangan dengan "dari luar ke dalam". | — | `diperbaiki` → `diperbaik` → `perbaik` → `baik`. |
| (representasi-teks)/bag-of-words.mdx | 319–328 | [keterbacaan] | `token_pattern=r"\S+"` disajikan sebagai perbaikan tanpa menyebut bahwa tanda baca ikut menempel pada kata. | Hasilnya `['bagus', 'bagus,', 'cepat']`. | Satu kalimat peringatan. |
| (representasi-teks)/tf-idf.mdx | 149 | [keterbacaan] | Teks merujuk "matriks hitungan di materi sebelumnya", padahal Bag of Words memakai korpus lain. Frasa "lengkap untuk beberapa kolom" juga kontradiktif. | grep korpus. | Rumuskan ulang. |
| (representasi-teks)/tf-idf.mdx | 546–557 (soal 7) | [keterbacaan] | Contoh input membuat kedua output sama (1.000), sehingga efek `smooth_idf` tidak terlihat. | — | Pakai kata `pagi` (1.693 vs 2.099). |
| (representasi-teks)/kemiripan-kosinus.mdx | 225 | [keterbacaan] | BM25 disebut tanpa penjelasan. | — | Jelaskan dalam satu kalimat, atau hapus. |
| (model-bahasa)/model-bahasa-n-gram.mdx | 439–457 | [keterbacaan] | Contoh "Membagi dengan jumlah semua bigram" menggabungkan dua kalimat sehingga muncul bigram palsu `</s> <s>`. Padahal bagian sebelumnya (L415) baru saja melarang cara itu. | 10 token → 9 bigram, termasuk `('</s>','<s>')`. | Hitung bigram per kalimat. |
| (klasifikasi-teks)/evaluasi-dan-sentimen.mdx | 433 | [keterbacaan] minor | "`tidak` … hampir tidak membantu" terlalu kuat. Buktinya sekuat `kualitas`, dan L551 sendiri menyebut `tidak` condong ke neg. | Selisih log: tidak 0,368; kualitas −0,374; bagus 0,031. | "Buktinya lemah". |
| (makna-kata)/vektor-kata.mdx | 420 | [keterbacaan] | "`teh` dan `hp` muncul di puncak" ambigu, karena pasangan teh–hp baru saja dibahas sebagai pasangan yang tidak berhubungan. | — | "`teh` (untuk kopi) dan `hp` (untuk laptop)". |
| (makna-kata)/vektor-kata.mdx | 444 | [keterbacaan] | Contoh yang salah memakai total 270 dan p_w 0,0444, angka yang bukan dari korpus materi (N = 236). | Output L256: N = 236. | Pakai angka dari korpus, atau tulis bahwa itu angka contoh. |
| (makna-kata)/embedding.mdx | 318, 370–392 | [keterbacaan] | Pelatihan word2vec memakai penurunan gradien tanpa menyebut namanya. `np.add.at` dan `rng.choice(p=)` juga berat untuk pemula. | — | Sebut dan tautkan penurunan gradien, dan jelaskan `np.add.at` dalam satu kalimat. |
| (pelabelan-urutan)/hmm-dan-viterbi.mdx | 392–396 vs pos-tagging-dan-ner 194 | [keterbacaan] | `paling_sering` di HMM disebut "baseline dari materi sebelumnya", tetapi aturan serinya berbeda: HMM memilih menurut abjad, sedangkan POS memakai `most_common`. | `sedang`: AUX di POS, ADJ di HMM. | Pakai `most_common` juga, atau sebutkan perbedaannya. |
| (pelabelan-urutan)/hmm-dan-viterbi.mdx | 68 | [keterbacaan] | "Jumlah baris" bisa terbaca sebagai jumlah kalimat. | — | "Total hitungan sesudah tag itu". |
| (pelabelan-urutan)/hmm-dan-viterbi.mdx | 226–231 vs 263 | [keterbacaan] | Rumus memakai indeks mulai 1, sedangkan kode memakai `v[0]`. | — | Satu kalimat penjelasan. |
| (topik-dan-lanjutan)/topic-modeling.mdx | 197 | [keterbacaan] | "Seperti SVD, NMF memecah … menjadi dua matriks", padahal embedding.mdx:144 mengajarkan SVD sebagai tiga bagian (U, S, Vt). | — | Sebut bahwa SVD menghasilkan U, S, Vt, sedangkan NMF hanya W dan H. |
| (topik-dan-lanjutan)/topic-modeling.mdx | 253 | [keterbacaan] | LDA dan NMF disebut "sampai pada tema yang sama", tetapi untuk berita 11 topik dominannya berbeda (LDA olahraga 0,58, NMF cuaca 0,56). | Soal 10 mencetak "11 warga timnas". | Satu kalimat yang mengakui perbedaan itu. |
| (topik-dan-lanjutan)/topic-modeling.mdx | 42, 92 | [keterbacaan] | Langkah 1 berbunyi "Pilih k titik awal secara acak", padahal bawaan sklearn adalah k-means++ (dijelaskan di ML k-means.mdx:404). "Hasil terbaik" juga tidak didefinisikan (artinya inertia terkecil). | — | Sebut k-means++ dan arti "terbaik". |
| (topik-dan-lanjutan)/topic-modeling.mdx | 150, 181 | [keterbacaan] | Alasan `doc_topic_prior=1.0` tidak dijelaskan (bawaannya 1/n_components), dan "max_iter=50 lebih banyak putaran" tanpa pembanding (bawaannya 10). | Dokumentasi `LatentDirichletAllocation`. | Sebutkan kedua nilai bawaan dan alasannya. |
| (topik-dan-lanjutan)/menuju-transformer.mdx | 106 | [keterbacaan] | Aturan seri tidak menyebut bahwa jika hitungannya sama, yang menang adalah pasangan terbesar menurut abjad. | — | Tambahkan keterangan itu. |
| (topik-dan-lanjutan)/menuju-transformer.mdx | 520 | [keterbacaan] | "Menempel ke kanan (`r + lari_`)" membingungkan. | — | "`r` dari `ber-` ikut tertempel ke `lari_`, melewati batas imbuhan." |
| (topik-dan-lanjutan)/menuju-transformer.mdx | 42 | [keterbacaan] | Transformer disebut "model bahasa", padahal ia arsitektur. | — | "Arsitektur di balik model bahasa modern". |
| (topik-dan-lanjutan)/menuju-transformer.mdx | 780 | [keterbacaan] | Yang disebut "huruf awal" (10) sebenarnya 9 huruf ditambah simbol `_`. | — | "Simbol awal (huruf dan `_`)". |

### [aturan]

| halaman | baris | kategori | temuan | bukti | usulan perbaikan |
| --- | --- | --- | --- | --- | --- |
| beberapa halaman | tokenisasi 224, 319, 577 (lookbehind/lookahead); normalisasi-teks 749 dan kemiripan-kosinus 225 (inverted index); tf-idf 174 dan model-bahasa-n-gram 233 (smoothing); model-bahasa-n-gram 477 (perplexity); menuju-transformer 217 (query/key/value) | [aturan] | Istilah Tetap Inggris ditulis miring. | Glossary NLP, aturan 3: Tetap Inggris ditulis biasa. | Hapus huruf miring. |
| (pra-pemrosesan)/ekspresi-reguler.mdx | 56, 89, 130, 156 | [aturan] | "kelas karakter", "kuantor", dan "batas kata" tidak ditebalkan dan tanpa istilah Inggris. "grup" ditebalkan tetapi tanpa (_group_). | Glossary NLP. | `**kelas karakter** (_character class_)`, dan seterusnya. |
| (pra-pemrosesan)/ekspresi-reguler.mdx | 122 | [aturan] | "Jangkar" (anchor) tidak ada di glossary. | Glossary NLP. | Tambahkan ke glossary. |
| (pra-pemrosesan)/ekspresi-reguler.mdx | 301 | [aturan] | "**greedy** (serakah)" ditebalkan, padahal greedy termasuk Tetap Inggris (glossary:145). | — | Ikuti glossary. |
| (pra-pemrosesan)/tokenisasi.mdx | 91, 315 | [aturan] | "Hukum Herdan/Heaps" tidak ada di glossary. "Kata fungsi" pertama kali muncul di L91 tanpa cetak tebal dan tanpa (_function word_). | Glossary NLP. | Tambahkan Herdan ke glossary dan tebalkan "kata fungsi". |
| (pra-pemrosesan)/tokenisasi.mdx | 97 dst., 112 | [aturan] | "Tokenizer" dan "grup bernama" dipakai sebagai istilah, tetapi tidak ada di glossary. | — | Tambahkan ke glossary. |
| (pra-pemrosesan)/tokenisasi.mdx | 199 vs 204 | [aturan] minor | "Klitik" pertama muncul di tabel L199 tanpa cetak tebal; baru ditebalkan di L204. | — | Tebalkan saat pertama muncul. |
| (pengantar)/apa-itu-nlp.mdx | 101, 148 | [aturan] minor | "Berbasis aturan" dan "berbasis data" ditebalkan sebagai istilah kunci, tetapi tidak ada di glossary. | — | Tambahkan ke glossary, atau hapus cetak tebal. |
| (pra-pemrosesan)/normalisasi-teks.mdx | 56, 164 | [aturan] | "Kamus normalisasi" ditebalkan tanpa (_normalization dictionary_). "Peluluhan" muncul pertama tanpa (_nasal assimilation_). | Glossary NLP. | Tambahkan istilah Inggrisnya. |
| (representasi-teks)/bag-of-words.mdx | 330–343 | [aturan] | Kesalahan "Mengira kolom mengikuti urutan kemunculan" hanya punya `# ✓`, tanpa baris `# ✗`. | materi.md §Susunan 4. | Tandai baris yang salah dengan `# ✗`. |
| (representasi-teks)/tf-idf.mdx | 212 | [aturan] | "Normalisasi panjang vektor" (istilah glossary) tidak ditebalkan dan tanpa (_length (L2) normalization_). | Glossary NLP. | Tebalkan dan tambahkan istilah Inggrisnya. |
| (representasi-teks)/kemiripan-kosinus.mdx | 311, 344 | [aturan] | Halaman menulis "jarak Euclid", sedangkan glossary ML memakai "jarak Euclidean". | Glossary ML. | Samakan. |
| (representasi-teks)/kemiripan-kosinus.mdx | 18 vs 164 | [aturan] | "Kueri" dipakai di L18 tetapi baru ditebalkan di L164. | — | Tebalkan di L18 dengan (_query_). |
| (representasi-teks)/kemiripan-kosinus.mdx | 348 | [aturan] | Pengantar Latihan menyebut "materi-materi sebelumnya di modul ini", padahal soal 7 memakai kamus normalisasi (modul lain) dan soal 10 memakai BFS (seri C++). | Soal 7, 10. | Sebut batas konsepnya dengan tepat. |
| (model-bahasa)/model-bahasa-n-gram.mdx | 258 | [aturan] | Underflow adalah istilah kunci (masuk Rangkuman) tetapi tidak ditebalkan saat pertama muncul. | — | Tebalkan. |
| (model-bahasa)/smoothing-dan-perplexity.mdx | 133–158 | [aturan] | Istilah glossary **kata asing** (_unknown word_) tidak pernah ditebalkan. | Glossary NLP. | Tebalkan di L133 atau L135. |
| (klasifikasi-teks)/naive-bayes.mdx | 17 | [aturan] | **Klasifikasi teks** ditebalkan tanpa (_text classification_). | Glossary NLP. | Tambahkan istilah Inggrisnya. |
| (klasifikasi-teks)/naive-bayes.mdx | 46 | [aturan] | "**pelatihan** (_training_)" bertentangan dengan glossary ML, yang menaruh "training" di Tetap Inggris. | glossary.md:178. | Pilih salah satu, lalu perbarui glossary. |
| (klasifikasi-teks)/naive-bayes.mdx; (klasifikasi-teks)/regresi-logistik-teks.mdx | naive-bayes 835; regresi 276 | [aturan] | "Hiperparameter" dan "data validasi" dipakai tanpa cetak tebal dan tanpa tautan ke definisinya di smoothing-dan-perplexity:270–274. | — | Tautkan. |
| (klasifikasi-teks)/regresi-logistik-teks.mdx | 174 | [aturan] | **epoch** ditebalkan, tetapi glossary hanya memuatnya di bagian Deep Learning (usulan, belum dipakai). | glossary.md:499. | Tambahkan ke glossary NLP/ML, atau pakai "putaran". |
| (klasifikasi-teks)/evaluasi-dan-sentimen.mdx | 49–50 | [aturan] | TP, FN, FP, dan TN ditebalkan tanpa istilah Inggris miring. Seri ML menulis "**positif benar** (_true positive_, TP)". | ML evaluasi-klasifikasi.mdx:96. | Samakan. |
| (klasifikasi-teks)/evaluasi-dan-sentimen.mdx | 173 | [aturan] | "Ambang" tidak ditebalkan saat pertama muncul; baru ditebalkan di Rangkuman. | — | `**ambang keputusan** (_decision threshold_)`. |
| (makna-kata)/embedding.mdx; (topik-dan-lanjutan)/topic-modeling.mdx | embedding 308, 898; topic-modeling 311 | [aturan] | Istilah di luar glossary: "skip-gram dengan negative sampling" (ditebalkan), "korelasi Spearman", "koherensi". | Glossary NLP. | Tambahkan ke glossary. |
| (topik-dan-lanjutan)/topic-modeling.mdx | 751–767 | [aturan] | "Galat rekonstruksi" dan "titik siku" ada di glossary, tetapi hanya muncul di soal 9 tanpa pengenalan bercetak tebal. | — | Kenalkan di bagian "Berapa banyak topik?". |
| (topik-dan-lanjutan)/topic-modeling.mdx; .ai/rules/glossary.md | topic-modeling 38; glossary NLP vs ML | [aturan] | Glossary NLP menulis "KMeans" dan "pusat klaster", sedangkan glossary ML menulis "K-Means" dan "centroid". Topic Modeling menautkan halaman ML "K-Means", jadi pembaca melihat dua ejaan. | glossary.md:178 vs bagian NLP. | Samakan satu ejaan di glossary dan materi. |
| (pelabelan-urutan)/pos-tagging-dan-ner.mdx | 12 | [aturan] | Pembuka merujuk "materi sebelumnya" tanpa tautan. | materi.md §Susunan 1. | Tautkan `/docs/nlp/embedding`. |
| (pelabelan-urutan)/hmm-dan-viterbi.mdx | 773, 902 | [aturan] | Soal 7 dan 9 memakai "penghalusan", padahal smoothing termasuk Tetap Inggris. | Glossary NLP. | "smoothing". |
| (topik-dan-lanjutan)/menuju-transformer.mdx | 52 | [aturan] | "Penanda akhir kata" (_end-of-word marker_) tidak ditebalkan saat pertama dipakai. | Glossary NLP. | Tebalkan. |
| (topik-dan-lanjutan)/menuju-transformer.mdx | 266, 271 | [aturan] | "Lapisan Transformer" (ditebalkan) dan "jaringan saraf" tidak ada di glossary NLP; "jaringan saraf" hanya ada di bagian DL usulan. | — | Tambahkan ke glossary. |
| (topik-dan-lanjutan)/menuju-transformer.mdx | 13–15 | [aturan] | Pembuka tidak menautkan Topic Modeling, materi tepat sebelumnya. | materi.md §Susunan 1. | Tambahkan tautan. |

## Yang sudah dicek dan benar

- **Struktur:** semua materi punya Rangkuman dan Latihan dengan 10 soal (3/4/3), `no` 1–10 berurutan, dan setiap soal punya Pembahasan.
- **Sumber:** setiap `ref` (`jurafsky-slp`, `python-docs`, `sastrawi`, `sklearn-docs`) ada di `references.ts` dan `sources.md`. Bab dan lampiran SLP3 cocok dengan daftar isi resmi (rilis 19 Agustus 2026).
- **Tautan:** semua tautan `/docs/...` dan anchor-nya valid.
- **Rumus yang sudah diperiksa terhadap kode:**
  - TF, IDF, `sublinear_tf`, `smooth_idf`;
  - kosinus;
  - MLE bigram, Laplace dan add-k dengan V yang memuat `</s>`;
  - perplexity, dengan N yang menghitung `</s>` tetapi tidak `<s>`;
  - backoff, yang disebut skor dan bukan peluang;
  - prior dan likelihood NB, `alpha` = k;
  - gradien regresi logistik dan efek `C`;
  - F1 mikro = akurasi;
  - PMI log2 dan PPMI;
  - E = U·Σ dan TruncatedSVD (randomized, tidak memusatkan data);
  - aturan geser SGNS dan distribusi^0,75;
  - LDA pada hitungan kata;
  - Viterbi, termasuk 17^20 dan 20·17²;
  - NER presisi 0,50 dan recall 0,33;
  - attention /√d.
- **Konsistensi lintas halaman:**
  - Data latih/uji dijelaskan tanpa pertentangan: smoothing mendefinisikannya, NB menautkannya, dan evaluasi menambahkan `train_test_split`/`stratify`.
  - Notasi P(w ∣ v), log natural di model bahasa dan klasifikasi, log10 di TF-IDF buku teks, dan log2 di PMI masing-masing dijelaskan di halamannya.
  - Contoh `bisa` (racun/mampu) bersambung rapi dari POS ke HMM ke Transformer.
