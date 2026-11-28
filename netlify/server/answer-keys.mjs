// Answer keys and worked solutions for the 20 questions (12 latihan + 8 evaluasi).
// Patterns run on text produced by norm() in grading.mjs: lowercase, thousand separators
// removed ("Rp24.000" → "24000"), ≤/≥ unified, spaces around operators removed.
// In patterns: V = any single-letter variable (x, n, b, s, …), #n# = the exact number n.

const VAR = '(?<![a-z])[a-z](?![a-z])'
const num = v => `(?<![\\d.,])${String(v).replace('.', '[.,]')}(?!\\d|[.,]\\d)`
// V right after a digit (4V, -2V) is a coefficient form; anywhere else (V=5, x≥…) it must
// stand alone so that "3x = 24000" is not mistaken for "x = 24000".
const STRICT = '(?<![a-z\\d.])[a-z](?![a-z])'
const R = s => new RegExp(s.replace(/(^|[^\d])V/g, (_, p) => p + STRICT).replace(/V/g, VAR).replace(/#([\d.]+)#/g, (_, v) => num(v)), 'u')
// "n memenuhi" without a negation (tidak/bukan/salah/belum) or another number in between.
const ok = (n, words = 'memenuhi|benar|termasuk|boleh|aman|bisa') => `#${n}#(?:(?!tidak|bukan|salah|belum)[^.\\n]){0,30}?(${words})`
const okTight = (n, words) => `#${n}#(?:(?!tidak|bukan|salah|belum|\\d)[^.\\n]){0,12}?(${words})`
const r = (strs, ...vals) => R(String.raw(strs, ...vals))
const role = (word, v) => r`${word}(nya)?\s*(dari\s*)?(variabel\s*)?([a-z]\s*)?(adalah|merupakan|yaitu|ialah|:|=|sebesar|bernilai)?\s*#${v}#|#${v}#\s*(adalah|merupakan|sebagai|=|:|yaitu)?\s*(sebuah\s*|suatu\s*)?${word}`
const set = (...n) => new RegExp(`(?<![\\d.,])(?<!\\d\\s*[,;]\\s*)${n.join('\\s*[,;]\\s*')}(?!\\d|[.,]\\d|\\s*[,;]\\s*\\d)`)
const SOLVE = ['melakukan operasi yang sama pada kedua ruas (mengurangi lalu membagi)', /kurang|bagi|operasi|kedua ruas|ruas|isolasi|pindah|setara|seimbang/]
const CIRI = /pangkat\s*(satu|1)|berpangkat\s*(satu|1)|satu (jenis )?variabel|1 variabel/
const PLSV = /plsv|persamaan linie?a?r satu variabel/
const ASK_HP = ['himpunan penyelesaian', /himpunan|hp|penyelesaian/]

export const keys = {
  // ───────────────────────── MATERI A ─────────────────────────
  a1: {
    known: [['persamaan 4x + 3 = 19', r`4V\+#3#=#19#`]],
    asked: [['variabel', /variabel/], ['koefisien', /koefisien/], ['konstanta', /konstanta/], ['ciri PLSV', /ciri|plsv|persamaan linie?a?r/]],
    variable: null,
    strategy: ['mengidentifikasi setiap unsur lalu mencocokkan dengan ciri PLSV', /identifikasi|kenali|mengenali|tentukan|menentukan|memilah|pilah|unsur|periksa|cek|ciri|amati|bandingkan|cocok/],
    model: ['4x + 3 = 19', [r`4V\+#3#=#19#`, r`#19#=4V\+#3#`]],
    modelWrong: [],
    steps: [['konstanta 3 (ruas kiri) dan 19 (ruas kanan)', role('konstanta', 3)], ['satu variabel berpangkat satu', CIRI], ['memuat tanda sama dengan (=)', /tanda\s*(sama dengan|=)|sama dengan|ada =|"="/]],
    result: [['variabel x', /variabel(nya)?\s*(adalah|yaitu|ialah|:|=)?\s*x(?![a-z])|(?<![a-z])x\s*(adalah|merupakan|sebagai|=|:)?\s*(sebuah\s*|suatu\s*)?variabel/], ['koefisien x adalah 4', role('koefisien', 4)]],
    wrong: [[r`koefisien(nya)?\s*(x\s*)?(adalah|:|=|yaitu)?\s*(#3#|#19#)`, 'Koefisien ditulis 3 atau 19. Koefisien adalah bilangan yang dikalikan dengan variabel, yaitu 4.'], [r`konstanta(nya)?\s*(adalah|:|=|yaitu)?\s*#4#`, 'Bilangan 4 adalah koefisien x, bukan konstanta.'], [r`variabel(nya)?\s*(adalah|:|=|yaitu)?\s*(#4#|#3#|#19#)`, 'Variabel adalah huruf x, bukan bilangan.']],
    check: [['memeriksa ciri PLSV kembali (tanda =, satu variabel, pangkat satu)', [CIRI, /tanda/]], ['menguji persamaan, misalnya x = 4 memberi 4(4) + 3 = 19', [r`4\(#4#\)\+#3#`, r`#16#\+#3#`, r`V=#4#`, r`#19#=#19#`]]],
    conclusion: ['4x + 3 = 19 adalah PLSV dengan variabel x, koefisien 4, konstanta 3', [PLSV]],
    context: /koefisien|variabel|konstanta|pangkat/,
    answer: 'Variabel: x. Koefisien x: 4. Konstanta: 3 (ruas kiri) dan 19 (ruas kanan). 4x + 3 = 19 adalah PLSV karena memuat tanda "=", hanya satu variabel (x), dan pangkat x adalah satu. (Penyelesaiannya x = 4.)',
    solution: [
      'Diketahui persamaan 4x + 3 = 19. Ditanyakan variabel, koefisien, konstanta, dan alasan persamaan itu termasuk PLSV.',
      'Rencana: kenali setiap suku. Huruf yang mewakili bilangan yang belum diketahui adalah variabel, bilangan yang menempel/dikalikan dengan variabel adalah koefisien, dan bilangan tanpa variabel adalah konstanta. Setelah itu cocokkan dengan tiga ciri PLSV: ada tanda "=", satu jenis variabel, dan pangkat variabel satu.',
      'Pada suku 4x: variabelnya x dan koefisiennya 4. Suku 3 di ruas kiri dan 19 di ruas kanan tidak memuat variabel, jadi keduanya konstanta. Ciri: ada tanda "=", hanya ada variabel x, dan x berpangkat 1 (bukan x²). Jadi semua ciri PLSV terpenuhi.',
      'Periksa: jika x = 4, maka 4(4) + 3 = 16 + 3 = 19, ruas kiri sama dengan ruas kanan, sehingga persamaan memang dapat diselesaikan untuk satu nilai x. Kesimpulan: variabel x, koefisien 4, konstanta 3 dan 19, dan 4x + 3 = 19 adalah PLSV.'
    ]
  },
  a2: {
    known: [['dua kali suatu bilangan', [/(dua|2)\s*kali/, r`2V`]], ['ditambah 5', [r`tambah\w*\s*#5#`, r`\+#5#`]], ['hasilnya sama dengan 17', r`#17#`]],
    asked: [['model matematika', /model|persamaan/], ['nilai bilangan tersebut', /bilangan|nilai|berapa/]],
    variable: ['memisalkan bilangan yang dicari dengan variabel (misalnya x)', /bilangan/],
    strategy: SOLVE,
    model: ['2x + 5 = 17', [r`2V\+#5#=#17#`, r`#17#=2V\+#5#`, r`#5#\+2V=#17#`]],
    modelWrong: [[r`(?<![\d.])V\+#5#=#17#`, 'Model x + 5 = 17 belum memuat "dua kali" bilangan; seharusnya 2x + 5 = 17.'], [r`2\(V\+#5#\)=#17#`, 'Model 2(x + 5) = 17 berarti bilangan ditambah 5 dahulu baru dikali dua; seharusnya 2x + 5 = 17.']],
    steps: [['mengurangi kedua ruas dengan 5 sehingga 2x = 12', [r`2V=#12#`, r`#17#-#5#`]], ['membagi kedua ruas dengan 2', [r`#12#/2`, r`2V/2`, r`V=#12#/2`]]],
    result: [['x = 6', [r`V=#6#`, r`bilangan[^.\n]{0,25}?#6#`]]],
    wrong: [[r`V=#11#`, 'Hasil x = 11 keliru; 17 − 5 = 12, lalu 12 : 2 = 6.'], [r`V=#24#`, 'Kedua ruas harus dibagi 2, bukan dikali 2.'], [r`V=#11#|2V=#22#|V=#22#`, 'Bilangan 5 harus dikurangkan dari kedua ruas, bukan ditambahkan.']],
    check: [['substitusi x = 6: 2(6) + 5 = 12 + 5 = 17', [r`2\(#6#\)\+#5#`, r`2\*#6#\+#5#`, r`#12#\+#5#=#17#`, r`#17#=#17#`]]],
    conclusion: ['bilangan tersebut adalah 6 (model 2x + 5 = 17)', [r`V=#6#`, r`bilangan[^.\n]{0,30}?#6#`, r`adalah #6#`]],
    context: /bilangan|model/,
    answer: 'Model: 2x + 5 = 17 dengan x = bilangan yang dicari. Bilangan tersebut adalah 6.',
    solution: [
      'Diketahui: dua kali suatu bilangan, lalu ditambah 5, hasilnya 17. Ditanyakan: model matematika dan nilai bilangan tersebut.',
      'Misalkan x adalah bilangan yang dicari. "Dua kali suatu bilangan" = 2x, "ditambah 5" = + 5, "sama dengan 17" = = 17. Model: 2x + 5 = 17. Strategi: kurangi kedua ruas dengan 5, lalu bagi kedua ruas dengan 2.',
      '2x + 5 − 5 = 17 − 5 → 2x = 12. Bagi kedua ruas dengan 2: 2x : 2 = 12 : 2 → x = 6.',
      'Periksa ke persamaan semula: 2(6) + 5 = 12 + 5 = 17 (benar, ruas kiri = ruas kanan). Kesimpulan: bilangan tersebut adalah 6.'
    ]
  },
  a3: {
    known: [['3 kotak berisi pensil sama banyak', /(3|tiga)\s*kotak/], ['2 pensil lepas', [/(2|dua)\s*pensil/, /lepas/]], ['jumlah seluruhnya 17 pensil', r`#17#`]],
    asked: [['model matematika', /model|persamaan/], ['unsur PLSV', /unsur|variabel|koefisien|konstanta|plsv/], ['kesesuaian model / banyak pensil per kotak', /sesuai|periksa|banyak pensil|isi|tiap kotak|setiap kotak|per kotak|satu kotak/]],
    variable: ['x = banyak pensil dalam satu kotak', /pensil|isi/],
    strategy: ['menyusun model dari kalimat soal, mengidentifikasi unsur, lalu menyelesaikan dan memeriksa', /model|unsur|identifikasi|kurang|bagi|substitusi|periksa|operasi|ruas/],
    model: ['3x + 2 = 17', [r`3V\+#2#=#17#`, r`#17#=3V\+#2#`, r`#2#\+3V=#17#`]],
    modelWrong: [[r`2V\+#3#=#17#`, 'Koefisien dan konstanta tertukar: banyak kotak (3) adalah koefisien, pensil lepas (2) adalah konstanta.'], [r`(?<![\d.])V\+#2#=#17#`, 'Model belum memuat banyak kotak (3).'], [r`3V=#17#`, 'Model belum memuat 2 pensil lepas.']],
    steps: [['koefisien 3 dan konstanta 2 (serta 17)', [role('koefisien', 3), role('konstanta', 2)]], ['mengurangi kedua ruas dengan 2: 3x = 15', [r`3V=#15#`, r`#17#-#2#`]]],
    result: [['x = 5 pensil per kotak', [r`V=#5#`, r`#5#\s*pensil`]]],
    wrong: [[r`V=#6#|V=#19#/3|V=#6[.,]33`, 'Bilangan 2 harus dikurangkan dari kedua ruas (17 − 2 = 15), bukan ditambahkan.'], [r`V=#15#`, '3x = 15 belum dibagi 3; seharusnya x = 5.'], [r`V=#7[.,]5#`, 'Koefisien seharusnya 3, bukan 2.']],
    check: [['substitusi x = 5: 3(5) + 2 = 15 + 2 = 17', [r`3\(#5#\)\+#2#`, r`3\*#5#\+#2#`, r`#15#\+#2#=#17#`, r`#17#=#17#`]], ['memeriksa ciri PLSV pada model', [CIRI]]],
    conclusion: ['model 3x + 2 = 17 sesuai; setiap kotak berisi 5 pensil', [r`#5#\s*pensil`, r`V=#5#`]],
    context: /pensil|kotak/,
    answer: 'Model: 3x + 2 = 17 (x = banyak pensil dalam satu kotak). Variabel x, koefisien 3, konstanta 2 dan 17; termasuk PLSV. Setiap kotak berisi 5 pensil.',
    solution: [
      'Diketahui: 3 kotak berisi pensil sama banyak, 2 pensil lepas, jumlah seluruhnya 17 pensil. Ditanyakan: model, unsur PLSV, dan kesesuaian model dengan soal.',
      'Misalkan x = banyak pensil dalam satu kotak. Tiga kotak berisi 3x pensil, ditambah 2 pensil lepas, sama dengan 17. Model: 3x + 2 = 17. Unsurnya: variabel x, koefisien 3, konstanta 2 dan 17. Model ini PLSV karena ada tanda "=", satu variabel, dan pangkat x satu.',
      'Untuk memeriksa kesesuaian, selesaikan modelnya: 3x + 2 − 2 = 17 − 2 → 3x = 15 → 3x : 3 = 15 : 3 → x = 5.',
      'Substitusi: 3(5) + 2 = 15 + 2 = 17 (sesuai jumlah pensil pada soal). Nilai 5 juga masuk akal karena banyak pensil harus bilangan cacah. Kesimpulan: model 3x + 2 = 17 sesuai dan setiap kotak berisi 5 pensil.'
    ]
  },
  // ───────────────────────── MATERI B ─────────────────────────
  b1: {
    known: [['persamaan x − 5 = 8', r`V-#5#=#8#`]],
    asked: [['nilai x yang memenuhi', /nilai|penyelesaian|berapa|tentukan|hasil|himpunan|selesai/], ['pemeriksaan hasil', /periksa|cek|benar|uji|buktikan/]],
    variable: ['x = bilangan yang dicari', /bilangan|nilai|variabel|dicari/],
    strategy: ['menambahkan 5 pada kedua ruas', /tambah|kedua ruas|ruas|pindah|operasi|seimbang/],
    model: ['x − 5 = 8', [r`V-#5#=#8#`]],
    modelWrong: [[r`V\+#5#=#8#`, 'Model berubah menjadi x + 5 = 8; soal memakai x − 5 = 8.']],
    steps: [['menambahkan 5 pada kedua ruas: x − 5 + 5 = 8 + 5', [r`V-#5#\+#5#=#8#\+#5#`, r`#8#\+#5#`]]],
    result: [['x = 13', r`V=#13#`]],
    wrong: [[r`V=#3#`, 'Hasil x = 3 diperoleh dari 8 − 5. Untuk menghilangkan "−5", kedua ruas harus ditambah 5, bukan dikurangi 5.'], [r`V=-#3#`, 'Hasil −3 keliru; tambahkan 5 pada kedua ruas: x = 8 + 5 = 13.']],
    check: [['substitusi: 13 − 5 = 8', [r`#13#-#5#`, r`#8#=#8#`]]],
    conclusion: ['x = 13', [r`V=#13#`, r`#13#`]],
    context: /jadi|maka|penyelesaian|hp|himpunan|nilai|benar|memenuhi/,
    answer: 'x = 13 (HP = {13}).',
    solution: [
      'Diketahui persamaan x − 5 = 8. Ditanyakan nilai x yang memenuhi dan pemeriksaannya.',
      'x adalah bilangan yang dicari. Agar x sendirian di ruas kiri, "−5" harus dihilangkan dengan menambahkan 5 pada kedua ruas (operasi yang sama agar tetap seimbang).',
      'x − 5 + 5 = 8 + 5 → x = 13.',
      'Periksa ke persamaan semula: 13 − 5 = 8, ruas kiri = ruas kanan = 8 (benar). Kesimpulan: penyelesaiannya x = 13.'
    ]
  },
  b2: {
    known: [['persamaan 3(x + 2) = 21', r`3\(V\+#2#\)=#21#`]],
    asked: [['nilai x', /nilai|penyelesaian|berapa|tentukan|hasil|himpunan|selesai/], ['menggunakan operasi setara pada kedua ruas', /kedua ruas|setara|operasi|ruas/]],
    variable: ['x = bilangan yang dicari', /bilangan|nilai|variabel|dicari/],
    strategy: ['memakai sifat distributif lalu mengurangi 6 dan membagi 3 (atau membagi 3 lebih dahulu lalu mengurangi 2)', /distributif|bagi|kurang|kedua ruas|kali|ruas|operasi/],
    model: ['3(x + 2) = 21 atau 3x + 6 = 21', [r`3\(V\+#2#\)=#21#`, r`3V\+#6#=#21#`]],
    modelWrong: [[r`3V\+#2#=#21#`, 'Sifat distributif belum tepat: 3(x + 2) = 3x + 6, bukan 3x + 2.']],
    steps: [['3x + 6 = 21 atau x + 2 = 7', [r`3V\+#6#=#21#`, r`V\+#2#=#7#`]], ['3x = 15 atau x = 7 − 2', [r`3V=#15#`, r`#21#-#6#`, r`#7#-#2#`]]],
    result: [['x = 5', r`V=#5#`]],
    wrong: [[r`3V\+#2#=#21#|3V=#19#|V=#19#/3|V=#6[.,]3`, 'Sifat distributif belum tepat: 3(x + 2) = 3x + 6, bukan 3x + 2.'], [r`V=#7#(?![-+*/])`, 'x + 2 = 7 belum selesai; kedua ruas masih harus dikurangi 2 sehingga x = 5.'], [r`V=#9#|V=#17#`, 'Urutan operasi keliru: hilangkan dahulu pengali 3 (bagi 3) atau jabarkan 3(x + 2) = 3x + 6.']],
    check: [['substitusi: 3(5 + 2) = 3(7) = 21', [r`3\(#5#\+#2#\)`, r`3\(#7#\)`, r`3\*#7#`, r`#15#\+#6#=#21#`, r`#21#=#21#`]]],
    conclusion: ['x = 5', [r`V=#5#`]],
    context: /jadi|maka|penyelesaian|hp|himpunan|nilai|benar|memenuhi/,
    answer: 'x = 5 (HP = {5}).',
    solution: [
      'Diketahui persamaan 3(x + 2) = 21. Ditanyakan nilai x dengan operasi yang setara pada kedua ruas.',
      'Cara 1: jabarkan dengan sifat distributif menjadi 3x + 6 = 21, kurangi kedua ruas dengan 6, lalu bagi kedua ruas dengan 3. Cara 2 (juga benar): bagi kedua ruas dengan 3 menjadi x + 2 = 7, lalu kurangi kedua ruas dengan 2.',
      'Cara 1: 3x + 6 = 21 → 3x + 6 − 6 = 21 − 6 → 3x = 15 → 3x : 3 = 15 : 3 → x = 5. Cara 2: 3(x + 2) : 3 = 21 : 3 → x + 2 = 7 → x + 2 − 2 = 7 − 2 → x = 5.',
      'Periksa: 3(5 + 2) = 3 × 7 = 21 (benar). Kesimpulan: penyelesaiannya x = 5.'
    ]
  },
  b3: {
    known: [['3 buku dengan harga sama', /(3|tiga)\s*buku/], ['harga map Rp5.000', r`#5000#`], ['total harga Rp29.000', r`#29000#`]],
    asked: [['harga satu buku', /harga\s*(satu|1|sebuah|per|tiap|setiap)?\s*(buah\s*)?buku|harga buku/]],
    variable: ['x = harga satu buku (rupiah)', /harga/],
    strategy: SOLVE,
    model: ['3x + 5.000 = 29.000', [r`3V\+#5000#=#29000#`, r`#5000#\+3V=#29000#`, r`#29000#=3V\+#5000#`]],
    modelWrong: [[r`3V=#29000#`, 'Model belum memasukkan harga map Rp5.000.'], [r`3V-#5000#=#29000#`, 'Harga map menambah total belanja, jadi ditulis + 5.000, bukan − 5.000.'], [r`(?<![\d.])V\+#5000#=#29000#`, 'Model belum memuat banyak buku (3).']],
    steps: [['mengurangi kedua ruas dengan 5.000: 3x = 24.000', [r`3V=#24000#`, r`#29000#-#5000#`]]],
    result: [['x = Rp8.000', [r`V=#8000#`, r`harga[^.\n]{0,30}?#8000#`, r`#24000#/3=#8000#`]]],
    wrong: [[r`V=#24000#`, '3x = 24.000 belum dibagi 3; harga satu buku = 24.000 : 3 = 8.000.'], [r`#11333|V=#34000#/3`, 'Harga map harus dikurangkan dari total, bukan ditambahkan.'], [r`#9666|#9667#`, 'Total Rp29.000 belum dikurangi harga map sebelum dibagi 3.']],
    check: [['substitusi: 3(8.000) + 5.000 = 24.000 + 5.000 = 29.000', [r`3\(#8000#\)`, r`3\*#8000#`, r`#24000#\+#5000#`, r`#29000#=#29000#`]]],
    conclusion: ['harga satu buku Rp8.000', [r`#8000#`]],
    context: /buku/,
    answer: 'Model 3x + 5.000 = 29.000; harga satu buku Rp8.000.',
    solution: [
      'Diketahui: 3 buku berharga sama, 1 map Rp5.000, total Rp29.000. Ditanyakan: harga satu buku.',
      'Misalkan x = harga satu buku (rupiah). Harga 3 buku = 3x, ditambah map 5.000, totalnya 29.000. Model: 3x + 5.000 = 29.000. Strategi: kurangi kedua ruas dengan 5.000, lalu bagi kedua ruas dengan 3.',
      '3x + 5.000 − 5.000 = 29.000 − 5.000 → 3x = 24.000 → 3x : 3 = 24.000 : 3 → x = 8.000.',
      'Periksa: 3 × 8.000 + 5.000 = 24.000 + 5.000 = 29.000 (sesuai total). Kesimpulan: harga satu buku adalah Rp8.000.'
    ]
  },
  // ───────────────────────── MATERI C ─────────────────────────
  c1: {
    known: [['empat tanda: >, <, ≥, ≤', /[<>≤≥]/], ['ungkapan "paling banyak 4"', /paling banyak/]],
    asked: [['arti setiap tanda', /arti|makna|maksud|berarti/], ['tanda untuk "paling banyak 4"', /paling banyak|tanda/]],
    variable: ['x = bilangan/banyak benda yang dibatasi', /bilangan|nilai|banyak|variabel/],
    strategy: ['mengartikan setiap tanda lalu mencocokkan kata "paling banyak" dengan batas atas yang termasuk', /bandingkan|cocok|arti|makna|terjemah|ubah|ganti|hubungkan|termasuk|batas|tulis/],
    model: ['x ≤ 4', [r`V≤#4#`, r`#4#≥V`]],
    modelWrong: [[r`V<#4#`, '"Paling banyak 4" berarti 4 masih boleh, jadi tandanya ≤, bukan <.'], [r`V≥#4#|V>#4#`, '"Paling banyak" adalah batas atas, jadi tandanya ≤.']],
    steps: [['> artinya lebih dari', [/>\s*(:|=|artinya|berarti|adalah|yaitu|-)?\s*lebih (dari|besar)(?![^<>≤≥\n]{0,14}sama)/, /lebih (dari|besar)( dari)?(?![^<>≤≥\n]{0,10}sama)[^<>≤≥\n]{0,8}>/]], ['< artinya kurang dari', [/<\s*(:|=|artinya|berarti|adalah|yaitu|-)?\s*(kurang dari|lebih kecil)(?![^<>≤≥\n]{0,14}sama)/, /(kurang dari|lebih kecil)( dari)?(?![^<>≤≥\n]{0,10}sama)[^<>≤≥\n]{0,8}</]], ['≥ artinya lebih dari atau sama dengan', [/≥[^<>≤\n]{0,30}(sama dengan|paling sedikit|minimal|tidak kurang)/, /(lebih (dari|besar)[^<>≤≥\n]{0,14}sama dengan|paling sedikit|minimal)[^<>≤\n]{0,8}≥/]], ['≤ artinya kurang dari atau sama dengan', [/≤[^<>≥\n]{0,30}(sama dengan|paling banyak|maksimal|tidak lebih)/, /(kurang (dari )?[^<>≤≥\n]{0,14}sama dengan|paling banyak|maksimal)[^<>≥\n]{0,8}≤/]]],
    result: [['"paling banyak 4" ditulis x ≤ 4', [r`V≤#4#`, r`≤\s*#4#`, r`#4#≥V`]]],
    wrong: [[r`V<#4#`, '"Paling banyak 4" berarti 4 masih termasuk, sehingga tandanya ≤, bukan <.'], [r`V≥#4#|V>#4#`, '"Paling banyak" menyatakan batas atas, sehingga tandanya ≤, bukan ≥ atau >.']],
    check: [['menguji nilai, misalnya 4 ≤ 4 benar (4 boleh) dan 5 ≤ 4 salah', [r`#4#≤#4#`, r`#5#≤#4#`, /termasuk|boleh|memenuhi|uji|coba|contoh/]]],
    conclusion: ['"paling banyak 4" ditulis x ≤ 4', [r`V≤#4#`, r`≤\s*#4#`, /tanda ≤|≤/]],
    context: /paling banyak|termasuk|batas|#?4/,
    answer: '> = lebih dari; < = kurang dari; ≥ = lebih dari atau sama dengan; ≤ = kurang dari atau sama dengan. "Paling banyak 4" ditulis x ≤ 4 (4 termasuk, nilai di atas 4 tidak boleh).',
    solution: [
      'Diketahui empat tanda pertidaksamaan >, <, ≥, ≤ dan ungkapan "paling banyak 4". Ditanyakan arti setiap tanda dan tanda yang tepat untuk "paling banyak 4".',
      'Rencana: artikan setiap tanda, lalu tentukan apakah "paling banyak 4" merupakan batas atas atau batas bawah, dan apakah angka 4 masih termasuk. Misalkan x = banyak benda yang dibatasi.',
      'a > b: a lebih dari b. a < b: a kurang dari b. a ≥ b: a lebih dari atau sama dengan b. a ≤ b: a kurang dari atau sama dengan b. "Paling banyak 4" berarti boleh 4 atau kurang dari 4 → batas atas yang termasuk → x ≤ 4.',
      'Uji: x = 4 → 4 ≤ 4 benar (4 boleh); x = 3 → 3 ≤ 4 benar; x = 5 → 5 ≤ 4 salah (melebihi). Hasil uji sesuai arti "paling banyak". Kesimpulan: "paling banyak 4" ditulis x ≤ 4.'
    ]
  },
  c2: {
    known: [['pertidaksamaan x + 2 < 5', r`V\+#2#<#5#`], ['x bilangan cacah', /cacah/]],
    asked: [ASK_HP, ['titik batas', /batas|titik/]],
    variable: ['x = bilangan cacah yang dicari', /cacah|bilangan|variabel/],
    strategy: ['mengurangi kedua ruas dengan 2, lalu memilih bilangan cacah yang memenuhi', /kurang|kedua ruas|operasi|uji|coba|garis bilangan|isolasi|ruas/],
    model: ['x + 2 < 5 dengan x bilangan cacah', [r`V\+#2#<#5#`]],
    modelWrong: [[r`V\+#2#≤#5#`, 'Tanda pada soal adalah <, bukan ≤.']],
    steps: [['mengurangi kedua ruas dengan 2: x < 3', [r`V<#3#`, r`#5#-#2#`]], ['3 adalah titik batas yang tidak termasuk (bulatan kosong)', /tidak termasuk|terbuka|kosong|tidak diarsir|berlubang|bukan anggota/]],
    result: [['HP = {0, 1, 2}', set(0, 1, 2)]],
    wrong: [[set(0, 1, 2, 3), 'Batas 3 tidak termasuk karena tanda <: 3 + 2 = 5 tidak kurang dari 5.'], [r`V≤#3#`, 'Tanda < tidak berubah menjadi ≤ saat kedua ruas dikurangi 2.'], [/\{\s*1\s*[,;]\s*2\s*\}/, 'Bilangan 0 termasuk bilangan cacah dan 0 + 2 = 2 < 5, jadi 0 harus masuk HP.']],
    check: [['menguji x = 2 (2 + 2 = 4 < 5 benar) dan x = 3 (3 + 2 = 5 < 5 salah)', [r`#2#\+#2#`, r`#4#<#5#`, r`#3#\+#2#`, r`#5#<#5#`]], ['titik batas 3 digambar bulatan kosong', /terbuka|kosong|tidak termasuk|berlubang/]],
    conclusion: ['HP = {0, 1, 2}', [set(0, 1, 2)]],
    context: /hp|himpunan|cacah|penyelesaian/,
    answer: 'x < 3, sehingga HP = {0, 1, 2}. Titik batas 3 tidak termasuk (digambar bulatan kosong).',
    solution: [
      'Diketahui x + 2 < 5 dengan x bilangan cacah (0, 1, 2, …). Ditanyakan himpunan penyelesaian dan penjelasan titik batasnya.',
      'Rencana: kurangi kedua ruas dengan 2 agar x sendirian (tanda tetap < karena yang dikurangkan sama), lalu pilih bilangan cacah yang memenuhi.',
      'x + 2 − 2 < 5 − 2 → x < 3. Bilangan cacah yang kurang dari 3 adalah 0, 1, dan 2. Jadi HP = {0, 1, 2}. Angka 3 adalah titik batas, tetapi tidak termasuk karena tandanya "<" (bukan "≤").',
      'Uji: x = 2 → 2 + 2 = 4 < 5 (benar); x = 3 → 3 + 2 = 5 < 5 (salah). Pada garis bilangan diberi noktah penuh di 0, 1, 2 dan bulatan kosong di 3. Kesimpulan: HP = {0, 1, 2}.'
    ]
  },
  c3: {
    known: [['pertidaksamaan n + 3 < 9', r`V\+#3#<#9#`], ['n bilangan cacah', /cacah/], ['nilai yang diuji: n = 5 dan n = 6', [r`#5#[^\n]{0,25}#6#`, r`V=#5#`, r`V=#6#`]]],
    asked: [ASK_HP, ['apakah n = 5 dan n = 6 memenuhi', /memenuhi|apakah|uji|termasuk/], ['penjelasan garis bilangan', /garis/]],
    variable: ['n = bilangan cacah yang dicari', /cacah|bilangan|variabel/],
    strategy: ['mengurangi kedua ruas dengan 3, menguji 5 dan 6, lalu menggambar garis bilangan', /kurang|kedua ruas|uji|substitusi|garis bilangan|operasi|ruas/],
    model: ['n + 3 < 9 dengan n bilangan cacah', [r`V\+#3#<#9#`]],
    modelWrong: [[r`V\+#3#≤#9#`, 'Tanda pada soal adalah <, bukan ≤.']],
    steps: [['mengurangi kedua ruas dengan 3: n < 6', [r`V<#6#`, r`#9#-#3#`]], ['n = 5: 5 + 3 = 8 < 9 (memenuhi)', [r`#5#\+#3#`, r`#8#<#9#`]], ['n = 6: 6 + 3 = 9, dan 9 < 9 salah (tidak memenuhi)', [r`#6#\+#3#`, r`#9#<#9#`]]],
    result: [['HP = {0, 1, 2, 3, 4, 5}', [set(0, 1, 2, 3, 4, 5), /(?<![\d.,])0\s*[,;]\s*1\s*[,;]\s*(\.{2,3}|…)\s*[,;]?\s*5(?!\d|\s*[,;]\s*\d)/]]],
    wrong: [[set(0, 1, 2, 3, 4, 5, 6), 'n = 6 tidak termasuk karena 6 + 3 = 9 tidak kurang dari 9.'], [r`V≤#6#`, 'Tanda < tidak berubah menjadi ≤ saat kedua ruas dikurangi 3.'], [R(okTight(6, 'memenuhi|termasuk')), 'n = 6 tidak memenuhi: 6 + 3 = 9 dan 9 < 9 salah.']],
    check: [['5 memenuhi, 6 tidak memenuhi', [R(ok(5)), r`#6#[^.\n]{0,30}(tidak|bukan|salah)`]], ['garis bilangan: noktah di 0–5 dan 6 tidak termasuk', /noktah|titik|bulatan|terbuka|kosong|garis/]],
    conclusion: ['HP = {0, 1, 2, 3, 4, 5}; n = 5 memenuhi, n = 6 tidak', [set(0, 1, 2, 3, 4, 5), /(?<![\d.,])0\s*[,;]\s*1\s*[,;]\s*(\.{2,3}|…)\s*[,;]?\s*5(?!\d)/]],
    context: /memenuhi|hp|himpunan|cacah/,
    answer: 'n < 6, sehingga HP = {0, 1, 2, 3, 4, 5}. n = 5 memenuhi (8 < 9); n = 6 tidak memenuhi (9 < 9 salah). Garis bilangan: noktah penuh di 0, 1, 2, 3, 4, 5; angka 6 sebagai batas tidak ditandai (bulatan kosong).',
    solution: [
      'Diketahui n + 3 < 9 dengan n bilangan cacah. Ditanyakan HP, apakah n = 5 dan n = 6 memenuhi, serta gambaran garis bilangannya.',
      'Rencana: kurangi kedua ruas dengan 3 (tanda tetap <), tentukan bilangan cacah yang memenuhi, lalu uji n = 5 dan n = 6 dengan substitusi.',
      'n + 3 − 3 < 9 − 3 → n < 6. Bilangan cacah kurang dari 6: 0, 1, 2, 3, 4, 5 → HP = {0, 1, 2, 3, 4, 5}. Uji n = 5: 5 + 3 = 8 < 9 (benar, memenuhi). Uji n = 6: 6 + 3 = 9, sedangkan 9 < 9 salah (tidak memenuhi).',
      'Hasil uji sesuai HP: 5 anggota HP, 6 bukan. Karena domainnya bilangan cacah, garis bilangan berupa noktah penuh pada 0 sampai 5, sedangkan 6 digambar bulatan kosong sebagai batas yang tidak termasuk. Kesimpulan: HP = {0, 1, 2, 3, 4, 5}.'
    ]
  },
  // ───────────────────────── MATERI D ─────────────────────────
  d1: {
    known: [['pertidaksamaan −2x ≤ 6', r`-2V≤#6#`], ['x bilangan real', /real|riil/]],
    asked: [ASK_HP, ['alasan tanda berubah', /tanda|berubah|alasan|mengapa|balik/]],
    variable: ['x = bilangan real yang dicari', /real|riil|bilangan|variabel/],
    strategy: ['membagi kedua ruas dengan −2 dan membalik tanda ≤ menjadi ≥', /(bagi|dibagi)[^.\n]{0,30}(-2|negatif)|balik|berubah|dibalik|ubah/],
    model: ['−2x ≤ 6', [r`-2V≤#6#`]],
    modelWrong: [],
    steps: [['membagi kedua ruas dengan −2 dan membalik tanda: x ≥ 6 : (−2)', [r`#6#/\(?-2\)?`, r`-2V/\(?-2\)?`]], ['alasan: pembagian dengan bilangan negatif membalik urutan bilangan', /negatif/]],
    result: [['x ≥ −3', [r`V≥-#3#`, r`-#3#≤V`]]],
    wrong: [[r`V≤-#3#`, 'Tanda belum dibalik. Saat kedua ruas dibagi bilangan negatif (−2), tanda ≤ harus berubah menjadi ≥.'], [r`V≥#3#`, '6 : (−2) = −3, bukan 3.'], [r`V≤#3#`, 'Hasil pembagian 6 : (−2) adalah −3 dan tandanya harus dibalik menjadi ≥.']],
    check: [['menguji nilai, misalnya x = −3 → −2(−3) = 6 ≤ 6 benar, x = 0 → 0 ≤ 6 benar, x = −4 → 8 ≤ 6 salah', [r`-2\(-#3#\)`, r`#6#≤#6#`, r`-2\(0\)`, r`0≤#6#`, r`-2\(-#4#\)`, r`#8#≤#6#`, /uji|substitusi|coba/]]],
    conclusion: ['HP = {x | x ≥ −3, x ∈ ℝ}; tanda berubah karena dibagi bilangan negatif', [r`V≥-#3#`, r`-#3#≤V`]],
    context: /hp|himpunan|tanda|real|negatif|berubah|balik/,
    answer: 'x ≥ −3, HP = {x | x ≥ −3, x ∈ ℝ}. Tanda ≤ berubah menjadi ≥ karena kedua ruas dibagi bilangan negatif (−2) yang membalik urutan bilangan.',
    solution: [
      'Diketahui −2x ≤ 6 dengan x bilangan real. Ditanyakan himpunan penyelesaian dan alasan tanda berubah.',
      'Rencana: agar x sendirian, bagi kedua ruas dengan −2. Karena pembaginya negatif, tanda pertidaksamaan harus dibalik (≤ menjadi ≥).',
      '−2x : (−2) ≥ 6 : (−2) → x ≥ −3. Alasan tanda berubah: mengalikan/membagi dengan bilangan negatif membalik urutan bilangan. Contoh: 2 < 3, tetapi setelah dikali −1 menjadi −2 > −3.',
      'Uji: x = −3 → −2(−3) = 6 ≤ 6 benar; x = 0 → 0 ≤ 6 benar; x = −4 → −2(−4) = 8 ≤ 6 salah. Hasil uji cocok dengan x ≥ −3 (titik tertutup di −3, arah ke kanan). Kesimpulan: HP = {x | x ≥ −3, x ∈ ℝ}.'
    ]
  },
  d2: {
    known: [['dana Rp20.000', r`#20000#`], ['ongkos Rp2.000', r`#2000#`], ['harga satu buku Rp4.000', r`#4000#`]],
    asked: [['banyak buku utuh maksimal', [/(paling banyak|maksimal|terbanyak|berapa)[^.\n]{0,30}buku/, /buku[^.\n]{0,25}(maksimal|paling banyak|terbanyak)/]]],
    variable: ['x = banyak buku yang dibeli (bilangan cacah)', /buku/],
    strategy: ['menyusun pertidaksamaan biaya ≤ dana, lalu mengurangi ongkos dan membagi harga buku', /kurang|bagi|operasi|pertidaksamaan|kedua ruas|ongkos|ruas/],
    model: ['4.000x + 2.000 ≤ 20.000', [r`4000V\+#2000#≤#20000#`, r`#2000#\+4000V≤#20000#`, r`#20000#≥4000V\+#2000#`]],
    modelWrong: [[r`4000V≤#20000#`, 'Ongkos Rp2.000 belum dimasukkan ke dalam model.'], [r`4000V\+#2000#<#20000#`, '"Tidak melebihi dana" berarti biaya boleh sama dengan dana, gunakan ≤.'], [r`4000V\+#2000#(=|≥|>)#20000#`, 'Biaya belanja tidak boleh melebihi dana, jadi tandanya ≤.']],
    steps: [['mengurangi kedua ruas dengan 2.000: 4.000x ≤ 18.000', [r`4000V≤#18000#`, r`#20000#-#2000#`]], ['membagi dengan 4.000: x ≤ 4,5', [r`V≤#4.5#`, r`#18000#/#4000#`, r`#4.5#`]]],
    result: [['banyak buku maksimal 4', [r`#4#\s*buku`, r`V=#4#`, r`(maksimal|paling banyak|terbanyak)[^.\n]{0,20}#4#`, set(0, 1, 2, 3, 4)]]],
    wrong: [[r`#5#\s*buku|V=#5#|(maksimal|paling banyak)[^.\n]{0,15}#5#`, 'x ≤ 4,5 tidak boleh dibulatkan ke atas: 5 buku memerlukan 5 × 4.000 + 2.000 = Rp22.000, melebihi dana.'], [r`#4.5#\s*buku`, 'Buku dibeli utuh, jadi 4,5 buku tidak mungkin; jumlah maksimal 4 buku.']],
    check: [['4 buku: 4 × 4.000 + 2.000 = Rp18.000 (tidak melebihi dana)', [r`#18000#≤#20000#`, r`#16000#\+#2000#`, r`4\*#4000#`, r`4\(#4000#\)`]], ['5 buku: 5 × 4.000 + 2.000 = Rp22.000 (melebihi dana)', [r`#22000#`]]],
    conclusion: ['paling banyak 4 buku', [r`#4#\s*buku`, r`(maksimal|paling banyak|terbanyak)[^.\n]{0,20}#4#`]],
    context: /buku/,
    answer: 'Model 4.000x + 2.000 ≤ 20.000 → x ≤ 4,5. Karena buku dibeli utuh, paling banyak 4 buku (HP = {0, 1, 2, 3, 4}).',
    solution: [
      'Diketahui dana Rp20.000, ongkos tetap Rp2.000, harga satu buku Rp4.000. Ditanyakan banyak buku utuh paling banyak yang dapat dibeli.',
      'Misalkan x = banyak buku (bilangan cacah). Biaya total = 4.000x + 2.000 dan tidak boleh melebihi dana. Model: 4.000x + 2.000 ≤ 20.000. Strategi: kurangi kedua ruas dengan 2.000, lalu bagi dengan 4.000 (bilangan positif, tanda tetap).',
      '4.000x + 2.000 − 2.000 ≤ 20.000 − 2.000 → 4.000x ≤ 18.000 → x ≤ 18.000 : 4.000 → x ≤ 4,5. Karena x bilangan cacah, x = 0, 1, 2, 3, atau 4. Nilai 4,5 tidak dibulatkan ke atas.',
      'Periksa: 4 buku → 4 × 4.000 + 2.000 = Rp18.000 ≤ Rp20.000 (cukup). 5 buku → 5 × 4.000 + 2.000 = Rp22.000 > Rp20.000 (tidak cukup). Kesimpulan: paling banyak 4 buku.'
    ]
  },
  d3: {
    known: [['tabungan awal Rp20.000', r`#20000#`], ['menabung Rp10.000 per minggu', r`#10000#`], ['target Rp100.000', r`#100000#`]],
    asked: [['banyak minggu paling sedikit', /minggu/]],
    variable: ['x = banyak minggu menabung', /minggu/],
    strategy: ['menyusun pertidaksamaan tabungan ≥ target, mengurangi tabungan awal, lalu membagi', /kurang|bagi|operasi|pertidaksamaan|kedua ruas|ruas/],
    model: ['20.000 + 10.000x ≥ 100.000', [r`#20000#\+10000V≥#100000#`, r`10000V\+#20000#≥#100000#`, r`#100000#≤#20000#\+10000V`, r`#100000#≤10000V\+#20000#`]],
    modelWrong: [[r`(#20000#\+10000V|10000V\+#20000#)(≤|<)#100000#`, 'Tabungan harus mencapai (paling sedikit) Rp100.000, jadi tandanya ≥.'], [r`(?<![\d+])10000V≥#100000#`, 'Tabungan awal Rp20.000 belum dimasukkan ke dalam model.']],
    steps: [['mengurangi kedua ruas dengan 20.000: 10.000x ≥ 80.000', [r`10000V≥#80000#`, r`#100000#-#20000#`, r`#80000#`]]],
    result: [['x ≥ 8 → paling sedikit 8 minggu', [r`V≥#8#`, r`#8#\s*minggu`]]],
    wrong: [[r`#10#\s*minggu|V≥#10#|V=#10#`, 'Tabungan awal Rp20.000 belum diperhitungkan; 100.000 : 10.000 = 10 minggu tidak tepat.'], [r`#7#\s*minggu`, '7 minggu hanya menghasilkan 20.000 + 70.000 = Rp90.000, belum mencapai Rp100.000.'], [r`#12#\s*minggu`, 'Tabungan awal harus dikurangkan dari target, bukan ditambahkan.'], [r`V≤#8#`, 'Tanda ≥ tidak berubah karena dibagi bilangan positif.']],
    check: [['8 minggu: 20.000 + 8 × 10.000 = Rp100.000 (tercapai)', [r`#20000#\+#80000#`, r`10000\*8|8\*10000|10000\(8\)|8\(10000\)`]], ['7 minggu: Rp90.000 (belum tercapai)', [r`#90000#`]]],
    conclusion: ['paling sedikit 8 minggu', [r`#8#\s*minggu`]],
    context: /minggu/,
    answer: 'Model 20.000 + 10.000x ≥ 100.000 → x ≥ 8. Bima perlu menabung paling sedikit 8 minggu.',
    solution: [
      'Diketahui tabungan awal Rp20.000, menabung Rp10.000 setiap minggu, target Rp100.000. Ditanyakan banyak minggu utuh paling sedikit.',
      'Misalkan x = banyak minggu (bilangan cacah). Tabungan setelah x minggu = 20.000 + 10.000x dan harus mencapai paling sedikit 100.000. Model: 20.000 + 10.000x ≥ 100.000. Strategi: kurangi kedua ruas dengan 20.000, lalu bagi dengan 10.000.',
      '20.000 + 10.000x − 20.000 ≥ 100.000 − 20.000 → 10.000x ≥ 80.000 → x ≥ 80.000 : 10.000 → x ≥ 8.',
      'Periksa: 8 minggu → 20.000 + 8 × 10.000 = Rp100.000 (tercapai). 7 minggu → 20.000 + 70.000 = Rp90.000 (belum). Kesimpulan: Bima perlu menabung paling sedikit 8 minggu.'
    ]
  },
  // ───────────────────────── EVALUASI AKHIR ─────────────────────────
  e1: {
    known: [['4 kotak berisi pensil sama banyak', /(4|empat)\s*kotak/], ['3 pensil lepas', [/(3|tiga)\s*pensil/, /lepas/]], ['jumlah 23 pensil', r`#23#`]],
    asked: [['model matematika', /model|persamaan/], ['variabel, koefisien, dan konstanta', /variabel|koefisien|konstanta|unsur/], ['alasan model termasuk PLSV', /plsv|alasan|mengapa|ciri/]],
    variable: ['x = banyak pensil dalam satu kotak', /pensil|isi/],
    strategy: ['menerjemahkan kalimat soal menjadi model lalu mengidentifikasi unsurnya', /model|identifikasi|unsur|ciri|kurang|bagi|terjemah|ubah|susun/],
    model: ['4x + 3 = 23', [r`4V\+#3#=#23#`, r`#3#\+4V=#23#`, r`#23#=4V\+#3#`]],
    modelWrong: [[r`3V\+#4#=#23#`, 'Koefisien dan konstanta tertukar: banyak kotak (4) adalah koefisien dan pensil lepas (3) adalah konstanta.'], [r`(?<![\d.])V\+#3#=#23#`, 'Model belum memuat banyak kotak (4).'], [r`4V=#23#`, 'Model belum memuat 3 pensil lepas.']],
    steps: [['koefisien x adalah 4', role('koefisien', 4)], ['konstanta 3 (dan 23)', role('konstanta', 3)], ['ciri PLSV: tanda =, satu variabel, pangkat satu', CIRI]],
    result: [['variabel x menyatakan banyak pensil per kotak', [/variabel(nya)?\s*(adalah|yaitu|ialah|:|=)?\s*x(?![a-z])/, /(?<![a-z])x\s*(adalah|merupakan|sebagai|=|:)?\s*(sebuah\s*)?variabel/, /(?<![a-z])x\s*(=|:|adalah|menyatakan)?\s*(banyak|jumlah|isi)/]], ['koefisien 4 dan konstanta 3', [role('koefisien', 4)]]],
    wrong: [[r`koefisien(nya)?\s*(x\s*)?(adalah|:|=|yaitu)?\s*(#3#|#23#)`, 'Koefisien adalah bilangan pengali variabel, yaitu 4 (banyak kotak).'], [r`konstanta(nya)?\s*(adalah|:|=|yaitu)?\s*#4#`, 'Bilangan 4 adalah koefisien x, bukan konstanta.']],
    check: [['menguji model: x = 5 → 4(5) + 3 = 23', [r`4\(#5#\)\+#3#`, r`#20#\+#3#`, r`V=#5#`, r`#23#=#23#`]], ['memeriksa kembali ciri PLSV', [CIRI, /tanda/]]],
    conclusion: ['model 4x + 3 = 23 adalah PLSV', [PLSV, r`4V\+#3#=#23#`]],
    context: /pensil|kotak|variabel|koefisien|plsv|pangkat/,
    answer: 'Model 4x + 3 = 23 dengan x = banyak pensil dalam satu kotak. Variabel x, koefisien 4, konstanta 3 dan 23. Termasuk PLSV karena memuat tanda "=", satu variabel, dan pangkat x satu. (Setiap kotak berisi 5 pensil.)',
    solution: [
      'Diketahui: 4 kotak berisi pensil sama banyak, 3 pensil lepas, jumlah 23 pensil. Ditanyakan: model matematika; variabel, koefisien, konstanta; dan alasan model termasuk PLSV.',
      'Misalkan x = banyak pensil dalam satu kotak. Empat kotak berisi 4x pensil, ditambah 3 pensil lepas, sama dengan 23. Model: 4x + 3 = 23. Setelah itu kenali unsur dan cocokkan dengan ciri PLSV.',
      'Variabel: x. Koefisien x: 4 (banyak kotak). Konstanta: 3 (pensil lepas) di ruas kiri dan 23 di ruas kanan. Ciri PLSV terpenuhi: ada tanda "=", hanya satu variabel (x), dan pangkat x adalah 1.',
      'Uji model: 4x = 23 − 3 = 20 → x = 5, lalu 4(5) + 3 = 20 + 3 = 23 (sesuai soal). Kesimpulan: 4x + 3 = 23 adalah PLSV yang tepat untuk soal ini, dengan setiap kotak berisi 5 pensil.'
    ]
  },
  e2: {
    known: [['keliling segitiga 24 cm', r`#24#`], ['segitiga sama sisi (ketiga sisi sama panjang)', /sama sisi|tiga sisi|3 sisi|ketiga sisi/], ['panjang sisi dimisalkan s', /(?<![a-z])s(?![a-z])/]],
    asked: [['model persamaan', /model|persamaan/], ['alasan termasuk PLSV', /plsv|alasan|mengapa|linie?a?r/], ['alasan s² = 24 tidak tepat', /s\^2|kuadrat|(?<![a-z])s2|pangkat/]],
    variable: ['s = panjang sisi segitiga (cm)', /sisi|panjang/],
    strategy: ['memakai rumus keliling = jumlah ketiga sisi', /keliling|jumlah|tiga|3 sisi|rumus|tambah|kali/],
    model: ['3s = 24 (s + s + s = 24)', [r`3s=#24#`, r`s\+s\+s=#24#`, r`#24#=3s`, r`#24#=s\+s\+s`]],
    modelWrong: [[r`s\^2=#24#`, 's² = s × s menyatakan luas persegi, bukan keliling segitiga.'], [r`(?<![\d.+])s=#24#`, 'Keliling adalah jumlah ketiga sisi, bukan panjang satu sisi.'], [r`4s=#24#`, 'Segitiga memiliki 3 sisi, bukan 4.']],
    steps: [['keliling = s + s + s = 3s', [r`s\+s\+s`, r`3s`]], ['s = 24 : 3 = 8 cm', [r`s=#8#`, r`#24#/3`]]],
    result: [['alasan PLSV: satu variabel s berpangkat satu dengan tanda =', [CIRI]], ['s² berpangkat dua sehingga bukan linier dan bukan rumus keliling', [/pangkat\s*(dua|2)|kuadrat|s\*s|luas|bukan linie?a?r|tidak linie?a?r/]]],
    wrong: [[r`s=#12#|s=#6#`, 'Keliling segitiga sama sisi adalah 3s, jadi s = 24 : 3 = 8 cm.']],
    check: [['3 × 8 = 24 cm (8 + 8 + 8 = 24)', [r`3\(#8#\)`, r`3\*#8#`, r`#8#\+#8#\+#8#`, r`#24#=#24#`]], ['s² = 24 tidak sesuai, misalnya 8² = 64 ≠ 24', [r`#64#`, /bukan|tidak (tepat|sesuai)|luas|kuadrat/]]],
    conclusion: ['model yang tepat 3s = 24 (PLSV), bukan s² = 24', [r`3s=#24#`, r`s\+s\+s=#24#`]],
    context: /plsv|cm|sisi|linie?a?r/,
    answer: 'Model: 3s = 24 (atau s + s + s = 24), sehingga s = 8 cm. Termasuk PLSV karena satu variabel s berpangkat satu dengan tanda "=". s² = 24 tidak tepat karena s² = s × s (pangkat dua, bukan linier) dan bukan rumus keliling segitiga.',
    solution: [
      'Diketahui: segitiga sama sisi (ketiga sisinya sama panjang), keliling 24 cm, panjang sisi = s. Ditanyakan: model persamaan, alasan termasuk PLSV, dan alasan s² = 24 tidak tepat.',
      'Gunakan rumus keliling = jumlah panjang semua sisi. Karena ada tiga sisi yang sama panjang s, keliling = s + s + s = 3s. Model: 3s = 24.',
      '3s = 24 memuat tanda "=", satu variabel s, dan s berpangkat satu → PLSV. Penyelesaian: 3s : 3 = 24 : 3 → s = 8 cm. Sebaliknya, s² berarti s × s (pangkat dua), sehingga bukan persamaan linier dan s × s bukan jumlah tiga sisi (s × s menyatakan luas persegi).',
      'Periksa: 8 + 8 + 8 = 24 cm (sesuai keliling). Jika dipakai s² = 24, untuk s = 8 diperoleh 64 ≠ 24, jadi model itu tidak sesuai. Kesimpulan: model yang tepat 3s = 24, dan panjang sisinya 8 cm.'
    ]
  },
  e3: {
    known: [['2 kotak berisi apel sama banyak', /(2|dua)\s*kotak/], ['3 apel lepas', [/(3|tiga)\s*apel/, /lepas/]], ['jumlah 11 apel', r`#11#`]],
    asked: [['banyak apel di setiap kotak', [/apel[^.\n]{0,25}kotak/, /berapa|banyak apel|isi/]], ['operasi yang sama pada kedua ruas', /kedua ruas|operasi|ruas/]],
    variable: ['x = banyak apel dalam satu kotak', /apel|isi/],
    strategy: SOLVE,
    model: ['2x + 3 = 11', [r`2V\+#3#=#11#`, r`#3#\+2V=#11#`, r`#11#=2V\+#3#`]],
    modelWrong: [[r`3V\+#2#=#11#`, 'Koefisien seharusnya 2 (banyak kotak) dan konstanta 3 (apel lepas).'], [r`(?<![\d.])V\+#3#=#11#`, 'Model belum memuat banyak kotak (2).']],
    steps: [['mengurangi kedua ruas dengan 3: 2x = 8', [r`2V=#8#`, r`#11#-#3#`]], ['membagi kedua ruas dengan 2', [r`#8#/2`, r`2V/2`]]],
    result: [['x = 4 apel per kotak', [r`V=#4#`, r`#4#\s*apel`]]],
    wrong: [[r`V=#8#`, '2x = 8 belum dibagi 2; seharusnya x = 4.'], [r`V=#7#|2V=#14#`, 'Bilangan 3 harus dikurangkan dari kedua ruas, bukan ditambahkan.'], [r`V=#5.5#`, 'Apel lepas (3) harus dikurangkan dahulu sebelum dibagi 2.']],
    check: [['substitusi: 2(4) + 3 = 8 + 3 = 11', [r`2\(#4#\)`, r`2\*#4#`, r`#8#\+#3#`, r`#11#=#11#`]]],
    conclusion: ['setiap kotak berisi 4 apel', [r`#4#\s*apel`, r`V=#4#`]],
    context: /apel|kotak/,
    answer: 'Model 2x + 3 = 11 → x = 4. Setiap kotak berisi 4 apel.',
    solution: [
      'Diketahui: 2 kotak berisi apel sama banyak, 3 apel lepas, jumlah 11 apel. Ditanyakan: banyak apel di setiap kotak dengan operasi yang sama pada kedua ruas.',
      'Misalkan x = banyak apel dalam satu kotak. Model: 2x + 3 = 11. Strategi: kurangi kedua ruas dengan 3, lalu bagi kedua ruas dengan 2 (seperti timbangan yang tetap seimbang).',
      '2x + 3 − 3 = 11 − 3 → 2x = 8 → 2x : 2 = 8 : 2 → x = 4.',
      'Periksa: 2(4) + 3 = 8 + 3 = 11 (sesuai). Kesimpulan: setiap kotak berisi 4 apel.'
    ]
  },
  e4: {
    known: [['4 buku dengan harga sama', /(4|empat)\s*buku/], ['harga map Rp6.000', r`#6000#`], ['total Rp42.000', r`#42000#`]],
    asked: [['harga satu buku', /harga\s*(satu|1|sebuah|per|tiap|setiap)?\s*(buah\s*)?buku|harga buku/]],
    variable: ['x = harga satu buku (rupiah)', /harga/],
    strategy: SOLVE,
    model: ['4x + 6.000 = 42.000', [r`4V\+#6000#=#42000#`, r`#6000#\+4V=#42000#`, r`#42000#=4V\+#6000#`]],
    modelWrong: [[r`4V=#42000#`, 'Model belum memasukkan harga map Rp6.000.'], [r`4V-#6000#=#42000#`, 'Harga map menambah total, jadi ditulis + 6.000.'], [r`(?<![\d.])V\+#6000#=#42000#`, 'Model belum memuat banyak buku (4).']],
    steps: [['mengurangi kedua ruas dengan 6.000: 4x = 36.000', [r`4V=#36000#`, r`#42000#-#6000#`]]],
    result: [['x = Rp9.000', [r`V=#9000#`, r`harga[^.\n]{0,30}?#9000#`, r`#36000#/4=#9000#`]]],
    wrong: [[r`V=#36000#`, '4x = 36.000 belum dibagi 4; harga satu buku = 36.000 : 4 = 9.000.'], [r`V=#12000#|#48000#/4`, 'Harga map harus dikurangkan dari total, bukan ditambahkan.'], [r`V=#10500#|#42000#/4`, 'Total belum dikurangi harga map Rp6.000 sebelum dibagi 4.']],
    check: [['substitusi: 4(9.000) + 6.000 = 36.000 + 6.000 = 42.000', [r`4\(#9000#\)`, r`4\*#9000#`, r`#36000#\+#6000#`, r`#42000#=#42000#`]]],
    conclusion: ['harga satu buku Rp9.000', [r`#9000#`]],
    context: /buku/,
    answer: 'Model 4x + 6.000 = 42.000; harga satu buku Rp9.000.',
    solution: [
      'Diketahui: Tia membeli 4 buku berharga sama dan 1 map Rp6.000, total Rp42.000. Ditanyakan: harga satu buku.',
      'Misalkan x = harga satu buku (rupiah). Model: 4x + 6.000 = 42.000. Strategi: kurangi kedua ruas dengan 6.000, lalu bagi kedua ruas dengan 4.',
      '4x + 6.000 − 6.000 = 42.000 − 6.000 → 4x = 36.000 → 4x : 4 = 36.000 : 4 → x = 9.000.',
      'Periksa: 4 × 9.000 + 6.000 = 36.000 + 6.000 = 42.000 (sesuai total). Kesimpulan: harga satu buku Rp9.000.'
    ]
  },
  e5: {
    known: [['pertidaksamaan x + 3 ≤ 8', r`V\+#3#≤#8#`], ['x bilangan real', /real|riil/], ['nilai uji 5 dan 6', [r`#5#[^\n]{0,25}#6#`]]],
    asked: [ASK_HP, ['titik batas dan arah pada garis bilangan', /batas|arah|garis|titik/], ['uji nilai 5 dan 6', /uji|memenuhi|apakah/]],
    variable: ['x = bilangan real yang dicari', /real|riil|bilangan|variabel/],
    strategy: ['mengurangi kedua ruas dengan 3, lalu menguji nilai dan menggambar garis bilangan', /kurang|kedua ruas|uji|garis|operasi|ruas/],
    model: ['x + 3 ≤ 8', [r`V\+#3#≤#8#`]],
    modelWrong: [[r`V\+#3#<#8#`, 'Tanda pada soal adalah ≤ (5 termasuk), bukan <.']],
    steps: [['mengurangi kedua ruas dengan 3: x ≤ 5', [r`#8#-#3#`, r`V\+#3#-#3#≤`]], ['uji x = 5: 5 + 3 = 8 ≤ 8 (benar)', [r`#5#\+#3#`, r`#8#≤#8#`]], ['uji x = 6: 6 + 3 = 9 ≤ 8 (salah)', [r`#6#\+#3#`, r`#9#≤#8#`]]],
    result: [['x ≤ 5, HP = {x | x ≤ 5, x ∈ ℝ}', [r`V≤#5#`, r`#5#≥V`]]],
    wrong: [[r`V<#5#`, 'Batas 5 termasuk karena tanda ≤ (5 + 3 = 8 ≤ 8 benar), jadi x ≤ 5 bukan x < 5.'], [r`V≥#5#`, 'Mengurangi kedua ruas dengan 3 tidak membalik tanda; hasilnya x ≤ 5.'], [r`V≤#11#`, 'Kedua ruas harus dikurangi 3, bukan ditambah 3.']],
    check: [['titik tertutup (penuh) di 5', /tertutup|penuh|termasuk|diarsir|hitam|bulat penuh/], ['arah ke kiri (nilai kurang dari 5)', /kiri/]],
    conclusion: ['HP = {x | x ≤ 5, x ∈ ℝ}; 5 memenuhi, 6 tidak', [r`V≤#5#`]],
    context: /hp|himpunan|real|kiri|tertutup|memenuhi/,
    answer: 'x ≤ 5, HP = {x | x ≤ 5, x ∈ ℝ}. Titik batas 5 digambar bulatan penuh (termasuk) dengan arah panah ke kiri. x = 5 memenuhi (8 ≤ 8), x = 6 tidak memenuhi (9 ≤ 8 salah).',
    solution: [
      'Diketahui x + 3 ≤ 8 dengan x bilangan real. Ditanyakan HP, titik batas dan arah pada garis bilangan, serta uji nilai 5 dan 6.',
      'Rencana: kurangi kedua ruas dengan 3 (tanda tetap ≤), lalu uji nilai 5 dan 6 dengan substitusi, kemudian gambarkan pada garis bilangan.',
      'x + 3 − 3 ≤ 8 − 3 → x ≤ 5. Uji x = 5: 5 + 3 = 8 ≤ 8 (benar). Uji x = 6: 6 + 3 = 9 ≤ 8 (salah). HP = {x | x ≤ 5, x ∈ ℝ}.',
      'Karena 5 memenuhi, titik batas 5 digambar bulatan penuh (tertutup); karena semua bilangan real kurang dari 5 juga memenuhi, arsiran/panah mengarah ke kiri. Hasil uji (5 memenuhi, 6 tidak) cocok dengan HP. Kesimpulan: HP = {x | x ≤ 5, x ∈ ℝ}.'
    ]
  },
  e6: {
    known: [['beban kurang dari 300 kg', r`#300#`], ['b ≥ 0 (beban tidak negatif)', [r`V≥0`, /tidak negatif|≥0/]], ['nilai uji 280 kg dan 300 kg', r`#280#`]],
    asked: [['pertidaksamaan untuk beban b', /pertidaksamaan|model|tanda/], ['apakah 280 kg dan 300 kg memenuhi', /memenuhi|apakah|uji|boleh/], ['penjelasan garis bilangan', /garis/]],
    variable: ['b = beban lift (kg)', /beban|berat|kg/],
    strategy: ['menerjemahkan "kurang dari" menjadi <, lalu menguji nilai dan menggambar garis bilangan', /kurang dari|tanda|uji|substitusi|garis|bandingkan|terjemah|ubah/],
    model: ['0 ≤ b < 300', [r`V<#300#`, r`#300#>V`]],
    modelWrong: [[r`V≤#300#`, '"Kurang dari 300 kg" tidak termasuk 300, jadi tandanya <, bukan ≤.'], [r`V>#300#|V≥#300#`, '"Kurang dari" berarti batas atas, tanda yang tepat <.']],
    steps: [['menuliskan pertidaksamaan 0 ≤ b < 300', [r`V<#300#`]]],
    result: [['280 < 300 benar → 280 kg memenuhi', [r`#280#<#300#`, R(ok(280))]], ['300 < 300 salah → 300 kg tidak memenuhi', [r`#300#<#300#`, r`#300#[^.\n]{0,40}(tidak|bukan|salah)`]]],
    wrong: [[R(okTight(300, 'memenuhi|boleh|aman')), 'Beban 300 kg tidak memenuhi karena 300 < 300 salah (300 tidak kurang dari 300).']],
    check: [['garis bilangan: titik tertutup di 0, titik terbuka di 300, diarsir di antaranya', [/terbuka|kosong|berlubang/, /tertutup|penuh/, /antara|0 (sampai|hingga)/]]],
    conclusion: ['280 kg memenuhi, 300 kg tidak memenuhi', [R(ok(280)), r`#280#<#300#`]],
    context: /kg|lift|beban|300/,
    answer: 'Pertidaksamaan: 0 ≤ b < 300 (b dalam kg). 280 kg memenuhi karena 280 < 300; 300 kg tidak memenuhi karena 300 < 300 salah. Garis bilangan: titik tertutup di 0, titik terbuka (kosong) di 300, daerah di antaranya diarsir.',
    solution: [
      'Diketahui: lift hanya boleh membawa beban kurang dari 300 kg, beban b ≥ 0. Ditanyakan: pertidaksamaan untuk b, apakah 280 kg dan 300 kg memenuhi, dan penjelasan garis bilangannya.',
      'b = beban lift dalam kg. "Kurang dari 300" berarti 300 tidak termasuk → b < 300. Beban tidak mungkin negatif → b ≥ 0. Gabungannya 0 ≤ b < 300. Lalu uji nilai dengan substitusi.',
      'Uji b = 280: 280 < 300 benar → memenuhi. Uji b = 300: 300 < 300 salah → tidak memenuhi (300 tepat di batas, tetapi batasnya tidak termasuk).',
      'Garis bilangan: titik tertutup (penuh) di 0 karena b ≥ 0, titik terbuka (kosong) di 300 karena tanda <, dan daerah di antara 0 dan 300 diarsir. Hasil uji sesuai gambar: 280 ada di daerah arsiran, 300 tidak. Kesimpulan: 280 kg memenuhi, 300 kg tidak memenuhi.'
    ]
  },
  e7: {
    known: [['uang Sari Rp24.000', r`#24000#`], ['harga satu buku Rp5.000', r`#5000#`]],
    asked: [['himpunan banyak buku yang dapat dibeli', /himpunan|hp|banyak buku|berapa/], ['jumlah buku maksimal', /maksimal|paling banyak|terbanyak/]],
    variable: ['x = banyak buku yang dibeli (bilangan cacah)', /buku/],
    strategy: ['menyusun pertidaksamaan biaya ≤ uang, lalu membagi dengan harga buku', /bagi|operasi|pertidaksamaan|kedua ruas|ruas/],
    model: ['5.000x ≤ 24.000', [r`5000V≤#24000#`, r`#24000#≥5000V`]],
    modelWrong: [[r`5000V<#24000#`, 'Biaya boleh sama dengan uang yang dimiliki, jadi tandanya ≤.'], [r`5000V(≥|>)#24000#`, 'Biaya tidak boleh melebihi uang, jadi tandanya ≤, bukan ≥.'], [r`5000V=#24000#`, 'Masalah batas uang dimodelkan dengan pertidaksamaan, bukan persamaan.']],
    steps: [['membagi kedua ruas dengan 5.000: x ≤ 4,8', [r`V≤#4.8#`, r`#24000#/#5000#`, r`#4.8#`]], ['HP = {0, 1, 2, 3, 4}', [set(0, 1, 2, 3, 4)]]],
    result: [['jumlah maksimal 4 buku', [r`#4#\s*buku`, r`(maksimal|paling banyak|terbanyak)[^.\n]{0,20}#4#`, r`V=#4#`]]],
    wrong: [[r`#5#\s*buku|(maksimal|paling banyak)[^.\n]{0,15}#5#`, 'x ≤ 4,8 tidak boleh dibulatkan ke atas: 5 buku = Rp25.000, melebihi Rp24.000.'], [r`#4.8#\s*buku`, 'Banyak buku harus bilangan cacah; 4,8 buku tidak mungkin.'], [set(0, 1, 2, 3, 4, 5), 'Nilai 5 tidak termasuk HP karena 5 × 5.000 = 25.000 > 24.000.']],
    check: [['4 buku: 4 × 5.000 = Rp20.000 ≤ Rp24.000', [r`#20000#`]], ['5 buku: 5 × 5.000 = Rp25.000 > Rp24.000', [r`#25000#`]]],
    conclusion: ['HP = {0, 1, 2, 3, 4}, paling banyak 4 buku', [r`#4#\s*buku`, r`(maksimal|paling banyak|terbanyak)[^.\n]{0,20}#4#`]],
    context: /buku/,
    answer: 'Model 5.000x ≤ 24.000 → x ≤ 4,8. Himpunan banyak buku = {0, 1, 2, 3, 4}; jumlah maksimal 4 buku.',
    solution: [
      'Diketahui uang Sari Rp24.000 dan harga satu buku Rp5.000. Ditanyakan himpunan banyak buku yang dapat dibeli dan jumlah maksimalnya.',
      'Misalkan x = banyak buku (bilangan cacah). Biaya 5.000x tidak boleh melebihi 24.000. Model: 5.000x ≤ 24.000. Strategi: bagi kedua ruas dengan 5.000 (positif, tanda tetap).',
      '5.000x : 5.000 ≤ 24.000 : 5.000 → x ≤ 4,8. Karena x bilangan cacah, HP = {0, 1, 2, 3, 4}. Nilai 4,8 tidak dibulatkan ke atas menjadi 5.',
      'Periksa: 4 buku → 4 × 5.000 = Rp20.000 ≤ Rp24.000 (cukup, sisa Rp4.000). 5 buku → Rp25.000 > Rp24.000 (tidak cukup). Kesimpulan: HP = {0, 1, 2, 3, 4} dan Sari dapat membeli paling banyak 4 buku.'
    ]
  },
  e8: {
    known: [['tabungan awal Rp36.000', r`#36000#`], ['menabung Rp16.000 per minggu', r`#16000#`], ['harga tas Rp132.000', r`#132000#`]],
    asked: [['banyak minggu paling sedikit', /minggu/]],
    variable: ['x = banyak minggu menabung', /minggu/],
    strategy: ['menyusun pertidaksamaan tabungan ≥ harga tas, mengurangi tabungan awal, lalu membagi', /kurang|bagi|operasi|pertidaksamaan|kedua ruas|ruas/],
    model: ['36.000 + 16.000x ≥ 132.000', [r`#36000#\+16000V≥#132000#`, r`16000V\+#36000#≥#132000#`, r`#132000#≤#36000#\+16000V`, r`#132000#≤16000V\+#36000#`]],
    modelWrong: [[r`(#36000#\+16000V|16000V\+#36000#)(≤|<)#132000#`, 'Tabungan harus mencapai paling sedikit harga tas, jadi tandanya ≥.'], [r`(?<![\d+])16000V≥#132000#`, 'Tabungan awal Rp36.000 belum dimasukkan ke dalam model.']],
    steps: [['mengurangi kedua ruas dengan 36.000: 16.000x ≥ 96.000', [r`16000V≥#96000#`, r`#132000#-#36000#`, r`#96000#`]]],
    result: [['x ≥ 6 → paling sedikit 6 minggu', [r`V≥#6#`, r`#6#\s*minggu`]]],
    wrong: [[r`#8.25#|#9#\s*minggu|V≥#9#`, 'Tabungan awal Rp36.000 belum diperhitungkan; 132.000 : 16.000 tidak tepat.'], [r`#5#\s*minggu`, '5 minggu hanya menghasilkan 36.000 + 80.000 = Rp116.000, belum cukup.'], [r`#7#\s*minggu`, '6 minggu sudah cukup (tepat Rp132.000), jadi 7 minggu bukan jumlah paling sedikit.'], [r`V≤#6#`, 'Tanda ≥ tidak berubah karena dibagi bilangan positif.']],
    check: [['6 minggu: 36.000 + 6 × 16.000 = Rp132.000 (tercapai)', [r`#36000#\+#96000#`, r`16000\*6|6\*16000|16000\(6\)|6\(16000\)`]], ['5 minggu: Rp116.000 (belum cukup)', [r`#116000#`]]],
    conclusion: ['paling sedikit 6 minggu', [r`#6#\s*minggu`]],
    context: /minggu/,
    answer: 'Model 36.000 + 16.000x ≥ 132.000 → x ≥ 6. Raka perlu menabung paling sedikit 6 minggu.',
    solution: [
      'Diketahui tabungan awal Rp36.000, menabung Rp16.000 setiap minggu, harga tas Rp132.000. Ditanyakan banyak minggu paling sedikit.',
      'Misalkan x = banyak minggu (bilangan cacah). Tabungan setelah x minggu = 36.000 + 16.000x dan harus paling sedikit 132.000. Model: 36.000 + 16.000x ≥ 132.000. Strategi: kurangi kedua ruas dengan 36.000, lalu bagi dengan 16.000.',
      '36.000 + 16.000x − 36.000 ≥ 132.000 − 36.000 → 16.000x ≥ 96.000 → x ≥ 96.000 : 16.000 → x ≥ 6.',
      'Periksa: 6 minggu → 36.000 + 6 × 16.000 = 36.000 + 96.000 = Rp132.000 (cukup). 5 minggu → 36.000 + 80.000 = Rp116.000 (belum cukup). Kesimpulan: Raka perlu menabung paling sedikit 6 minggu.'
    ]
  }
}
