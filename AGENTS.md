# AGENTS.md — Dimensi Cerdas

## Arsitektur
- `public/` — situs statis yang dipublikasikan apa adanya (tanpa langkah build). `index.html` berisi kerangka dan CSS utama, `revision.css` gaya tambahan, `app.js` seluruh logika UI (navigasi hash, form Polya 8 kolom, Hasil Belajar, pembahasan), `content.js` materi + 20 soal (dipakai juga oleh server), `sim.js` simulasi 3D/AR, `assets/` model GLB dan foto.
- `netlify/server/index.mjs` — Netlify Server (handler `(request) => Response`) untuk `/api/*`: `GET/POST /session`, `GET /results`, `POST /attempt`, `PUT /attempt/:id` (simpan draf / `submit: true` langsung menilai), `POST /attempt/:id/grade`, `GET /rubric`, `GET/POST /reflection`. Sesi = cookie HttpOnly acak; yang disimpan hanya hash SHA-256-nya.
- `netlify/server/grading.mjs` — penilai Polya deterministik: normalisasi teks (angka ribuan, ≤/≥, operator), skor 0–4 per indikator sesuai rubrik pengguna (teks rubrik di `RUBRIC`, jangan diubah), deteksi jawaban kosong/tidak relevan/menyalin soal, dan tanda "perlu pemeriksaan".
- `netlify/server/answer-keys.mjs` — kunci jawaban & pembahasan khusus untuk ke-20 soal. Dalam pola: `V` = variabel satu huruf, `#n#` = bilangan n persis.
- `netlify/database/migrations/` — tabel `dc_learners`, `dc_attempts` (`answers` jsonb, `review` jsonb), `dc_reflections`. Migrasi yang sudah ada tidak boleh diubah; tambahkan migrasi baru bila skema berubah.

## Konvensi & keputusan
- Materi, isi 20 soal, desain, AR, dan navigasi tidak boleh diubah tanpa permintaan eksplisit. Jika teks soal di `content.js` berubah, perbarui kuncinya di `answer-keys.mjs`.
- Kunci jawaban hanya dikirim untuk attempt yang sudah dikumpulkan (`present()` di server).
- `review` berformat `version: 2`; `GET /results` otomatis menilai attempt terkumpul yang belum punya nilai lengkap. Hasil lama tidak dihapus; setiap pengumpulan adalah baris baru, dan Hasil Belajar menampilkan pengumpulan terakhir per bagian.
- Lima nilai (Materi A–D, Evaluasi Akhir) selalu terpisah; bagian tanpa pengumpulan ditampilkan "Belum dikerjakan".
- Saat mengubah pola kunci, uji dengan jawaban contoh benar (harus 16), kosong/asal (0), dan salah konsep.
