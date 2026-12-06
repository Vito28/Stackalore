---
paths:
  - "content/**"
  - "src/lib/references.ts"
---

# Aturan memakai sumber

Materi Stacklore boleh bersumber dari situs, dokumentasi resmi, buku, makalah, dan modul kuliah. Semua sumber dicatat di **satu** berkas: [`sources.md`](sources.md).

## Tiga tempat sumber dicatat

| Tempat | Isi | Kapan diisi |
| --- | --- | --- |
| [`sources.md`](sources.md) | Daftar lengkap semua sumber: terdaftar, kandidat, dan modul internal, beserta lisensi dan kegunaannya | **Setiap kali** sebuah sumber dipakai atau dipertimbangkan |
| `src/lib/references.ts` | Data sumber yang dikutip di halaman (judul, penulis, URL, lisensi). Dipakai build dan halaman `/lisensi` | Sebelum sumber dicantumkan di frontmatter halaman |
| Frontmatter `sumber` di halaman MDX | Sumber yang dirujuk halaman itu, sampai ke bab atau halaman spesifik. Ditampilkan di halaman `/lisensi`; kotak "Atribusi" di bawah halaman hanya muncul untuk sumber `diadaptasi` | Di setiap halaman yang merujuk sumber |

Ketiganya harus selaras: kunci `ref` di frontmatter ada di `references.ts`, dan setiap entri `references.ts` ada di `sources.md` dengan kunci yang sama.

## Rujukan atau diadaptasi

| `jenis` | Artinya | Syarat |
| --- | --- | --- |
| `rujukan` (bawaan) | Sumber dibaca untuk memahami topik, lalu penjelasan ditulis sendiri | Lisensi apa pun |
| `diadaptasi` | Sebagian teks, struktur penjelasan, contoh, atau gambar diambil lalu diubah | Lisensi harus `adaptable: true` di `references.ts` (CC BY, CC BY-SA, PSF, MIT, MIT-0, BSD-3-Clause). Wajib mengisi `perubahan` |

Build otomatis gagal jika `ref` tidak dikenal, `perubahan` kosong pada sumber `diadaptasi`, atau sumber berlisensi NonCommercial/GFDL/hak cipta penuh ditandai `diadaptasi`.

```yaml
sumber:
  - ref: cppreference          # kunci di src/lib/references.ts
    judul: "std::getline"      # bab/halaman spesifik
    url: https://en.cppreference.com/w/cpp/string/basic_string/getline
  - ref: d2l                   # contoh: d2l masih kandidat, daftarkan dulu sebelum dipakai
    judul: "3.1 Linear Regression"
    jenis: diadaptasi
    perubahan: "Contoh harga rumah diganti data nilai ujian, notasi disederhanakan, kode MXNet diganti NumPy."
```

## Aturan menulis dari sumber

1. **Baca, tutup, tulis.** Pahami sumbernya, tutup, lalu jelaskan dengan susunan dan contoh sendiri. Jangan menerjemahkan paragraf per paragraf.
2. **Kutipan langsung** hanya untuk definisi resmi atau kalimat yang memang perlu persis (misalnya isi standar), maksimal 1–2 kalimat, diberi tanda kutip dan sumbernya disebut di teks.
3. **Fakta teknis dicek ke sumber primer**: dokumentasi resmi (cppreference, docs.python.org, dokumentasi NumPy/scikit-learn/PyTorch), standar (NIST FIPS, RFC), atau buku teks. Blog dan forum hanya untuk ide penjelasan, bukan untuk fakta.
4. **Rumus, nilai, dan hasil eksperimen** yang diambil dari buku atau makalah dicek ulang. Contoh angka sebaiknya dihitung ulang dengan kode sendiri.
5. **Kode contoh ditulis sendiri.** Kode dari sumber berlisensi MIT/BSD/MIT-0 boleh diadaptasi, catat sebagai `diadaptasi`. Kode dari sumber tanpa lisensi terbuka tidak boleh disalin.
6. **Gambar dari sumber luar** mengikuti aturan yang sama dengan teks: hanya dari lisensi yang bisa diadaptasi, dan dicatat. Jika ragu, gambar ulang sendiri dengan komponen yang ada.

## Modul kuliah internal

Folder `Modul Machine Learning/` dan `Modul Deep Learning/` berisi bahan kuliah dosen. Hak ciptanya milik penyusunnya dan tidak berlisensi terbuka.

- Pakai sebagai **acuan silabus**: urutan topik, cakupan, tingkat kedalaman, dan istilah yang dipakai di kelas.
- Isi slide, contoh, gambar, dan soal **tidak disalin**. Tulis materi sendiri dengan sumber terbuka di [`sources.md`](sources.md).
- Modul internal tidak dicantumkan di frontmatter `sumber` sampai ada izin tertulis dari penyusunnya. Jika izin diberikan, catat di `sources.md` dan tambahkan entri lisensi non-adaptable di `references.ts`.

## Menambah sumber baru

1. Cari halaman lisensi sumbernya sendiri (bukan dari ingatan atau blog lain). Catat URL halaman lisensi itu.
2. Tambahkan baris di [`sources.md`](sources.md) pada tabel subjeknya: kunci, judul, penulis, edisi/tahun, URL, lisensi, status, dan kegunaan.
3. Jika akan dikutip di halaman, tambahkan entri ke `references` di `src/lib/references.ts` dengan kunci yang sama. Buku dan makalah tanpa lisensi terbuka memakai lisensi `'Hak cipta'` (hanya bisa `rujukan`). Jika lisensinya belum ada di `licenses`, tambahkan dulu dan tentukan `adaptable` (hanya `true` jika kompatibel dengan CC BY-SA 4.0).
4. Ubah status di `sources.md` menjadi `terdaftar`.
5. Jalankan `npm run types:check`.

## Selesai jika

- Setiap `ref` di frontmatter ada di `references.ts` dan `sources.md`.
- Setiap sumber `diadaptasi` berlisensi adaptable dan punya `perubahan`.
- Lisensi setiap sumber baru sudah dicek dari halaman resminya, dan URL-nya tercatat di `sources.md`.
