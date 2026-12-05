---
paths:
  - "content/**"
---

# Aturan membuat materi

Berlaku untuk semua berkas `.mdx` di `content/docs/`. Contoh terbaik yang sudah ada: `content/docs/cpp/(alur-program)/percabangan.mdx` dan `content/docs/cpp/(struktur-data)/stack.mdx`. Baca salah satunya sebelum menulis materi pertamamu.

## Jenis halaman

| Jenis | Lokasi | Kapan dipakai | Ciri wajib |
| --- | --- | --- | --- |
| **Materi utama** | `content/docs/<subjek>/(<modul>)/<slug>.mdx` | Topik yang harus dipelajari berurutan | Bernomor otomatis, ikut navigasi sebelumnya/berikutnya, diakhiri `## Rangkuman` dan `## Latihan` |
| **Pendalaman** | `content/docs/<subjek>/pendalaman/<slug>.mdx` | Penjelasan lanjutan yang terlalu panjang untuk materi utama (pointer, call stack, buffer) | `<BackToLesson>` di awal dan akhir halaman. Tanpa Latihan |
| **Pustaka** | `content/docs/<subjek>/pustaka/<slug>.mdx` | Referensi satu pustaka atau fungsi (`getline`, `<cmath>`, NumPy) | `<BackToLesson>` di awal dan akhir. Berbentuk referensi: cara memakai, jebakan, perbandingan |
| **Pengantar subjek** | `content/docs/<subjek>/index.mdx` | Halaman pertama subjek | Gambaran seri, `<LessonList subject="<subjek>" />` |

- Nama folder modul ditulis dalam kurung, misalnya `(regresi)/`, supaya tidak masuk URL. Materi utama **selalu** di folder modul berkurung; subfolder biasa dianggap bacaan tambahan oleh `src/lib/docs-tree.ts`.
- Slug memakai bahasa Indonesia, huruf kecil, dipisah tanda hubung: `operator-perbandingan-dan-logika`.
- Setiap halaman baru didaftarkan di `meta.json` modulnya. Modul baru didaftarkan di `meta.json` subjek. Ikon memakai nama [Lucide](https://lucide.dev/icons).

## Frontmatter

```yaml
---
title: Percabangan                      # singkat, istilah dari glossary
description: Membuat program yang memilih jalur dengan if, else if, else, dan switch.   # satu kalimat, isi halaman
sumber:                                  # wajib jika ada sumber yang dirujuk; aturannya di rules/sumber.md
  - ref: cppreference
    judul: if statement
    url: https://en.cppreference.com/w/cpp/language/if
---
```

## Susunan materi utama

1. **Pembuka tanpa judul** atau `## <masalah yang ingin dipecahkan>`: hubungkan dengan materi sebelumnya (beri tautan), lalu tunjukkan masalah yang membuat konsep ini dibutuhkan.
2. **Konsep satu per satu**, masing-masing di bawah `##`. Urutan di tiap bagian: contoh konkret → kode → penjelasan apa yang terjadi → tabel perbandingan C++/Python jika berbeda.
3. **Visualisasi** (jika konsepnya berupa proses): tepat setelah penjelasan atau tabel trace-nya. Lihat [`../components/visualisasi.md`](/.ai/skills/stackalore-components/references/visualisasi.md).
4. **Jebakan dan kesalahan umum.** Ada dua bentuk:
   - **Jebakan kecil** (cukup satu kalimat dan kode sebaris): `<Callout type="warning">` di bagian konsepnya, berisi akibat dan perbaikannya.
   - **Kesalahan besar** (butuh blok kode): satu `###` berisi kode yang salah (ditandai `// ✗` / `# ✗`), akibatnya, dan perbaikannya. Jika halaman punya **3 atau lebih**, kumpulkan `###` itu di `## Kesalahan yang sering terjadi` tepat sebelum Rangkuman. Jebakan kecil tetap di bagian konsepnya dan tidak ikut dihitung.
5. **`## Rangkuman`**: daftar poin. Satu poin = satu hal yang harus diingat pembaca. Istilah kunci ditebalkan.
6. **`## Latihan`**: lihat bagian [Latihan](#latihan).

## Gaya bahasa

- Bahasa Indonesia baku tetapi santai. Sapa pembaca dengan **kamu**; penulis dan pembaca bersama-sama memakai **kita**.
- Kalimat pendek. Satu paragraf = satu gagasan, paling banyak 4 kalimat.
- Istilah kunci ditebalkan saat **pertama kali** muncul, diikuti istilah Inggrisnya dalam huruf miring: `**simpul** (_vertex_)`. Padanan istilah mengikuti [`glossary.md`](glossary.md); istilah baru ditambahkan ke glossary.
- Istilah Inggris yang tidak diterjemahkan ditulis miring jika bukan nama kode: _undefined behavior_, _vibe coding_.
- Nama kode, nama fungsi, nilai, dan nama berkas ditulis dalam `backtick`.
- Angka, simbol, dan contoh data memakai konteks yang dekat dengan pembaca Indonesia: nilai ujian, nama `budi`/`dina`, harga dalam rupiah.
- Tulis ulang dengan kata-kata sendiri. Teks dari sumber luar tidak disalin; lihat [`sumber.md`](sumber.md).

## Kode

Setiap contoh kode ditulis berpasangan **C++ dan Python**. Aturan lengkapnya (tab, tombol Jalankan, `input`, `check`, `run`) ada di skill `stackalore-source-code`.

Keputusan per subjek:

| Subjek | Bahasa contoh |
| --- | --- |
| C++ | C++ dan Python berpasangan. Contoh `try`/`catch` C++ diberi `run="none"` karena Playground dan `check:contoh` mengompilasi dengan `-fno-exceptions`; itu mematikan tombol Jalankan untuk seluruh pasangan tab, jadi versi Python yang perlu dijalankan ditulis lagi sebagai blok `python run="python"` tersendiri |
| Machine Learning, NLP | Python saja (NumPy, pandas, scikit-learn). Lihat bagian "Contoh Python saja" di skill `stackalore-source-code` |
| Deep Learning | Belum diputuskan |

Seri Machine Learning dibuka dengan materi "Python untuk ML" (comprehension, `enumerate`, `zip`, `lambda`, NumPy, pandas). Seri C++ tetap memuat berkas, exception, class, modul, dan pengujian dalam kedua bahasa.

## Catatan, peringatan, dan bacaan lanjutan

Ikuti skill `stackalore-informasi` untuk memilih antara `<Callout>`, `<DeepDive>`, `<Term>`, dan teks biasa.

## Gambar dan diagram

- Utamakan komponen yang sudah ada: `<Flowchart>`, `<Pipeline>`, `<MemoryBoxes>`, tabel Markdown, atau visualisasi. Lihat [`../components/mdx.md`](/.ai/skills/stackalore-components/references/mdx.md).
- Gambar diletakkan di samping berkas MDX dan dipanggil dengan path relatif: `![Grafik loss menurun](./loss.png)`. Teks alternatif menjelaskan isi gambar, bukan "gambar 1".
- Gambar buatan sendiri dilisensikan CC BY-SA 4.0 bersama materi. Gambar dari sumber luar hanya boleh dipakai jika lisensinya bisa diadaptasi (lihat [`sumber.md`](sumber.md)), dan sumbernya dicatat.

## Latihan

Setiap materi utama diakhiri `## Latihan` berisi **10 soal**:

| Subjudul | Jumlah | `level` |
| --- | --- | --- |
| `### Mudah` | 3 | `mudah` |
| `### Menengah` | 4 | `menengah` |
| `### Sulit` | 3 | `sulit` |

- Buka bagian Latihan dengan satu paragraf pengantar: minta pembaca mencoba sendiri dulu, dan sebutkan batas konsep yang dipakai.
- Soal hanya memakai konsep dari materi itu dan materi **sebelumnya**.
- Format setiap soal:

  ```mdx
  <Soal no={1} level="mudah" judul="Positif, negatif, atau nol">
    Pernyataan soal. Sebutkan format input dan output.

    | Input | Output |
    | --- | --- |
    | `15` | `Positif` |

    <Petunjuk>
      Arah berpikir, bukan jawaban.
    </Petunjuk>

    <Pembahasan>
      Alasan solusinya, lalu kode C++ dan Python lengkap.
    </Pembahasan>
  </Soal>
  ```

- `no` berurutan 1–10 di seluruh halaman. `<Petunjuk>` opsional, `<Pembahasan>` wajib.
- Kode di `<Pembahasan>` adalah program utuh yang lolos `npm run check:contoh`, dengan `input` dari contoh input soal (`npm run check:contoh -- --fill-soal` bisa mengisinya). Pengecualian: soal tebak output, trace, atau konsep boleh dibahas dengan jejak langkah atau tabel tanpa program.

## Selesai jika

- Semua bagian wajib untuk jenis halamannya ada.
- Setiap istilah kunci ada di glossary, dan setiap sumber ada di `sumber` frontmatter dan [`sources.md`](sources.md).
- Daftar periksa di [`.ai/guidelines/AGENTS.md`](/.ai/guidelines/AGENTS.md#daftar-periksa-sebelum-selesai) lolos.
