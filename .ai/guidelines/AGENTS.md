# Stacklore: pedoman untuk agen

Berkas ini adalah sumber tunggal untuk `AGENTS.md` (Codex dan agen lain) dan `CLAUDE.md` (Claude Code); keduanya symlink ke `.ai/guidelines/AGENTS.md`. Semua path di sini ditulis dari root proyek.

## Tentang Stacklore

Situs belajar pemrograman dan computer science **berbahasa Indonesia** untuk pemula. Dibangun dengan Next.js, Fumadocs, MDX, Tailwind CSS v4, dan Motion. Cara menjalankan, perintah, dan struktur folder ada di `README.md`.

| Subjek | Folder | Status |
| --- | --- | --- |
| C++ (dasar pemrograman, struktur data, algoritma) | `content/docs/cpp/` | Tersedia |
| Machine Learning | `content/docs/machine-learning/` | Sedang ditulis |
| Deep Learning | `content/docs/deep-learning/` | Segera hadir |
| Natural Language Processing | `content/docs/nlp/` | Sedang ditulis |
| Kriptografi | `content/docs/kriptografi/` | Segera hadir |

Folder `Modul Machine Learning/` dan `Modul Deep Learning/` berisi bahan kuliah: acuan urutan topik, **bukan untuk disalin** (lihat `.ai/rules/sumber.md`).

## Prinsip

1. **Pembaca adalah pemula.** Setiap konsep dijelaskan dari yang sudah diketahui pembaca, memakai contoh konkret sebelum definisi formal.
2. **Tulis sendiri, sebut sumbernya.** Penjelasan ditulis ulang dengan kata-kata sendiri; setiap sumber dicatat di frontmatter `sumber` dan `.ai/rules/sources.md`.
3. **Pakai komponen yang sudah ada.** Semua UI disusun dari komponen di skill `stackalore-components`.
4. **Semua contoh bisa dijalankan dan sudah diuji** dengan `npm run check:contoh`.
5. **Konsisten.** Istilah mengikuti `.ai/rules/glossary.md`; warna mengikuti peran warna di skill `stackalore-components`.

## Rules

Aturan yang selalu berlaku saat mengerjakan bagiannya. Baca berkasnya sebelum mulai.

| Mengerjakan | Rule |
| --- | --- |
| Materi di `content/` | `.ai/rules/materi.md` |
| Istilah teknis dan istilah proyek | `.ai/rules/glossary.md` |
| Memakai, mengutip, atau menambah sumber | `.ai/rules/sumber.md` |
| Daftar semua sumber dan lisensinya | `.ai/rules/sources.md` |

## Skills

| Skill | Pakai saat |
| --- | --- |
| `stackalore-components` | **Wajib** sebelum membuat atau mengubah tampilan apa pun: JSX/TSX, komponen MDX, visualisasi, halaman, gaya. Berisi katalog semua komponen yang ada |
| `stackalore-informasi` | Menulis catatan penting, peringatan, error, info sampingan, atau tautan bacaan lanjutan di materi |
| `stackalore-source-code` | Menulis contoh kode C++/Python di materi, atau kode situs di `src/`, `scripts/`, `public/playground/` |
| `stackalore-tailwind` | Detail gaya Tailwind (dipanggil dari `stackalore-components`) |

## Alur kerja

### Menulis materi baru

1. Tentukan jenis halaman: materi utama, pendalaman, atau pustaka (`.ai/rules/materi.md`).
2. Kumpulkan sumber; catat di `.ai/rules/sources.md` dan, jika dikutip, di `src/lib/references.ts`.
3. Tulis materi. Kode memakai skill `stackalore-source-code`; catatan dan peringatan memakai skill `stackalore-informasi`; komponen memakai skill `stackalore-components`.
4. Daftarkan slug di `meta.json` modulnya.
5. Jalankan daftar periksa di bawah.

### Membuat atau mengubah tampilan

Ikuti skill `stackalore-components`. Komponen baru wajib didokumentasikan di `references/` skill itu pada commit yang sama.

## Daftar periksa sebelum selesai

Pekerjaan selesai jika **semua** perintah yang relevan berhasil:

| Mengubah | Jalankan |
| --- | --- |
| Materi dengan contoh kode | `npm run check:contoh -- <nama-berkas>` |
| Frontmatter, `meta.json`, atau `references.ts` | `npm run types:check` |
| Kode di `src/` | `npm run lint` dan `npm run types:check` |
| Logika di `src/lib/visualisasi/` | `npm test` |
| Apa pun yang tampil di halaman | `npm run build`, lalu lihat di `npm run dev` (mode terang **dan** gelap, desktop **dan** HP) |

Jika suatu perintah tidak bisa dijalankan (misalnya `g++` tidak terpasang), sebutkan langkah mana yang dilewati.

## Folder `.ai`

`.ai/` adalah satu-satunya tempat pedoman agen. Folder alat lain hanya berisi symlink ke sini:

```text
.ai/
├── guidelines/AGENTS.md        ← AGENTS.md, CLAUDE.md
├── rules/*.md                  ← .claude/rules/*.md
└── skills/<nama>/              ← .claude/skills/<nama>, .agents/skills/<nama>
    ├── SKILL.md
    └── references/             (opsional) rujukan yang dibuka dari SKILL.md
```

- Ubah berkas di `.ai/`, jangan di folder symlink. Setelah menambah, mengganti nama, atau menghapus skill atau rule, jalankan `npm run ai:link`.
- `.codex/rules/stackalore.rules` adalah kebijakan perintah shell Codex, bukan instruksi; berkas asli, bukan symlink.
- Setiap aturan hanya ditulis di **satu** berkas; berkas lain menautkannya. Link antarberkas `.ai` memakai path dari root (`/.ai/rules/materi.md`), kecuali link dari `SKILL.md` ke `references/` miliknya sendiri.
- Jika kode berubah (komponen, props, skrip baru), perbarui berkas `.ai` yang membahasnya di commit yang sama. Jika `.ai` bertentangan dengan kode, **kode yang benar**.
