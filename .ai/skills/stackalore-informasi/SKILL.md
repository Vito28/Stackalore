---
name: stackalore-informasi
description: Memilih cara menyampaikan informasi di materi Stacklore — Callout (catatan, info, peringatan, error), DeepDive, Term, Petunjuk, atau teks biasa. Pakai saat menulis definisi, ringkasan, tips, jebakan, kesalahan umum, atau tautan ke bacaan lanjutan.
---

# Menyampaikan informasi

Pembaca pemula hanya bisa menangkap sedikit kotak berwarna sebelum semuanya terasa sama penting. Karena itu setiap informasi diberi **wadah yang sesuai bobotnya**, dan wadah berwarna dipakai hemat.

## Langkah

### 1. Tentukan bobot informasinya

| Informasinya… | Wadah |
| --- | --- |
| Bagian dari alur penjelasan utama | **Teks biasa.** Paragraf, daftar, atau tabel |
| Ringkasan, definisi, aturan praktis, atau tips yang layak diingat | `<Callout>` tanpa `type` |
| Info tambahan yang menarik, tetapi boleh dilewati (variasi, alasan, "kenapa begitu", perbedaan kecil C++/Python) | `<Callout type="info">` |
| Jebakan yang membuat kode **salah diam-diam** atau hasil tak terduga (indeks dari 0, urutan kondisi, `pop` tidak mengembalikan nilai, salinan dangkal di Python) | `<Callout type="warning">` |
| Kesalahan yang membuat program **gagal**: tidak terkompilasi, crash, perulangan tanpa akhir, data rusak | `<Callout type="error">` |
| Penjelasan panjang (lebih dari ±1 layar) di luar fokus materi | Halaman `pendalaman/` atau `pustaka/` + `<DeepDive>` |
| Satu istilah dalam kalimat yang punya halaman pendalaman | `<Term>` |
| Bantuan untuk soal latihan | `<Petunjuk>` di dalam `<Soal>` |
| Banyak kesalahan umum sekaligus | Bagian `## Kesalahan yang sering terjadi` dengan `###` per kesalahan, bukan deretan Callout |

Jika ragu antara dua wadah, pilih yang **lebih ringan**. Hanya keempat bentuk Callout di atas yang dipakai (tanpa `type`, `info`, `warning`, `error`).

### 2. Tulis Callout

```mdx
<Callout type="warning" title="Indeks dimulai dari 0">
  Elemen pertama ada di `data[0]`, dan elemen terakhir di `data[n - 1]`. Mengakses `data[n]` di C++ adalah _undefined behavior_; di Python menjadi `IndexError`.
</Callout>
```

- **`title` wajib**, berupa intinya, bukan kategorinya. "Indeks dimulai dari 0", bukan "Peringatan" atau "Catatan". Judul generik hanya untuk Callout tanpa `type` yang memang meringkas: "Ringkasan", "Definisi", "Aturan praktis".
- **Isi 1–3 kalimat.** Kalimat pertama menyebut apa yang terjadi; berikutnya kenapa atau apa yang harus dilakukan. Lebih panjang dari itu → jadikan bagian `##` atau halaman pendalaman.
- Untuk `warning` dan `error`, sertakan **perbaikannya**, bukan hanya larangannya.
- Kode di dalam Callout cukup `inline`. Jika butuh blok kode, informasi itu layak menjadi bagian sendiri.
- Callout tidak diletakkan bertumpuk; selalu ada teks biasa di antara dua Callout.

### 3. Tulis DeepDive dan Term

```mdx
<DeepDive href="/docs/cpp/pendalaman/buffer#newline-tertinggal" title="Kenapa \n tertinggal?">
  Apa yang terjadi di buffer input saat `cin >>` bertemu `getline`.
</DeepDive>
```

- Letakkan `<DeepDive>` tepat setelah paragraf yang memicu rasa ingin tahu itu.
- Isinya satu kalimat yang menjanjikan apa yang akan didapat pembaca.
- `kind="pustaka"` untuk halaman di `pustaka/`; `label` untuk mengganti "Pustaka C++" (misalnya "Pustaka Python").
- `<Term>` hanya untuk kemunculan **pertama** istilah itu di halaman.

### 4. Periksa takarannya

Hitung wadah berwarna di halaman yang kamu ubah:

- Callout `warning` + `error`: paling banyak sekitar satu per bagian `##`. Lebih dari itu biasanya berarti ada bagian "Kesalahan yang sering terjadi" yang belum dibuat.
- Tidak ada Callout yang isinya mengulang kalimat tepat di atasnya.
- Pesan di dalam Callout tetap masuk akal jika dibaca terpisah dari paragraf di sekitarnya.

**Selesai jika:** setiap Callout punya judul spesifik, isinya paling banyak 3 kalimat, jenisnya sesuai tabel di langkah 1, dan takaran di langkah 4 terpenuhi.

## Contoh dari materi

| Jenis | Judul nyata di `content/` |
| --- | --- |
| Tanpa `type` | "Ringkasan", "Definisi", "Tulis kasus dasar lebih dulu", "Jika ragu, pakai kurung" |
| `info` | "Big-O bukan segalanya", "struct atau class di C++?", "Petunjuk tipe di Python" |
| `warning` | "Urutan kondisi penting", "pop di C++ tidak mengembalikan nilai", "Data harus terurut untuk pencarian biner" |
| `error` | "Perulangan tanpa akhir", "Jebakan: ^ bukan pangkat", "Kesalahan paling klasik" |
