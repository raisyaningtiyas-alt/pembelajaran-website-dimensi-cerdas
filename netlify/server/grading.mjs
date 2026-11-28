// Deterministic Polya (0–4) grader for Dimensi Cerdas.
// Each of the 20 questions has its own answer key (facts, accepted models, key steps,
// common misconceptions, checks) and a worked solution. Scores are only given for
// evidence actually found in the student's own text; uncertain cases are flagged.
import { keys } from './answer-keys.mjs'

export const INDICATORS = ['Memahami Masalah', 'Merencanakan Penyelesaian', 'Melaksanakan Rencana', 'Memeriksa Kembali']
export const FIELDS = ['Diketahui', 'Ditanyakan', 'Menentukan variabel', 'Menentukan strategi', 'Membuat model matematika', 'Langkah penyelesaian dan perhitungan', 'Pemeriksaan jawaban', 'Kesimpulan akhir']

export const RUBRIC = [
  ['Memahami Masalah', [
    'Tidak menuliskan informasi yang diketahui dan ditanyakan.',
    'Menuliskan informasi yang diketahui atau ditanyakan, tetapi belum tepat.',
    'Menuliskan sebagian informasi yang diketahui dan ditanyakan dengan benar.',
    'Menuliskan informasi yang diketahui dan ditanyakan dengan benar, tetapi belum lengkap.',
    'Menuliskan informasi yang diketahui dan ditanyakan secara benar dan lengkap.'
  ]],
  ['Merencanakan Penyelesaian', [
    'Tidak membuat rencana penyelesaian.',
    'Rencana tidak sesuai masalah.',
    'Rencana mengarah pada jawaban tetapi masih terdapat kekeliruan.',
    'Rencana sesuai tetapi belum lengkap.',
    'Rencana tepat, lengkap, dan sesuai masalah.'
  ]],
  ['Melaksanakan Rencana', [
    'Tidak melakukan proses penyelesaian.',
    'Langkah dan perhitungan tidak tepat.',
    'Sebagian langkah benar tetapi terdapat kesalahan perhitungan atau prosedur.',
    'Langkah sesuai rencana dengan sedikit kesalahan.',
    'Seluruh langkah benar dan hasil tepat.'
  ]],
  ['Memeriksa Kembali', [
    'Tidak melakukan pemeriksaan kembali.',
    'Pemeriksaan tidak sesuai hasil penyelesaian.',
    'Memeriksa sebagian proses atau hasil tetapi kesimpulan belum tepat.',
    'Pemeriksaan benar tetapi penjelasan atau kesimpulan belum lengkap.',
    'Pemeriksaan proses dan hasil serta kesimpulan benar dan lengkap.'
  ]]
]

export const QUESTION_IDS = {
  'latihan-A': ['a1', 'a2', 'a3'],
  'latihan-B': ['b1', 'b2', 'b3'],
  'latihan-C': ['c1', 'c2', 'c3'],
  'latihan-D': ['d1', 'd2', 'd3'],
  evaluasi: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8']
}

/** Normalise student text so equivalent notations compare equally. */
export function norm(text) {
  let s = String(text ?? '').toLowerCase()
  s = s.replace(/²/g, '^2').replace(/³/g, '^3').normalize('NFKC')
  s = s.replace(/[−–—‒]/g, '-').replace(/[×·∙✕]/g, '*').replace(/÷/g, '/')
  s = s.replace(/<=|=</g, '≤').replace(/>=|=>/g, '≥').replace(/[≦⩽]/g, '≤').replace(/[≧⩾]/g, '≥')
  s = s.replace(/\brp\.?\s*/g, '')
  for (let i = 0; i < 2; i++) s = s.replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1')
  s = s.replace(/(\d+(?:[.,]\d+)?)\s*ribu/g, (_, a) => String(Math.round(parseFloat(a.replace(',', '.')) * 1000)))
  s = s.replace(/(\d),-/g, '$1').replace(/(\d),00(?!\d)/g, '$1')
  s = s.replace(/(\d[a-z]?|\))\s*:\s*(?=\(?-?\d)/g, '$1/')
  s = s.replace(/(\d)[ \t]*x[ \t]*(?=\d)/g, '$1*')
  s = s.replace(/[ \t]*([=+\-*/<>≤≥()^{}])[ \t]*/g, '$1')
  s = s.replace(/(\d)\*(?=[a-z](?![a-z]))/g, '$1')
  s = s.replace(/(\d)[ \t]+(?=[a-z](?![a-z]))/g, '$1')
  return s.replace(/[ \t\r\f\v]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n+/g, '\n').trim()
}

const VAR_RE = /(?<![a-z])[a-z](?![a-z])/
const MATH_WORDS = /variabel|persamaan|pertidaksamaan|kurang|tambah|bagi|kali|ruas|model|misal|jadi|maka|nilai|hasil|himpunan|periksa|substitusi|koefisien|konstanta|tanda|garis|batas|uji|maksimal|minimal|paling/

const tokens = s => new Set(norm(s).split(/[^a-z0-9≤≥<>=+\-*/^]+/).filter(t => t.length >= 2))
const any = (re, text) => (Array.isArray(re) ? re : [re]).some(x => x.test(text))
const list = items => items.length ? items.join('; ') : '—'

function relevant(text, qTokens) {
  if (!text) return false
  if (/\d/.test(text) || /[<>≤≥=]/.test(text) || MATH_WORDS.test(text)) return true
  for (const t of tokens(text)) if (t.length >= 4 && qTokens.has(t)) return true
  return false
}
// True when the text is essentially the question pasted back: it covers almost every
// question word and adds almost nothing of its own.
function isCopy(raw, qTokens) {
  const t = tokens(raw)
  if (t.size < 5) return false
  let shared = 0
  for (const x of t) if (qTokens.has(x)) shared++
  return shared / t.size >= 0.9 && shared / qTokens.size >= 0.85
}
function match(items, text) {
  const ok = [], miss = []
  for (const [label, re] of items) (any(re, text) ? ok : miss).push(label)
  return { ok, miss, frac: items.length ? ok.length / items.length : 1 }
}
const wrongs = (items, text) => (items ?? []).filter(([re]) => re.test(text)).map(([, msg]) => msg)

function understand(key, ans, qTokens) {
  const raw = [ans[0], ans[1]].join('\n'), text = norm(raw)
  const ind = { name: INDICATORS[0] }
  if (!text) return { ...ind, score: 0, correct: '—', incorrect: 'Kolom Diketahui dan Ditanyakan kosong.', cause: 'Informasi dari soal belum ditulis.', advice: `Tuliskan yang diketahui (${key.known.map(k => k[0]).join(', ')}) dan yang ditanyakan (${key.asked.map(k => k[0]).join(', ')}).` }
  if (!relevant(text, qTokens)) return { ...ind, score: 0, correct: '—', incorrect: 'Isi kolom tidak berkaitan dengan soal.', cause: 'Tulisan pada kolom Diketahui/Ditanyakan tidak memuat informasi soal.', advice: 'Baca soal kembali lalu pilah informasi dan pertanyaannya.' }
  const k = match(key.known, text), a = match(key.asked, text)
  let score = k.frac === 1 && a.frac === 1 ? 4 : k.frac >= 0.5 && a.frac >= 0.5 ? 3 : (k.ok.length || a.ok.length) ? 2 : 1
  const notes = []
  if (!norm(ans[0])) notes.push('Kolom Diketahui kosong.')
  if (!norm(ans[1])) notes.push('Kolom Ditanyakan kosong.')
  const dumped = isCopy(ans[0], qTokens) && (!norm(ans[1]) || norm(ans[1]) === norm(ans[0]))
  if (dumped && score > 2) { score = 2; notes.push('Isi kolom hanya menyalin soal tanpa memilah informasi yang diketahui dan ditanyakan.') }
  const missing = [...k.miss.map(x => 'diketahui: ' + x), ...a.miss.map(x => 'ditanyakan: ' + x)]
  return {
    ...ind, score,
    correct: list([...k.ok, ...a.ok]),
    incorrect: list([...missing.map(x => 'Belum ditulis/kurang tepat — ' + x), ...notes]),
    cause: score === 4 ? 'Tidak ada kesalahan pada tahap ini.' : score === 1 ? 'Informasi yang ditulis belum sesuai dengan data soal.' : `Pada kolom Diketahui/Ditanyakan masih ada informasi yang belum lengkap: ${missing.join(', ') || notes.join(' ')}`,
    advice: score === 4 ? 'Pertahankan kebiasaan menulis semua data beserta satuannya.' : 'Tulis setiap data soal beserta satuannya, lalu tulis pertanyaan soal dengan kalimatmu sendiri.'
  }
}

function plan(key, ans, qTokens) {
  const raw = [ans[2], ans[3], ans[4]].join('\n'), text = norm(raw)
  const ind = { name: INDICATORS[1] }
  if (!text) return { ...ind, score: 0, correct: '—', incorrect: 'Kolom variabel, strategi, dan model kosong.', cause: 'Rencana penyelesaian belum dibuat.', advice: `Tentukan arti variabel, pilih strategi, lalu tulis model: ${key.model[0]}.` }
  if (!relevant(text, qTokens) || isCopy(raw, qTokens)) return { ...ind, score: isCopy(raw, qTokens) ? 1 : 0, correct: '—', incorrect: isCopy(raw, qTokens) ? 'Kolom rencana hanya menyalin soal.' : 'Isi kolom tidak berkaitan dengan soal.', cause: 'Belum ada variabel, strategi, atau model matematika yang sesuai.', advice: `Tulis arti variabel dan model ${key.model[0]}.` }
  const v = !key.variable || (VAR_RE.test(text) && key.variable[1].test(text))
  const st = key.strategy[1].test(text)
  const m = any(key.model[1], text)
  const mw = wrongs(key.modelWrong, text)
  let score
  if (m && v && st && !mw.length) score = 4
  else if (m && (v || st)) score = 3
  else if (m) score = 2
  else if (v || st) score = 2
  else score = 1
  const ok = [], bad = []
  if (key.variable) (v ? ok : bad).push(key.variable[0])
  ;(st ? ok : bad).push('strategi: ' + key.strategy[0])
  ;(m ? ok : bad).push('model: ' + key.model[0])
  return {
    ...ind, score,
    correct: list(ok),
    incorrect: list([...bad.map(x => 'Belum ada/kurang tepat — ' + x), ...mw]),
    cause: score === 4 ? 'Tidak ada kesalahan pada tahap ini.' : mw.length ? `Pada kolom Membuat model matematika: ${mw.join(' ')}` : !m ? `Model matematika yang tepat (${key.model[0]}) belum ditemukan pada kolom rencana.` : `Rencana belum lengkap: ${bad.join(', ')}.`,
    advice: score === 4 ? 'Rencana sudah tepat.' : `Jelaskan arti variabel beserta satuannya, tuliskan strategi (${key.strategy[0]}), lalu susun model ${key.model[0]}.`,
    _modelFound: m
  }
}

function execute(key, ans, qTokens) {
  const raw = ans[5] ?? '', text = norm(raw)
  const ind = { name: INDICATORS[2] }
  if (!text) return { ...ind, score: 0, correct: '—', incorrect: 'Kolom Langkah penyelesaian kosong.', cause: 'Proses penyelesaian belum ditulis.', advice: 'Tuliskan setiap langkah operasi pada kedua ruas sampai memperoleh hasil.' }
  if (!relevant(text, qTokens) || isCopy(raw, qTokens)) return { ...ind, score: 0, correct: '—', incorrect: isCopy(raw, qTokens) ? 'Kolom langkah hanya menyalin soal.' : 'Isi kolom tidak berkaitan dengan soal.', cause: 'Belum ada proses penyelesaian.', advice: 'Tuliskan langkah perhitungan sesuai model yang direncanakan.' }
  const s = match(key.steps, text), r = match(key.result, text)
  const w = wrongs(key.wrong, text)
  const result = r.frac === 1
  let score
  if (result && s.frac === 1 && !w.length) score = 4
  else if (result && s.frac >= 0.5) score = 3
  else if (!result && s.frac === 1 && !w.length) score = 3
  else if (result || s.ok.length || r.ok.length) score = 2
  else score = 1
  const notes = []
  if (result && s.frac < 0.5) notes.push('Hasil ditulis tanpa langkah perhitungan yang lengkap.')
  return {
    ...ind, score,
    correct: list([...s.ok, ...r.ok.map(x => 'hasil: ' + x)]),
    incorrect: list([...s.miss.map(x => 'Langkah belum ada/kurang tepat — ' + x), ...r.miss.map(x => 'Hasil belum tepat — seharusnya ' + x), ...w, ...notes]),
    cause: score === 4 ? 'Tidak ada kesalahan pada tahap ini.' : w.length ? `Pada kolom Langkah penyelesaian: ${w.join(' ')}` : !result ? `Hasil yang benar (${key.result.map(x => x[0]).join('; ')}) belum diperoleh pada kolom Langkah penyelesaian.` : `Langkah berikut belum ditunjukkan: ${s.miss.join(', ')}.`,
    advice: score === 4 ? 'Langkah sudah runtut.' : 'Tuliskan operasi yang sama pada kedua ruas di setiap baris dan hitung ulang setiap hasil.',
    _result: result
  }
}

function lookBack(key, ans, qTokens) {
  const raw = [ans[6], ans[7]].join('\n'), text = norm(raw), concl = norm(ans[7]) || norm(ans[6])
  const ind = { name: INDICATORS[3] }
  if (!text) return { ...ind, score: 0, correct: '—', incorrect: 'Kolom Pemeriksaan dan Kesimpulan kosong.', cause: 'Hasil belum diperiksa dan belum disimpulkan.', advice: `Periksa hasil (${key.check.map(c => c[0]).join('; ')}) lalu tulis kesimpulan.` }
  if (!relevant(text, qTokens) || isCopy(raw, qTokens)) return { ...ind, score: 0, correct: '—', incorrect: isCopy(raw, qTokens) ? 'Kolom pemeriksaan hanya menyalin soal.' : 'Isi kolom tidak berkaitan dengan soal.', cause: 'Belum ada pemeriksaan kembali.', advice: 'Substitusikan hasil ke soal semula lalu tulis kesimpulan.' }
  const c = match(key.check, text)
  const checkOK = c.ok.length > 0
  const conclOK = any(key.conclusion[1], concl)
  const ctx = key.context.test(concl)
  const w = wrongs(key.wrong, concl)
  const conclWrong = !conclOK && w.length > 0
  let score
  if (checkOK && conclOK && ctx && !w.length) score = 4
  else if (checkOK && conclOK) score = 3
  else if (checkOK && !conclWrong && !norm(ans[7])) score = 3
  else if (checkOK || conclOK) score = 2
  else score = 1
  const ok = [...c.ok], bad = []
  if (conclOK) ok.push('kesimpulan: ' + key.conclusion[0]); else bad.push('Kesimpulan belum tepat — seharusnya ' + key.conclusion[0])
  if (!checkOK) bad.push('Belum ada pemeriksaan, misalnya: ' + key.check.map(x => x[0]).join('; '))
  if (conclOK && !ctx) bad.push('Kesimpulan belum menyebut konteks/satuan soal.')
  if (!norm(ans[7])) bad.push('Kolom Kesimpulan akhir kosong.')
  return {
    ...ind, score,
    correct: list(ok),
    incorrect: list([...bad, ...w]),
    cause: score === 4 ? 'Tidak ada kesalahan pada tahap ini.' : conclWrong ? `Pada kolom Kesimpulan: ${w.join(' ')}` : !checkOK ? 'Hasil belum diuji kembali ke soal semula.' : 'Kesimpulan belum lengkap atau belum sesuai pertanyaan.',
    advice: score === 4 ? 'Pemeriksaan sudah lengkap.' : `Substitusikan hasil ke soal semula, lalu tulis kesimpulan lengkap: ${key.answer}`
  }
}

export function gradeQuestion(id, question, answers) {
  const key = keys[id]
  const ans = Array.from({ length: 8 }, (_, i) => String(answers?.[i] ?? ''))
  const qTokens = tokens(question)
  const parts = [understand(key, ans, qTokens), plan(key, ans, qTokens), execute(key, ans, qTokens), lookBack(key, ans, qTokens)]
  const reasons = []
  const groups = [[0, 1], [2, 3, 4], [5], [6, 7]]
  parts.forEach((p, i) => {
    const len = groups[i].map(f => ans[f].trim()).join(' ').length
    if (p.score <= 1 && len >= 60 && p.incorrect !== 'Isi kolom tidak berkaitan dengan soal.') reasons.push(`${p.name}: jawaban cukup panjang tetapi tidak cocok dengan pola kunci; mungkin memakai penulisan atau cara lain.`)
  })
  if (parts[2]._result && !parts[1]._modelFound) reasons.push('Hasil akhir benar tetapi model matematika tidak dikenali; periksa kemungkinan cara penyelesaian alternatif.')
  if (!parts[2]._result && any(key.result.flatMap(r => r[1]), norm(ans.join('\n'))) && parts[2].score >= 1) reasons.push('Hasil yang benar muncul di kolom lain, bukan pada kolom Langkah penyelesaian.')
  const indicators = parts.map(({ _modelFound, _result, ...p }, k) => ({ ...p, level: RUBRIC[k][1][p.score] }))
  return {
    score: indicators.reduce((s, p) => s + p.score, 0),
    max: 16,
    needsReview: reasons.length > 0,
    reviewReasons: reasons,
    indicators
  }
}

export function solutionsFor(kind) {
  return (QUESTION_IDS[kind] ?? []).map(id => ({ answer: keys[id].answer, steps: keys[id].solution }))
}

export function gradeAttempt(kind, questionTexts, answers) {
  const ids = QUESTION_IDS[kind]
  const items = ids.map((id, i) => gradeQuestion(id, questionTexts[i], answers?.[i]))
  const scores = items.map(it => it.indicators.map(p => p.score))
  const total = items.reduce((s, it) => s + it.score, 0)
  const max = ids.length * 16
  const pct = (a, b) => Math.round((a / b) * 1000) / 10
  const needsReview = items.some(it => it.needsReview)
  return {
    state: 'complete',
    version: 2,
    method: 'Penilaian otomatis berbasis kunci jawaban dan rubrik Polya 0–4',
    gradedAt: new Date().toISOString(),
    total, max, value: pct(total, max),
    status: needsReview ? 'Dinilai otomatis · ada soal yang ditandai perlu pemeriksaan guru' : 'Dinilai otomatis',
    needsReview,
    scores,
    items,
    indicators: INDICATORS.map((name, k) => {
      const score = scores.reduce((s, q) => s + q[k], 0)
      return { name, score, max: ids.length * 4, value: pct(score, ids.length * 4) }
    }),
    topics: kind === 'evaluasi'
      ? ['A', 'B', 'C', 'D'].map((topic, t) => {
          const score = items.slice(t * 2, t * 2 + 2).reduce((s, it) => s + it.score, 0)
          return { topic, score, max: 32, value: pct(score, 32) }
        })
      : []
  }
}
