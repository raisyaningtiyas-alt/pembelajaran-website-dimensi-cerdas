# Dimensi Cerdas

Media pembelajaran matematika interaktif kelas VIII SMP/MTs untuk persamaan dan pertidaksamaan linier satu variabel (PLSV & PtLSV): empat materi (A–D), simulasi 3D/AR, latihan per materi (3 soal), Evaluasi Akhir (8 soal), Hasil Belajar, dan Refleksi.

## Penilaian otomatis

- Saat siswa menekan **Kumpulkan Jawaban**, jawaban langsung dinilai di server dengan rubrik Polya 0–4 untuk empat indikator (Memahami Masalah, Merencanakan Penyelesaian, Melaksanakan Rencana, Memeriksa Kembali). Skor maksimal per soal 16.
- Lima nilai dihitung terpisah: Materi A, B, C, D = skor / 48 × 100; Evaluasi Akhir = skor / 128 × 100. Nilai-nilai ini tidak pernah digabung.
- Setiap soal punya kunci jawaban sendiri (data yang diketahui, model yang diterima termasuk cara alternatif, langkah kunci, miskonsepsi umum, pemeriksaan, dan kesimpulan) serta pembahasan langkah demi langkah. Kunci dan pembahasan baru dikirim ke browser setelah jawaban dikumpulkan.
- Jawaban yang tidak cocok dengan pola kunci tetapi tampak serius ditandai **perlu pemeriksaan guru**.

## Teknologi

- Frontend statis (HTML/CSS/JS modul) di `public/`, model-viewer + three.js untuk 3D/AR.
- Netlify Server (`netlify/server/index.mjs`) melayani `/api/*`.
- Netlify Database (Postgres) melalui `@netlify/database`; migrasi SQL di `netlify/database/migrations/`.

## Menjalankan secara lokal

```bash
npm install
netlify dev
```

Buka alamat yang ditampilkan Netlify CLI. Netlify Database diemulasikan secara lokal oleh `netlify dev`.
