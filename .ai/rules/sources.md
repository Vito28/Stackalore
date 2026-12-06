---
paths:
  - "content/**"
  - "src/lib/references.ts"
---

# Sumber

Satu-satunya daftar sumber Stacklore: situs, dokumentasi, buku, standar, dan modul kuliah. Aturan memakainya ada di [`rules/sumber.md`](sumber.md).

## Status

| Status | Artinya |
| --- | --- |
| `terdaftar` | Sudah ada di `src/lib/references.ts` dengan kunci yang sama. Boleh dipakai di frontmatter `sumber` |
| `kandidat` | Sumber yang layak dipakai, tetapi **lisensinya belum dicek dari halaman resminya**. Cek, lalu daftarkan sebelum dikutip |
| `internal` | Bahan kuliah tanpa lisensi terbuka. Hanya acuan silabus, tidak dikutip |

Kolom **Adaptasi**: `ya` = lisensi kompatibel dengan CC BY-SA 4.0, teks boleh diadaptasi; `tidak` = hanya rujukan.

## Umum dan C++

| Kunci | Judul | Penulis / penerbit | URL | Lisensi | Adaptasi | Status | Dipakai untuk |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `cppreference` | cppreference.com | Kontributor cppreference.com | https://en.cppreference.com/ | CC BY-SA 3.0 (juga GFDL) | ya | terdaftar | Fakta bahasa dan pustaka standar C++ |
| `python-docs` | Dokumentasi Python 3 | Python Software Foundation | https://docs.python.org/3/ | PSF License 2.0 (kode contoh 0BSD) | ya | terdaftar | Fakta bahasa dan pustaka standar Python |
| `busbee` | Programming Fundamentals, 2nd Edition | Kenneth Leroy Busbee & Dave Braunschweig | https://eng.libretexts.org/Bookshelves/Computer_Science/Programming_and_Computation_Fundamentals/Programming_Fundamentals_(Busbee_and_Braunschweig) | CC BY-SA 4.0 | ya | terdaftar | Konsep dasar pemrograman |
| `py4e` | Python for Everybody | Charles R. Severance | https://www.py4e.com/book | CC BY 4.0 | ya | terdaftar | Pengantar Python |
| `think-python` | Think Python, 3rd Edition | Allen B. Downey | https://greenteapress.com/wp/think-python-3rd-edition/ | CC BY-NC-SA 4.0 (kode MIT) | tidak | terdaftar | Cara menjelaskan konsep dasar |
| `mit-ocw-6096` | MIT OpenCourseWare 6.096: Introduction to C++ | Massachusetts Institute of Technology | https://ocw.mit.edu/courses/6-096-introduction-to-c-january-iap-2011/ | CC BY-NC-SA 4.0 | tidak | terdaftar | Cakupan dan urutan topik C++ |
| `gcc-docs` | Using the GNU Compiler Collection (GCC) | Free Software Foundation | https://gcc.gnu.org/onlinedocs/gcc/ | GFDL 1.3 | tidak | terdaftar | Opsi compiler, pesan error |
| `gdb-docs` | Debugging with GDB | Free Software Foundation | https://sourceware.org/gdb/current/onlinedocs/gdb.html/ | GFDL 1.3 atau lebih baru (dicek di halaman judul manual) | tidak | terdaftar | Perintah debugger: breakpoint, step, backtrace |
| `diffutils-docs` | Comparing and Merging Files (GNU Diffutils) | Free Software Foundation | https://www.gnu.org/software/diffutils/manual/ | GFDL 1.3 atau lebih baru (dicek di pernyataan lisensi manual) | tidak | terdaftar | Format diff terpadu (`diff -u`) |

## Struktur data dan algoritma

| Kunci | Judul | Penulis / penerbit | URL | Lisensi | Adaptasi | Status | Dipakai untuk |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `clrs` | Introduction to Algorithms, 4th Edition | Cormen, Leiserson, Rivest, Stein / MIT Press, 2022 | https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/ | Hak cipta penerbit | tidak | kandidat | Definisi formal, analisis kompleksitas, bukti |
| `knuth-taocp` | The Art of Computer Programming, Vol. 1, 3rd Edition | Donald E. Knuth / Addison-Wesley, 1997 | https://www-cs-faculty.stanford.edu/~knuth/taocp.html | Hak cipta | tidak | terdaftar | Lima ciri algoritma (§1.1) |
| `erickson` | Algorithms, 1st Edition | Jeff Erickson, 2019 | https://jeffe.cs.illinois.edu/teaching/algorithms/ | CC BY 4.0 (dicek di halaman buku) | ya | terdaftar | Pemrograman dinamis (bab 3), greedy (bab 4), DFS dan urutan topologis (bab 6), MST (bab 7), jalur terpendek/Dijkstra (bab 8), NP-hardness dan P vs NP (bab 12) |
| `erickson-notes` | Algorithms: Lecture Notes (catatan kuliah tambahan di luar buku) | Jeff Erickson | https://jeffe.cs.illinois.edu/teaching/algorithms/ | CC BY-NC-SA 4.0 ("All other lecture notes are licensed under ... Attribution-NonCommercial-ShareAlike 4.0", dicek di halaman yang sama, Desember 2026) | tidak | terdaftar | Disjoint sets / union-find (catatan 11) |
| `ods` | Open Data Structures | Pat Morin | https://opendatastructures.org/ | Cek di situs (CC BY) | cek | kandidat | Implementasi struktur data |
| `wikipedia` | Wikipedia | Kontributor Wikipedia | https://en.wikipedia.org/ | CC BY-SA 4.0 | ya | kandidat | Hanya titik awal; fakta dicek ulang ke sumber primer |

## Machine Learning

| Kunci | Judul | Penulis / penerbit | URL | Lisensi | Adaptasi | Status | Dipakai untuk |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `sklearn-docs` | scikit-learn User Guide | Pengembang scikit-learn | https://scikit-learn.org/stable/user_guide.html | BSD-3-Clause ([COPYING](https://github.com/scikit-learn/scikit-learn/blob/main/COPYING)) | ya | terdaftar | API dan perilaku algoritma ML klasik |
| `numpy-docs` | NumPy Documentation | Pengembang NumPy | https://numpy.org/doc/stable/ | BSD-3-Clause ([license](https://numpy.org/doc/stable/license.html)) | ya | terdaftar | Operasi array |
| `pandas-docs` | pandas Documentation | Pengembang pandas | https://pandas.pydata.org/docs/ | BSD-3-Clause ([LICENSE](https://github.com/pandas-dev/pandas/blob/main/LICENSE)) | ya | terdaftar | Pengolahan data tabel |
| `google-mlcc` | Machine Learning Crash Course | Google for Developers | https://developers.google.com/machine-learning/crash-course | CC BY 4.0, kode Apache 2.0 (catatan kaki setiap halaman, [Site Policies](https://developers.google.com/site-policies)) | ya | terdaftar | Intuisi regresi, klasifikasi, metrik, data |
| `islp` | An Introduction to Statistical Learning with Applications in Python | James, Witten, Hastie, Tibshirani, Taylor / Springer, 2023 | https://www.statlearning.com/ | Hak cipta ("All Rights Reserved" di situs buku; PDF bisa diunduh) | tidak | terdaftar | Regresi, klasifikasi, validasi, dasar statistik |
| `mml` | Mathematics for Machine Learning | Deisenroth, Faisal, Ong / Cambridge University Press, 2020 | https://mml-book.github.io/ | Hak cipta penulis, diterbitkan Cambridge University Press (PDF gratis) | tidak | terdaftar | Aljabar linear, kalkulus, probabilitas untuk ML |
| `molnar-iml` | Interpretable Machine Learning, 3rd Edition | Christoph Molnar | https://christophm.github.io/interpretable-ml-book/ | CC BY-NC-SA 4.0 (dinyatakan di halaman depan buku) | tidak | terdaftar | Interpretasi model klasifikasi |
| `imbalanced-learn` | imbalanced-learn User Guide | Pengembang imbalanced-learn (scikit-learn-contrib) | https://imbalanced-learn.org/stable/ | MIT (dicek di https://github.com/scikit-learn-contrib/imbalanced-learn/blob/master/LICENSE) | ya | kandidat | SMOTE dan resampling; hanya disebut di teks Data Tidak Seimbang, tidak diimpor karena tidak tersedia di Playground |
| `jurafsky-slp` | Speech and Language Processing, 3rd Edition (draft 19 Agustus 2026) | Dan Jurafsky & James H. Martin | https://web.stanford.edu/~jurafsky/slp3/ | Hak cipta penulis (halaman resmi tidak memberi lisensi terbuka; dicek Desember 2026) | tidak | terdaftar | Rujukan utama seri NLP: bab 2 Words and Tokens, 3 N-gram LM, 4 Logistic Regression, 5 Embeddings, 7 Transformers, 18 Sequence Labeling, lampiran A HMM dan B Naive Bayes |

## Natural Language Processing

| Kunci | Judul | Penulis / penerbit | URL | Lisensi | Adaptasi | Status | Dipakai untuk |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `sastrawi` | Sastrawi: stemmer bahasa Indonesia | Andy Librian dan kontributor | https://github.com/sastrawi/sastrawi | MIT (kamus kata dasar Kateglo terpisah, CC BY-NC-SA 3.0); dicek di README repositori | ya (kode saja) | terdaftar | Urutan pelepasan imbuhan bahasa Indonesia (Nazief-Adriani, ECS). Hanya rujukan; kamusnya tidak dipakai |
| `iir` | Introduction to Information Retrieval | Manning, Raghavan, Schütze / Cambridge University Press, 2008 | https://nlp.stanford.edu/IR-book/ | Hak cipta penerbit (PDF daring gratis, "do not distribute") | tidak | kandidat | TF-IDF, model ruang vektor, kemiripan kosinus (bab 6) |
| `mikolov-2013` | Efficient Estimation of Word Representations in Vector Space | Mikolov, Chen, Corrado, Dean, 2013 | https://arxiv.org/abs/1301.3781 | Cek lisensi arXiv | tidak | kandidat | Intuisi word2vec |
| `blei-2003` | Latent Dirichlet Allocation | Blei, Ng, Jordan / JMLR 3, 2003 | https://www.jmlr.org/papers/v3/blei03a.html | Hak cipta penulis/JMLR | tidak | kandidat | Topic modeling |
| `nltk-book` | Natural Language Processing with Python | Bird, Klein, Loper | https://www.nltk.org/book/ | Cek (CC BY-NC-ND 3.0 US) | tidak | kandidat | Ide latihan pra-pemrosesan dan tagging (NLTK tidak dipakai di kode) |

## Deep Learning

| Kunci | Judul | Penulis / penerbit | URL | Lisensi | Adaptasi | Status | Dipakai untuk |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `d2l` | Dive into Deep Learning | Zhang, Lipton, Li, Smola | https://d2l.ai/ | Cek (teks CC BY-SA 4.0, kode MIT) | cek | kandidat | Penjelasan dan kode DNN, CNN, RNN, Transformer |
| `pytorch-docs` | PyTorch Documentation | PyTorch Foundation | https://pytorch.org/docs/stable/ | Cek (BSD-3-Clause) | cek | kandidat | API PyTorch |
| `goodfellow-dl` | Deep Learning | Goodfellow, Bengio, Courville / MIT Press, 2016 | https://www.deeplearningbook.org/ | Hak cipta penerbit | tidak | kandidat | Dasar teori, optimasi, regularisasi |
| `prince-udl` | Understanding Deep Learning | Simon J. D. Prince / MIT Press, 2023 | https://udlbook.github.io/udlbook/ | Cek (CC BY-NC-ND) | tidak | kandidat | Intuisi visual dan matematika DL |
| `vaswani-2017` | Attention Is All You Need | Vaswani et al., NeurIPS 2017 | https://arxiv.org/abs/1706.03762 | Cek lisensi arXiv | tidak | kandidat | Arsitektur Transformer |

## Kriptografi

| Kunci | Judul | Penulis / penerbit | URL | Lisensi | Adaptasi | Status | Dipakai untuk |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `boneh-shoup` | A Graduate Course in Applied Cryptography | Dan Boneh & Victor Shoup | https://toc.cryptobook.us/ | Hak cipta penulis | tidak | kandidat | Definisi keamanan, konstruksi kriptografi |
| `hac` | Handbook of Applied Cryptography | Menezes, van Oorschot, Vanstone / CRC Press, 1996 | https://cacr.uwaterloo.ca/hac/ | Hak cipta penerbit | tidak | kandidat | Algoritma klasik dan dasar matematika |
| `nist-fips-197` | FIPS 197: Advanced Encryption Standard (AES) | NIST | https://csrc.nist.gov/pubs/fips/197/final | Karya pemerintah AS (cek) | cek | kandidat | Spesifikasi AES |
| `nist-fips-180-4` | FIPS 180-4: Secure Hash Standard | NIST | https://csrc.nist.gov/pubs/fips/180-4/upd1/final | Karya pemerintah AS (cek) | cek | kandidat | Spesifikasi SHA-2 |
| `python-cryptography` | cryptography (pustaka Python) | Python Cryptographic Authority | https://cryptography.io/ | Cek (Apache 2.0 / BSD) | cek | kandidat | Contoh kode kriptografi yang aman |

## Modul kuliah internal

Acuan silabus saja. Lihat [`rules/sumber.md`](sumber.md#modul-kuliah-internal).

| Folder | Pertemuan | Status |
| --- | --- | --- |
| `Modul Machine Learning/` | W01 Dasar ML & data science pipeline · W02 Business understanding · W03 Regresi · W04 Klasifikasi · W05 Ensemble, validasi, data tidak seimbang · W06 Reduksi dimensi · W07 Seleksi fitur, diagnosis model, analisis error · W09 ML probabilistik & berbasis margin · W11 Text mining & NLP konvensional · Panduan interpretasi model klasifikasi | internal |
| `Modul Deep Learning/` | W01–W02 Pengenalan DL · W03–W05 DNN & optimasi · W06, W07, W09 CNN · W10 RNN · W11 Transformer & NLP | internal |

## Cara menambah baris

Isi semua kolom. Untuk buku cetak, tulis edisi, penerbit, dan tahun, dan pakai URL halaman penerbit atau situs buku. Kolom **Lisensi** diisi dari halaman lisensi resmi; selama belum dicek, tulis `Cek (<dugaan>)` dan status `kandidat`.
