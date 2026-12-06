# Rencana seri Natural Language Processing

Subjek `content/docs/nlp/`. Pembaca sudah menyelesaikan seri C++ (termasuk padanan Python-nya). Seri ini berdiri sendiri: konsep klasifikasi yang dibutuhkan dijelaskan secukupnya di sini, tanpa bergantung pada halaman Machine Learning tertentu. Tautan silang ke seri Machine Learning ditambahkan nanti oleh koordinator.

## Keputusan

| Hal | Keputusan | Alasan |
| --- | --- | --- |
| Bahasa contoh | Python saja (`python run="python"` + blok `txt title="Output"`) | Topik NLP memakai pustaka Python; aturan di `.ai/rules/materi.md` |
| Pustaka | `re`, `collections`, `math`, NumPy, pandas, scikit-learn, SciPy | Tersedia di Pyodide dan `python3` lokal. NLTK dan spaCy tidak terpasang, dan korpus tidak bisa diunduh di Playground |
| Algoritma inti | Tokenisasi, stemming sederhana, n-gram, Naive Bayes, Viterbi ditulis sendiri | Lebih mudah dipahami daripada memanggil pustaka, dan tidak butuh unduhan |
| Contoh teks | Bahasa Indonesia buatan sendiri: ulasan produk, cuitan, judul berita, pesan WhatsApp | Dekat dengan pembaca; sekaligus memperlihatkan imbuhan, kata ulang, singkatan informal, dan campur kode |
| Output stabil | Angka dibulatkan, `random_state` tetap, hasil diurutkan sebelum dicetak | Output harus sama di Python lokal dan Pyodide |
| Soal | Data ditulis di dalam kode atau dibaca dengan `input()`; Pembahasan berupa program Python utuh dengan blok Output | `check:contoh` menjalankan dan membandingkannya |

## Daftar halaman

Status: `selesai` (ditulis, lolos `check:contoh`, sudah di-commit), `rencana` (belum ditulis).

| No | Modul (folder) | Slug | Judul | Isi pokok | Status |
| --- | --- | --- | --- | --- | --- |
| – | – | `index` | Pengantar NLP | Gambaran seri, keputusan Python saja, `LessonList` | selesai |
| 1 | Pengantar `(pengantar)` | `apa-itu-nlp` | Apa itu NLP | Teks sebagai data, contoh aplikasi, pipeline NLP, tantangan bahasa Indonesia, mengolah string dengan Python | selesai |
| 2 | Pra-pemrosesan `(pra-pemrosesan)` | `ekspresi-reguler` | Ekspresi Reguler | `re.findall`, `re.sub`, kelas karakter, kuantor, grup, ekstraksi nomor HP/harga/tagar | selesai |
| 3 | | `tokenisasi` | Tokenisasi | Token vs tipe, hukum Herdan, tokenizer berbasis aturan (angka, URL, tagar, emoji, kata ulang, klitik), memecah kalimat | selesai |
| 4 | | `normalisasi-teks` | Normalisasi Teks | Case folding, kamus slang, stopword (dan bahaya membuang negasi), stemming bahasa Indonesia berbasis aturan, lemmatization | selesai |
| 5 | Representasi Teks `(representasi-teks)` | `bag-of-words` | Bag of Words | Kosakata, vektor hitungan, matriks dokumen-term, n-gram, `CountVectorizer`, `min_df`/`max_df`, sparse | selesai |
| 6 | | `tf-idf` | TF-IDF | TF, DF, IDF, normalisasi L2, `TfidfVectorizer` (rumus smooth), tabel TF-IDF | selesai |
| 7 | | `kemiripan-kosinus` | Kemiripan Kosinus dan Pencarian | Dot product, panjang vektor, kosinus, mesin pencari mini, dokumen mirip | selesai |
| 8 | Model Bahasa `(model-bahasa)` | `model-bahasa-n-gram` | Model Bahasa N-gram | Peluang kalimat, aturan rantai, asumsi Markov, MLE bigram, token `<s>`/`</s>`, log-prob | rencana |
| 9 | | `smoothing-dan-perplexity` | Smoothing dan Perplexity | Masalah nol, Laplace/add-k, backoff sederhana, perplexity, membangkitkan teks | rencana |
| 10 | Klasifikasi Teks `(klasifikasi-teks)` | `naive-bayes` | Naive Bayes | Klasifikasi terawasi secukupnya (fitur, label, data latih/uji), aturan Bayes, Laplace, implementasi sendiri, `MultinomialNB` | rencana |
| 11 | | `regresi-logistik-teks` | Regresi Logistik untuk Teks | Skor linear, sigmoid, softmax, bobot kata, `LogisticRegression` + `Pipeline` | rencana |
| 12 | | `evaluasi-dan-sentimen` | Evaluasi dan Analisis Sentimen | Matriks kebingungan, presisi/recall/F1, kebocoran data teks, analisis error, negasi | rencana |
| 13 | Makna Kata `(makna-kata)` | `vektor-kata` | Vektor Kata dan PPMI | Hipotesis distribusional, matriks ko-okurensi, PMI/PPMI, kemiripan kata | selesai |
| 14 | | `embedding` | SVD dan Word Embedding | SVD terpotong (`TruncatedSVD`), vektor padat, intuisi word2vec (skip-gram, negative sampling), analogi | selesai |
| 15 | Pelabelan Urutan `(pelabelan-urutan)` | `pos-tagging-dan-ner` | POS Tagging dan NER | Kelas kata, tag set, ambiguitas, label BIO, entitas di teks Indonesia, baseline kamus | rencana |
| 16 | | `hmm-dan-viterbi` | HMM dan Viterbi | Peluang transisi dan emisi, tabel Viterbi, backpointer (kandidat visualisasi) | rencana |
| 17 | Topik dan Lanjutan `(topik-dan-lanjutan)` | `topic-modeling` | Topic Modeling | Klasterisasi dokumen, LDA dengan scikit-learn, membaca topik, NMF sebagai pembanding | rencana |
| 18 | | `menuju-transformer` | Menuju Transformer | Keterbatasan BoW dan n-gram, embedding kontekstual, intuisi attention, tokenisasi subkata (BPE) | rencana |

## Visualisasi yang direncanakan

| Visualisasi | Halaman | Catatan |
| --- | --- | --- |
| Tokenisasi langkah demi langkah | `tokenisasi` | Untuk sekarang diganti tabel jejak langkah. Kandidat komponen baru `VisualisasiTokenisasi` (bisa memakai `ArrayView`) |
| Tabel TF-IDF interaktif | `tf-idf` | Tabel Markdown dulu; visualisasi jika waktu memungkinkan |
| Tabel Viterbi | `hmm-dan-viterbi` | Kandidat kuat: proses berlangkah dengan backpointer, cocok untuk `Visualizer` + tampilan grid |

## Sumber

| Kunci | Dipakai di |
| --- | --- |
| `jurafsky-slp` | Hampir semua halaman (bab 2, 3, 4, 5, 7, 18, lampiran A dan B) |
| `sklearn-docs` | Representasi teks, klasifikasi, topic modeling |
| `python-docs` | `re`, `collections`, `str` |
| `sastrawi` | Urutan pelepasan imbuhan bahasa Indonesia (rujukan saja) |
| `iir` | TF-IDF, kemiripan kosinus, pencarian |
