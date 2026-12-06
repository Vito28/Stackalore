# Rencana seri Machine Learning

Rencana lengkap subjek `content/docs/machine-learning/`. Urutan dan cakupan mengikuti silabus kuliah internal di `Modul Machine Learning/` (W01–W09 dan Panduan interpretasi), tetapi isi ditulis sendiri dari sumber terbuka (lihat `.ai/rules/sources.md`, bagian Machine Learning).

## Keputusan

- **Python saja.** Setiap contoh berupa blok `python run="python"` lalu blok `txt title="Output"`. Kode Pembahasan juga Python. Lihat skill `stackalore-source-code`, bagian "Contoh Python saja".
- **Pembaca** sudah menyelesaikan seri C++ (termasuk dasar Python), tetapi belum pernah belajar ML maupun statistik. Matematika diperkenalkan secukupnya, selalu dengan contoh angka dulu.
- **Data** dibuat sendiri di kode (nilai ujian, harga rumah di kota Indonesia, kelulusan, pelanggan) atau dataset bawaan scikit-learn tanpa unduhan (`load_iris`, `load_wine`, `load_breast_cancer`, `load_diabetes`). Fungsi `fetch_*` tidak dipakai.
- **Output stabil antarversi.** `check:contoh` memakai `python3` lokal (NumPy 1.26, pandas 2.1, scikit-learn 1.4), sedangkan Playground memakai Pyodide 314.0.8 (Python 3.14, NumPy 2.4, pandas 3.0, scikit-learn 1.8, SciPy 1.18). Karena itu angka selalu dibulatkan, `random_state` tetap, dan tidak mencetak objek yang tampilannya berbeda antarversi (`df.info()`, `df.dtypes` untuk kolom teks, `repr` skalar NumPy, objek model). Setiap halaman juga diuji dengan venv versi Pyodide.
- **Text mining dan NLP** (W11) ditulis di subjek `content/docs/nlp/`. Seri ML hanya menyebutnya di `index.mdx`.
- W10 (klasifikasi lanjut dan interpretasi) diambil dari Panduan interpretasi. W12–W14 (metrik lanjut, tuning, explainable dan AutoML) sebagian masuk ke halaman validasi silang, data tidak seimbang, dan interpretasi model; sisanya kandidat halaman tambahan.

## Halaman

Status: `selesai` (lolos `check:contoh`, `types:check`, `lint`), `belum`.

### Modul 1: Persiapan `(persiapan)`

| No | Slug | Judul | Isi | Status |
| --- | --- | --- | --- | --- |
| 1 | `python-untuk-ml` | Python untuk ML | Comprehension (list, dict), `enumerate`, `zip`, `lambda` dan `sorted(key=)`, slicing, f-string dengan pembulatan | selesai |
| 2 | `numpy` | NumPy | `np.array`, `shape`, operasi per elemen, indeks dan slicing 2D, boolean mask, agregasi dengan `axis`, broadcasting, `default_rng` | selesai |
| 3 | `pandas` | pandas | `Series`, `DataFrame`, memilih kolom dan baris (`loc`, `iloc`), filter, kolom baru, `sort_values`, `groupby`, `describe`, `value_counts`, nilai hilang, `read_csv` | selesai |
| 4 | `matematika-untuk-ml` | Matematika Secukupnya | Rata-rata, varians, simpangan baku, vektor dan hasil kali titik, jarak Euclidean, kemiringan dan turunan secara intuitif, korelasi | selesai |

### Modul 2: Dasar Machine Learning `(dasar)`

| No | Slug | Judul | Isi | Status |
| --- | --- | --- | --- | --- |
| 5 | `apa-itu-machine-learning` | Apa Itu Machine Learning | Aturan vs belajar dari data, definisi E/T/P, AI–ML–DL, supervised/unsupervised/reinforcement, fitur dan label, model pertama dengan scikit-learn (`fit`, `predict`), data latih dan data uji | selesai |
| 6 | `alur-proyek-machine-learning` | Alur Proyek ML | CRISP-DM, business understanding, problem framing (jenis tugas, metrik, batasan), baseline, etika dan bias data | selesai |
| 7 | `memahami-data` | Memahami Data (EDA) | Tipe data, analisis univariat/bivariat/multivariat, `describe`, distribusi, korelasi, pemeriksaan kualitas data (hilang, duplikat, outlier) | selesai |
| 8 | `menyiapkan-data` | Menyiapkan Data | Mengisi nilai hilang, encoding kategori (one-hot, ordinal), scaling (min-max, standardisasi), `train_test_split`, kebocoran data, `Pipeline` dan `ColumnTransformer` | selesai |

### Modul 3: Supervised Learning `(supervised)`

| No | Slug | Judul | Isi | Status |
| --- | --- | --- | --- | --- |
| 9 | `regresi-linear` | Regresi Linear | Garis lurus `y = w·x + b`, kuadrat terkecil, regresi linear berganda, `LinearRegression`, membaca koefisien | selesai |
| 10 | `penurunan-gradien` | Penurunan Gradien | Fungsi kerugian MSE, gradien, laju belajar, implementasi NumPy, konvergen/divergen. Kandidat visualisasi | selesai |
| 11 | `evaluasi-regresi` | Evaluasi Regresi | MAE, MSE, RMSE, R², residual, regresi polinomial, underfitting/overfitting, Ridge dan Lasso | selesai |
| 12 | `regresi-logistik` | Regresi Logistik | Sigmoid, probabilitas, threshold, decision boundary, `predict_proba` | selesai |
| 13 | `knn` | k-Nearest Neighbors | Jarak, memilih K, pentingnya scaling, voting | selesai |
| 14 | `decision-tree` | Decision Tree | Pertanyaan bercabang, Gini, kedalaman, overfitting, `export_text` | selesai |
| 15 | `evaluasi-klasifikasi` | Evaluasi Klasifikasi | Matriks kebingungan, akurasi, presisi, recall, F1, kurva ROC dan AUC, trade-off threshold | selesai |

### Modul 4: Model Lanjutan `(model-lanjut)`

| No | Slug | Judul | Isi | Status |
| --- | --- | --- | --- | --- |
| 16 | `ensemble` | Ensemble | Voting, bagging, random forest, boosting (AdaBoost, gradient boosting), stacking | selesai |
| 17 | `validasi-silang` | Validasi Silang dan Tuning | k-fold, stratified, `cross_val_score`, `GridSearchCV`, kebocoran saat tuning, rata-rata ± simpangan baku | selesai |
| 18 | `data-tidak-seimbang` | Data Tidak Seimbang | Jebakan akurasi, PR-AUC, `class_weight`, oversampling/undersampling, threshold berbasis biaya | selesai |
| 19 | `naive-bayes` | Naive Bayes | Teorema Bayes, asumsi independen, Gaussian/Multinomial, smoothing, kalibrasi probabilitas | selesai |
| 20 | `svm` | Support Vector Machine | Margin, support vector, soft margin dan `C`, hinge loss, kernel trick, `gamma`, scaling | selesai |

### Modul 5: Unsupervised Learning `(unsupervised)`

| No | Slug | Judul | Isi | Status |
| --- | --- | --- | --- | --- |
| 21 | `k-means` | K-Means Clustering | Centroid, iterasi assign–update, memilih K (elbow, silhouette), profil klaster | selesai |
| 22 | `clustering-lain` | Hierarchical dan DBSCAN | Dendrogram, DBSCAN dan noise, perbandingan dengan K-Means | selesai |
| 23 | `pca` | Reduksi Dimensi dengan PCA | Curse of dimensionality, varians yang dijelaskan, komponen utama, PCA sebelum model, t-SNE sekilas | selesai |

### Modul 6: Diagnosis Model `(diagnosis)`

| No | Slug | Judul | Isi | Status |
| --- | --- | --- | --- | --- |
| 24 | `seleksi-fitur` | Seleksi Fitur | Filter (variance threshold, korelasi, ANOVA F, mutual information), RFE, importance berbasis model, permutation importance | selesai |
| 25 | `bias-dan-variance` | Bias dan Varians | Baseline `Dummy*`, learning curve, validation curve, resep memperbaiki underfitting/overfitting | selesai |
| 26 | `analisis-error` | Analisis Error | Error slicing per subgrup, residual, memeriksa kebocoran, laporan error | selesai |
| 27 | `interpretasi-model` | Interpretasi Model | Koefisien, permutation importance, partial dependence, kalibrasi, threshold berbasis biaya, penjelasan per individu | selesai |

## Halaman pendukung (opsional)

| Jenis | Slug | Isi | Status |
| --- | --- | --- | --- |
| Pustaka | `pustaka/scikit-learn` | Pola `fit` / `predict` / `transform`, `random_state`, daftar estimator yang dipakai seri | belum |

## Visualisasi yang direncanakan

| Komponen | Untuk halaman | Isi | Status |
| --- | --- | --- | --- |
| Penurunan gradien | `penurunan-gradien` | Titik bergerak di kurva loss dan garis regresi yang berubah, dengan pilihan laju belajar | selesai (dipasang di `penurunan-gradien`) |
| Garis regresi dan residual | `regresi-linear` | Titik data, garis, dan residual tiap titik | belum |
| Decision boundary | `knn`, `regresi-logistik` | Bidang 2D berwarna menurut kelas | belum |
| PCA | `pca` | Titik 2D, sumbu komponen utama, proyeksi | belum |
| Iterasi K-Means | `k-means` | Centroid berpindah per iterasi | belum |
