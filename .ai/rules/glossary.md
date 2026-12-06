---
paths:
  - "content/**"
---

# Glossary

Dua bagian: **istilah proyek** (kata yang dipakai tim dan kode Stacklore) dan **istilah teknis** (padanan Indonesia–Inggris yang dipakai di materi).

## Istilah proyek

| Istilah | Arti | Di kode |
| --- | --- | --- |
| **Subjek** | Satu seri belajar: C++, Machine Learning, Natural Language Processing, Deep Learning, Kriptografi | Folder `content/docs/<subjek>/`, `src/lib/subjects.ts` |
| **Modul** | Kelompok materi dalam satu subjek, misalnya Dasar, Struktur Data | Folder berkurung `(dasar)/` + `meta.json` |
| **Materi** | Satu halaman pelajaran bernomor dalam alur belajar | `.mdx` di folder modul |
| **Pendalaman** | Halaman penjelasan lanjutan, di luar alur bernomor | `content/docs/<subjek>/pendalaman/`, `<DeepDive kind="konsep">` |
| **Pustaka** | Halaman referensi pustaka atau fungsi | `content/docs/<subjek>/pustaka/`, `<DeepDive kind="pustaka">` |
| **Soal** | Satu latihan di bagian Latihan | `<Soal>` |
| **Petunjuk** | Bantuan bertahap yang tersembunyi sampai dibuka | `<Petunjuk>` |
| **Pembahasan** | Penjelasan dan kode jawaban soal | `<Pembahasan>` |
| **Sumber** | Rujukan yang dipakai halaman | Frontmatter `sumber`, `src/lib/references.ts`, [`sources.md`](sources.md) |
| **Rujukan** / **Diadaptasi** | Jenis pemakaian sumber: dibaca saja / sebagian isinya diambil lalu diubah | `jenis: rujukan` / `jenis: diadaptasi` |
| **Visualisasi** | Animasi langkah demi langkah sebuah proses | `src/components/visualisasi/`, `<Visualisasi…>` |
| **Langkah** | Satu keadaan dalam visualisasi: data, sorotan, kalimat penjelasan, baris pseudocode | Tipe `Step` di `src/lib/visualisasi/types.ts` |
| **Kasus** | Data awal bawaan sebuah visualisasi (misalnya data acak, urut, terbalik) | Prop `kasus` |
| **Peran warna** | Arti tetap setiap warna di visualisasi: `aktif`, `khusus`, `selesai`, `dibuang`, `error` | `data-role`, `--viz-*`; lihat [`design-tokens.md`](/.ai/skills/stackalore-components/references/design-tokens.md) |
| **Playground** | Tempat menjalankan kode C++/Python di browser | `/playground`, `src/components/playground/` |
| **Jalankan** | Tombol untuk menjalankan contoh kode di Playground | `run="cpp"`, `RunnableCodeBlock` |
| **Tanya AI** | Fitur tanya-jawab tentang materi | `src/components/ai/`, `/api/chat` |
| **Contoh** | Blok kode di materi; diperiksa `npm run check:contoh` | `scripts/check-examples.mjs` |

## Aturan istilah teknis

1. Saat **pertama kali** muncul di halaman: istilah Indonesia ditebalkan, istilah Inggris miring dalam kurung. Contoh: `**simpul** (_vertex_)`.
2. Setelah itu, pakai istilah Indonesianya saja.
3. Istilah di kolom **Tetap Inggris** tidak diterjemahkan, karena sudah lazim dan sama dengan nama di kode. Tulis biasa, tanpa huruf miring.
4. Istilah baru: cek tabel di bawah dulu. Jika belum ada, pilih padanan yang dipakai KBBI atau buku teks Indonesia, lalu tambahkan barisnya di sini **pada commit yang sama**.

## Tetap Inggris

array, vector, string, pointer, reference (di C++), stack, queue, deque, linked list, node, hash table, map, set, tree, binary search tree, heap, trie, graph, compiler, interpreter, debugging, bug, error, frame, call stack, buffer, flowchart, pseudocode, playground, input, output, iterator, rehash, load factor, separate chaining, open addressing, successor, complete binary tree, sift up, sift down, adjacency list, adjacency matrix, edge list, flood fill, grid, dangling pointer, root, subtree, level, predecessor, min-heap, max-heap, linear probing, divide & conquer, identifier, statically typed, dynamically typed, magic number, casting, for-each, slicing, exception, garbage collection, overloading, tuple, debugger, breakpoint, step over, step into, step out, linker, stress test, brute force, diff, git, commit

## Dasar pemrograman

| Indonesia | Inggris |
| --- | --- |
| kode sumber | source code |
| pernyataan | statement |
| kata kunci | keyword |
| percabangan | branching / conditional |
| perulangan | loop |
| perulangan bersarang | nested loop |
| perulangan tanpa akhir | infinite loop |
| fungsi | function |
| deklarasi (fungsi) | prototype |
| anggota (struct) | member |
| nilai bawaan | default |
| tidak bisa diubah / bisa diubah | immutable / mutable |
| bilangan tak bertanda | unsigned |
| komplemen dua | two's complement |
| meluap | overflow |
| evaluasi malas | short-circuit |
| operator penyisipan / ekstraksi | insertion / extraction operator |
| alamat | address |
| memori bocor | memory leak |
| _undefined behavior_ (tetap Inggris, ditulis miring) | undefined behavior |
| bilangan pecahan | floating-point number |
| galat pembulatan | rounding error |
| toleransi | tolerance |
| hukum De Morgan | De Morgan's laws |
| tabel trace | trace table |
| kasus tepi | edge case |
| ruang lingkup | scope |
| invarian perulangan | loop invariant |
| argumen bernama | keyword argument |
| input habis | end of file (EOF) |
| nilai kebenaran (dari nilai yang bukan `bool`) | truthiness |

## Class dan membangun program

Tetap Inggris: class, method, constructor, getter, header, CSV, pip, venv, assert

| Indonesia | Inggris |
| --- | --- |
| objek | object |
| enkapsulasi | encapsulation |
| pewarisan | inheritance |
| class induk / class turunan | base class / derived class (subclass) |
| melempar (exception) | throw / raise |
| menangkap (exception) | catch |
| berkas | file |
| berkas header | header file |
| modul | module |
| pustaka standar | standard library |
| paket (Python) | package |
| lingkungan virtual | virtual environment |
| pengujian | testing |
| kasus uji | test case |
| hasil yang diharapkan | expected output |

## Struktur data dan algoritma

| Indonesia | Inggris |
| --- | --- |
| atas (stack) | top |
| antrean prioritas | priority queue |
| tabrakan (hash) | collision |
| loker | bucket |
| kunci → nilai | key → value |
| simpul (graph) | vertex |
| sisi | edge |
| bertetangga | adjacent |
| berarah / tak berarah | directed / undirected |
| berbobot | weighted |
| derajat (masuk / keluar) | degree (in- / out-) |
| jalur | path |
| siklus | cycle |
| terhubung / komponen | connected / component |
| induk / anak | parent / child |
| leluhur / keturunan | ancestor / descendant |
| saudara | sibling |
| daun | leaf |
| kedalaman / tinggi | depth / height |
| bipartit | bipartite |
| urutan topologis | topological order |
| awalan | prefix |
| mengurutkan / urutan naik / urutan turun | sorting / ascending / descending |
| stabil (pengurutan) | stable |
| pencarian linear / biner | linear / binary search |
| batas bawah / batas atas | lower bound / upper bound |
| tanda berhenti | sentinel |
| kasus dasar | base case |
| bagi, selesaikan, gabungkan | divide, conquer, combine |
| dari atas ke bawah / dari bawah ke atas | top-down / bottom-up |
| pemrograman dinamis | dynamic programming |
| memoisasi | memoization |
| pemangkasan | pruning |
| runut-balik | backtracking |
| jumlah awalan | prefix sum |
| kompleksitas waktu | time complexity |
| kompleksitas ruang | space complexity |
| keadaan (DP) | state |
| transisi (DP) | transition |
| greedy (tetap Inggris, ditulis biasa; juga untuk kuantor regex) | greedy |
| argumen pertukaran | exchange argument |
| contoh tandingan | counterexample |
| graph berarah tanpa siklus (DAG) | directed acyclic graph |
| relaksasi | relaxation |
| penghapusan malas / entri usang | lazy deletion / stale entry |
| predikat | predicate |
| daftar tangkapan (lambda) | capture list |
| lambda (tetap Inggris, ditulis biasa) | lambda |
| acak semu | pseudo-random |
| seed (tetap Inggris, ditulis biasa) | seed |
| tidak berlaku lagi (iterator) | invalidated |
| partisi tiga arah | three-way partition |
| perfect binary tree, full binary tree (tetap Inggris, ditulis biasa) | perfect / full binary tree |
| C-string (tetap Inggris, ditulis biasa) | C-string |
| stack overflow / stack underflow (tetap Inggris, ditulis biasa) | stack overflow / underflow |
| notasi infix / prefix / postfix (infix, prefix, postfix tetap Inggris) | infix / prefix / postfix notation |
| prioritas (operator) | precedence |
| asosiatif kiri | left-associative |
| node bayangan | dummy head |
| pohon ekspresi | expression tree |
| union-find (tetap Inggris, ditulis biasa) | union-find / disjoint set union |
| himpunan saling lepas | disjoint sets |
| wakil (union-find) | representative |
| gabung berdasarkan ukuran / peringkat | union by size / rank |
| kompresi jalur | path compression |
| pohon merentang / pohon merentang minimum | spanning tree / minimum spanning tree (MST) |
| masalah keputusan | decision problem |
| waktu polinomial | polynomial time |
| P, NP, NP-complete, subset sum (tetap Inggris, ditulis biasa) | P, NP, NP-complete, subset sum |
| siklus negatif | negative cycle |
| NP-hard (tetap Inggris, ditulis biasa) | NP-hard |
| generator expression (tetap Inggris, ditulis biasa) | generator expression |
| asosiatif kanan | right-associative |
| mesin (bilangan acak C++) | engine |
| distribusi (bilangan acak C++) | distribution |
| substruktur optimal | optimal substructure |

## Machine Learning

Tetap Inggris: dataset, training, testing, overfitting, underfitting, ensemble, pipeline, embedding, token, list comprehension, dict comprehension, lambda, tuple, array (NumPy), DataFrame, Series, broadcasting, boolean mask, seed, view (NumPy), split-apply-combine, NaN, machine learning, deep learning, reinforcement learning, decision tree, scikit-learn, baseline, CRISP-DM, KDD, EDA, IQR, histogram, box plot, scatter plot, heatmap, encoding, one-hot encoding, label encoding, transformer (scikit-learn), binning, sparse matrix, residual, Ridge, Lasso, L1, L2, log loss, odds, softmax, sigmoid, batch, mini-batch, epoch, AUC, ROC, support (classification_report), random forest, cost-complexity pruning, greedy, kNN (k-Nearest Neighbors), KD tree, ball tree, tuning, k-fold, leave-one-out, prior, likelihood, posterior, smoothing, Laplace smoothing, Naive Bayes, Gaussian Naive Bayes, resampling, oversampling, undersampling, SMOTE, PR-AUC, SVM, SVC, SVR, margin, hard margin, soft margin, support vector, hinge loss, kernel, kernel trick, gamma (hiperparameter), RBF, bagging, boosting, stacking, bootstrap, out-of-bag (OOB), hard voting, soft voting, stump, AdaBoost, gradient boosting, XGBoost, LightGBM, PCA, loading, t-SNE, UMAP, K-Means, centroid, inertia, k-means++, silhouette, adjusted Rand index (ARI), dendrogram, linkage, single linkage, complete linkage, average linkage, ward, DBSCAN, noise (DBSCAN), eps, min_samples, ICE (individual conditional expectation), PDP, SHAP, LIME, what-if, filter, wrapper, embedded (keluarga metode seleksi fitur), RFECV, ANOVA, p-value, noise

| Indonesia | Inggris |
| --- | --- |
| fitur | feature |
| label / target | label / target |
| data latih / data uji / data validasi | training / test / validation set |
| pembelajaran terawasi / tak terawasi | supervised / unsupervised learning |
| regresi / klasifikasi / klasterisasi | regression / classification / clustering |
| fungsi kerugian (pertama kali), lalu "loss" | loss function |
| laju belajar | learning rate |
| penurunan gradien | gradient descent |
| hiperparameter | hyperparameter |
| regularisasi | regularization |
| reduksi dimensi | dimensionality reduction |
| seleksi fitur | feature selection |
| data tidak seimbang | imbalanced data |
| matriks kebingungan | confusion matrix |
| presisi / recall / akurasi | precision / recall / accuracy |
| ekspresi | expression |
| fungsi anonim | anonymous function |
| normalisasi min-max | min-max normalization |
| pembersihan data | data cleaning |
| rata-rata kesalahan mutlak | mean absolute error (MAE) |
| vektorisasi | vectorization |
| agregasi | aggregation |
| sumbu | axis |
| standardisasi | standardization |
| imputasi | imputation |
| simpangan baku | standard deviation |
| nilai hilang | missing value |
| indeks (baris DataFrame) | index |
| rekayasa fitur | feature engineering |
| kuartil / median | quartile / median |
| rata-rata | mean |
| pencilan | outlier |
| varians | variance |
| vektor | vector (matematika) |
| hasil kali titik | dot product |
| bobot / bias (model) | weight / bias |
| jarak Euclidean | Euclidean distance |
| kemiringan / turunan | slope / derivative |
| korelasi | correlation |
| sampel | sample |
| model | model |
| generalisasi | generalization |
| kecerdasan buatan | artificial intelligence (AI) |
| hadiah (reinforcement learning) | reward |
| pemahaman bisnis / pemahaman data | business / data understanding |
| persiapan data | data preparation |
| pemodelan / evaluasi / penerapan | modeling / evaluation / deployment |
| pemangku kepentingan | stakeholder |
| kriteria sukses | success criteria |
| pembingkaian masalah | problem framing |
| metrik evaluasi | evaluation metric |
| kebocoran data | data leakage |
| bias historis / bias label / bias pengambilan sampel / bias pengukuran | historical / label / sampling / measurement bias |
| analisis univariat / bivariat / multivariat | univariate / bivariate / multivariate analysis |
| numerik / kategorikal | numerical / categorical |
| kontinu / diskrit | continuous / discrete |
| kategori nominal / ordinal | nominal / ordinal category |
| sebaran | distribution |
| kemencengan, menceng | skewness, skewed |
| tabel silang | cross-tabulation |
| matriks korelasi | correlation matrix |
| tabel pivot | pivot table |
| kualitas data | data quality |
| nilai tidak valid | invalid value |
| pembagian berstrata | stratified split |
| penskalaan | scaling |
| transformasi log | log transform |
| validasi silang | cross-validation |
| regresi linear / regresi linear berganda | linear regression / multiple linear regression |
| rata-rata kuadrat kesalahan (MSE) / akarnya (RMSE) | mean squared error / root mean squared error |
| kuadrat terkecil | least squares |
| kovarians | covariance |
| titik potong | intercept |
| koefisien | coefficient |
| kategori acuan | reference category |
| ekstrapolasi | extrapolation |
| gradien | gradient |
| iterasi | iteration |
| konvergen / meledak | converge / diverge |
| penurunan gradien stokastik | stochastic gradient descent (SGD) |
| galat (tebakan − asli, di penurunan gradien) | error |
| koefisien determinasi (R²) | coefficient of determination |
| regresi polinomial | polynomial regression |
| derajat (polinomial) | degree |
| selisih latih–uji | generalization gap |
| peluang | probability |
| kelas positif / kelas negatif | positive / negative class |
| regresi logistik | logistic regression |
| fungsi sigmoid | sigmoid function |
| ambang | threshold |
| batas keputusan | decision boundary |
| terkalibrasi | calibrated |
| klasifikasi biner / multikelas | binary / multiclass classification |
| positif benar / positif palsu / negatif palsu / negatif benar | true positive / false positive / false negative / true negative (TP, FP, FN, TN) |
| kesalahan tipe I / tipe II | type I / type II error |
| sensitivitas (nama lain recall) / spesifisitas | sensitivity / specificity |
| F1 (tetap disingkat) | F1 score / F-measure |
| rata-rata harmonik | harmonic mean |
| laju positif benar / laju positif palsu | true / false positive rate (TPR, FPR) |
| kurva ROC / kurva presisi–recall | ROC curve / precision–recall curve |
| presisi rata-rata | average precision (AP) |
| rata-rata makro / rata-rata berbobot | macro / weighted average |
| node keputusan | decision node |
| pemisahan (decision tree) | split |
| impuritas Gini | Gini impurity |
| murni (node) | pure |
| entropi | entropy |
| perolehan informasi | information gain |
| kepentingan fitur | feature importance |
| interaksi fitur | feature interaction |
| sejajar sumbu | axis-aligned |
| tidak stabil (model) | unstable |
| tetangga terdekat | nearest neighbor(s) |
| suara terbanyak | majority vote |
| pembelajaran malas | lazy learning |
| kutukan dimensi | curse of dimensionality |
| jarak Manhattan | Manhattan distance |
| lipatan | fold |
| validasi silang berstrata | stratified k-fold |
| tuning hiperparameter | hyperparameter tuning |
| pencarian grid / pencarian acak | grid search / random search |
| parameter (model) | model parameter |
| deret waktu | time series |
| putaran (validasi silang) | split / iteration |
| peluang bersyarat | conditional probability |
| teorema Bayes | Bayes' theorem |
| saling bebas | independent |
| asumsi naif | naive assumption |
| sebaran normal / kurva lonceng | normal distribution / bell curve |
| kalibrasi | calibration |
| kelas mayoritas / kelas minoritas | majority / minority class |
| bobot kelas | class weight |
| dengan / tanpa pengembalian (pengambilan sampel) | with / without replacement |
| titik sintetis | synthetic sample |
| interpolasi | interpolation |
| tabel biaya | cost table |
| lebar margin | margin width |
| pemetaan fitur | feature mapping |
| kernel RBF | radial basis function (RBF) kernel |
| skor (keluaran `decision_function`) | decision function / score |
| model dasar / model meta | base model / meta-model |
| sampel bootstrap | bootstrap sample |
| penghentian dini | early stopping |
| bobot data (AdaBoost) | sample weight |
| bias / varians (model) | bias / variance (bias–variance trade-off) |
| usang (parameter) | deprecated |
| analisis komponen utama (PCA) / komponen utama | principal component analysis / principal component |
| rasio varians yang dijelaskan / varians kumulatif | explained variance ratio / cumulative explained variance |
| proyeksi | projection |
| vektor satuan | unit vector |
| tegak lurus | orthogonal |
| memusatkan (data) | centering |
| rekonstruksi / galat rekonstruksi | reconstruction / reconstruction error |
| klaster / pusat klaster (lalu "centroid") | cluster / centroid |
| segmentasi pelanggan | customer segmentation |
| profil klaster | cluster profile |
| metode siku | elbow method |
| skor silhouette | silhouette score |
| minimum lokal | local minimum |
| inisialisasi (centroid awal) | initialization |
| klasterisasi hierarkis / aglomeratif | hierarchical / agglomerative clustering |
| titik inti / titik tepi | core point / border point |
| kepadatan | density |
| efek rantai (single linkage) | chaining |
| jarak ke tetangga ke-k | k-distance |
| memotong (dendrogram) | cut |
| analisis error | error analysis |
| pemotongan error | error slicing |
| subgrup | subgroup / slice |
| label berisik | noisy label |
| keadilan (model) | fairness |
| keyakinan (model) | confidence |
| kategori kesalahan | error category |
| interpretasi model / interpretasi global / interpretasi lokal | model / global / local interpretation |
| model yang bisa dibaca langsung | interpretable model |
| penjelasan post-hoc | post-hoc explanation |
| rasio odds | odds ratio |
| kepentingan permutasi | permutation importance |
| metode filter / wrapper / embedded | filter / wrapper / embedded method |
| skor F (uji ANOVA) | ANOVA F-test / F-score |
| informasi bersama | mutual information (MI) |
| eliminasi fitur rekursif | recursive feature elimination (RFE) |
| seleksi berurutan / seleksi maju / eliminasi mundur | sequential feature selection / forward selection / backward elimination |
| fitur redundan (sehari-hari: fitur kembar) | redundant feature |
| kurva validasi / kurva belajar | validation curve / learning curve |
| dekomposisi galat | bias–variance decomposition |
| galat tak tereduksi | irreducible error |
| tarik-ulur bias–varians | bias–variance trade-off |
| ketergantungan parsial (PDP) | partial dependence (plot) |
| kontribusi fitur | feature contribution |
| penjelasan kontrafaktual | counterfactual explanation |
| skor Brier | Brier score |
| kurva kalibrasi | calibration curve |
| fitur pengganti | proxy feature |
| analisis diskriminan linear (ditulis lengkap; singkatan LDA di seri NLP berarti latent Dirichlet allocation) | linear discriminant analysis |
| persentil | percentile |
| diagram batang | bar chart |
| akurat / lengkap / andal / relevan / tepat waktu (dimensi kualitas data; "akurat" bukan metrik akurasi) | accuracy / completeness / reliability / relevance / timeliness |
| log-odds (tetap ditulis begitu; logaritma dari odds, didefinisikan di Regresi Logistik) | log-odds |
| tarik-ulur presisi–recall | precision–recall trade-off |

## Natural Language Processing

Tetap Inggris: token, stopword, stemming, case folding, n-gram (unigram, bigram, trigram), bag of words, TF-IDF, embedding, perplexity, smoothing, regex (sebagai singkatan ekspresi reguler), word2vec, Transformer, raw string, lookbehind, lookahead, inverted index, over-stemming

| Indonesia | Inggris |
| --- | --- |
| pemrosesan bahasa alami | natural language processing (NLP) |
| korpus | corpus |
| pra-pemrosesan | preprocessing |
| ekspresi reguler | regular expression |
| kelas karakter / kuantor / grup (regex) | character class / quantifier / group |
| batas kata | word boundary |
| tokenisasi | tokenization |
| kosakata | vocabulary |
| tipe (kata) | word type |
| klitik | clitic |
| normalisasi teks | text normalization |
| kata dasar | stem / root word |
| lemmatisasi / lema | lemmatization / lemma |
| imbuhan (awalan, akhiran, konfiks) | affix (prefix, suffix, confix) |
| peluluhan (awalan me-/pe-) | nasal assimilation |
| kata fungsi | function word |
| kamus normalisasi | normalization dictionary / slang lexicon |
| kata ulang | reduplication |
| campur kode | code-mixing |
| hukum Zipf | Zipf's law |
| matriks dokumen-term | document-term matrix |
| jarang (matriks) | sparse |
| frekuensi term / frekuensi dokumen | term frequency / document frequency |
| IDF (tetap disingkat) | inverse document frequency |
| normalisasi panjang vektor | length (L2) normalization |
| kemiripan kosinus | cosine similarity |
| hasil kali titik | dot product |
| matriks kemiripan | similarity matrix |
| kueri | query |
| model bahasa | language model |
| analisis sentimen | sentiment analysis |
| matriks ko-okurensi | co-occurrence matrix |
| jendela konteks | context window |
| kelas kata | part of speech (POS) |
| pelabelan urutan | sequence labeling |
| pengenalan entitas bernama | named entity recognition (NER) |
| pemodelan topik | topic modeling |
| peluang / peluang bersyarat | probability / conditional probability |
| aturan rantai (peluang) | chain rule of probability |
| estimasi kemungkinan maksimum (MLE) | maximum likelihood estimation |
| log-peluang | log probability |
| Laplace smoothing / add-k (tetap Inggris, ditulis biasa) | Laplace (add-one) smoothing / add-k smoothing |
| kata asing (token `<UNK>`) | unknown word / out-of-vocabulary word |
| backoff (tetap Inggris, ditulis biasa) | backoff |
| interpolasi | interpolation |
| sampling (tetap Inggris, ditulis biasa) | sampling |
| klasifikasi teks | text classification |
| pengklasifikasi | classifier |
| aturan Bayes | Bayes' rule |
| peluang prior / likelihood (tetap Inggris) / peluang posterior | prior / likelihood / posterior probability |
| Naive Bayes / Naive Bayes biner (tetap Inggris, ditulis biasa) | (binary) naive Bayes |
| regresi logistik (biner / multinomial) | (binary / multinomial) logistic regression |
| bobot / bias (model linear) | weight / bias |
| skor linear | linear score |
| sigmoid, softmax (tetap Inggris, ditulis biasa) | sigmoid, softmax |
| _cross-entropy loss_ (tetap Inggris, ditulis miring) | cross-entropy loss |
| positif benar / positif palsu / negatif palsu / negatif benar (TP, FP, FN, TN) | true positive / false positive / false negative / true negative |
| F1 (tetap disingkat) | F1 score / F-measure |
| ambang (keputusan) | (decision) threshold |
| rata-rata makro / rata-rata mikro | macro average / micro average |
| kebocoran data | data leakage |
| teks kembar | duplicate text |
| analisis error | error analysis |
| penandaan negasi | negation marking |
| hipotesis distribusional | distributional hypothesis |
| vektor kata | word vector |
| kata target / kata konteks | target word / context word |
| peluang gabungan | joint probability |
| PMI / PPMI (tetap disingkat) | pointwise mutual information / positive PMI |
| vektor jarang / vektor padat | sparse vector / dense vector |
| SVD (tetap disingkat) / nilai singular | singular value decomposition / singular value |
| SVD terpotong | truncated SVD |
| sampel negatif | negative sample (skip-gram with negative sampling) |
| embedding statis | static embedding |
| LSA (tetap disingkat) | latent semantic analysis |
| POS tagging, tag set (tetap Inggris, ditulis biasa) | POS tagging, tag set |
| entitas bernama | named entity |
| label BIO | BIO tagging (begin, inside, outside) |
| rentang (token) | span |
| kamus entitas | gazetteer |
| baseline (tetap Inggris, ditulis biasa) | baseline |
| label emas | gold label |
| peluang transisi / peluang emisi / peluang awal | transition / emission / initial probability |
| asumsi Markov / rantai Markov | Markov assumption / Markov chain |
| hidden Markov model, HMM (tetap Inggris, ditulis biasa) | hidden Markov model |
| keadaan tersembunyi / pengamatan | hidden state / observation |
| algoritma Viterbi | Viterbi algorithm |
| penunjuk balik | backpointer |
| underflow (tetap Inggris, ditulis biasa) | underflow |
| algoritma maju | forward algorithm |
| klaster / pusat klaster | cluster / centroid |
| K-Means (tetap Inggris, ditulis biasa; sama dengan seri ML) | k-means |
| topik / proporsi topik | topic / document-topic proportion |
| LDA (tetap disingkat) | latent Dirichlet allocation |
| NMF (tetap disingkat) | non-negative matrix factorization |
| galat rekonstruksi / titik siku | reconstruction error / elbow |
| subkata / tokenisasi subkata | subword / subword tokenization |
| BPE (tetap disingkat) / aturan penggabungan | byte-pair encoding / merge |
| penanda akhir kata | end-of-word marker |
| embedding kontekstual | contextual embedding |
| attention (tetap Inggris, ditulis biasa) / mekanisme perhatian | attention mechanism |
| query, key, value (tetap Inggris, ditulis biasa) | query, key, value |
| embedding posisi | positional embedding |
| model bahasa besar | large language model (LLM) |
| berbasis aturan / berbasis data | rule-based / data-driven |
| jangkar (regex) | anchor |
| pilihan (regex, tanda `\|`) | alternation |
| karakter khusus (regex) | metacharacter |
| tokenizer (tetap Inggris, ditulis biasa) | tokenizer |
| grup bernama (regex) | named group |
| hukum Herdan (hukum Heaps) | Herdan's law / Heaps' law |
| skip-gram dengan negative sampling (skip-gram dan negative sampling tetap Inggris, ditulis biasa) | skip-gram with negative sampling (SGNS) |
| korelasi Spearman | Spearman rank correlation |
| koherensi (topik) | (topic) coherence |
| attention dua arah / attention bertopeng (attention kausal) | bidirectional / masked (causal) attention |
| lapisan Transformer | Transformer layer |
| jaringan saraf | neural network |

## Deep Learning (usulan, belum dipakai di materi)

| Indonesia | Inggris |
| --- | --- |
| jaringan saraf | neural network |
| neuron | neuron |
| lapisan (masukan, tersembunyi, keluaran) | layer (input, hidden, output) |
| bobot / bias | weight / bias |
| fungsi aktivasi | activation function |
| propagasi maju / balik | forward / backpropagation |
| epoch / batch | epoch / batch (tetap Inggris) |
| konvolusi / filter / kernel | convolution / filter / kernel |
| pooling | pooling (tetap Inggris) |
| jaringan saraf berulang | recurrent neural network (RNN) |
| mekanisme perhatian | attention mechanism |
| penyetelan ulang | fine-tuning |

## Kriptografi (usulan, belum dipakai di materi)

| Indonesia | Inggris |
| --- | --- |
| enkripsi / dekripsi | encryption / decryption |
| teks asli / teks sandi | plaintext / ciphertext |
| kunci (simetris / asimetris) | key (symmetric / asymmetric) |
| kunci publik / kunci privat | public key / private key |
| fungsi hash | hash function |
| tanda tangan digital | digital signature |
| sandi geser | shift cipher / Caesar cipher |
| serangan brute force | brute-force attack |
