
// Dimensi Cerdas API — Vercel + Supabase.
// Stores learners, attempts and reflections in PostgreSQL
// and grades submissions using the Polya rubric.

import postgres from 'postgres'
import { createHash, randomBytes, randomUUID } from 'node:crypto'
import { RUBRIC, QUESTION_IDS, gradeAttempt, solutionsFor } from './grading.mjs'
import { questionTexts } from './questions.mjs'

const db = {
  sql: postgres(process.env.DATABASE_URL, {
    prepare: false,
    ssl: 'require',
    max: 2,
    idle_timeout: 20,
    connect_timeout: 10
  })
}

const COOKIE = 'dc_session'
const MAX_FIELD = 6000

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...headers
    }
  })

const fail = (status, error) => json({ error }, status)

const hash = token =>
  createHash('sha256').update(token).digest('hex')

const parse = v =>
  typeof v === 'string' ? JSON.parse(v) : v

function readCookie(request) {
  const raw = request.headers.get('cookie') ?? ''

  for (const part of raw.split(';')) {
    const [k, ...v] = part.trim().split('=')

    if (k === COOKIE) {
      return decodeURIComponent(v.join('='))
    }
  }

  return null
}

async function currentLearner(request) {
  const token = readCookie(request)

  if (!token) return null

  const rows = await db.sql`
    SELECT id, name, class_name
    FROM dc_learners
    WHERE session_hash = ${hash(token)}
    LIMIT 1
  `

  return rows[0]
    ? {
        id: rows[0].id,
        name: rows[0].name,
        className: rows[0].class_name
      }
    : null
}

const emptyAnswers = kind =>
  QUESTION_IDS[kind].map(() => Array(8).fill(''))

function cleanAnswers(kind, answers) {
  const base = emptyAnswers(kind)

  if (!Array.isArray(answers)) return base

  return base.map((row, i) =>
    row.map((_, f) =>
      String(answers?.[i]?.[f] ?? '').slice(0, MAX_FIELD)
    )
  )
}

function present(row) {
  const submittedAt = row.submitted_at
    ? new Date(row.submitted_at).toISOString()
    : null

  const out = {
    id: row.id,
    kind: row.kind,
    answers: parse(row.answers),
    review: submittedAt ? parse(row.review) : null,
    submittedAt,
    updatedAt: new Date(row.updated_at).toISOString()
  }

  if (submittedAt) {
    out.solutions = solutionsFor(row.kind)
  }

  return out
}

async function gradeAndStore(row) {
  const answers = parse(row.answers)

  const review = gradeAttempt(
    row.kind,
    questionTexts(row.kind),
    answers
  )

  const [updated] = await db.sql`
    UPDATE dc_attempts
    SET review = ${JSON.stringify(review)}::jsonb
    WHERE id = ${row.id}
    RETURNING *
  `

  return updated
}

async function body(request) {
  try {
    return await request.json()
  } catch {
    return {}
  }
}

export default async function handler(request) {
  const url = new URL(request.url)

  const path =
    url.pathname
      .replace(/^\/api/, '')
      .replace(/\/+$/, '') || '/'

  const method = request.method

  try {
    if (path === '/rubric' && method === 'GET') {
      return json({ rubric: RUBRIC })
    }

    if (path === '/session' && method === 'GET') {
      return json({
        learner: await currentLearner(request)
      })
    }

    if (path === '/session' && method === 'POST') {
      const { name, className } = await body(request)

      const n = String(name ?? '').trim().slice(0, 100)
      const c = String(className ?? '').trim().slice(0, 40)

      if (!n || !c) {
        return fail(400, 'Nama lengkap dan kelas wajib diisi.')
      }

      const existing = await currentLearner(request)

      if (existing) {
        await db.sql`
          UPDATE dc_learners
          SET name = ${n}, class_name = ${c}
          WHERE id = ${existing.id}
        `

        return json({
          learner: {
            ...existing,
            name: n,
            className: c
          }
        })
      }

      const token = randomBytes(32).toString('base64url')
      const id = randomUUID()

      await db.sql`
        INSERT INTO dc_learners
          (id, session_hash, name, class_name)
        VALUES
          (${id}, ${hash(token)}, ${n}, ${c})
      `

      return json(
        {
          learner: {
            id,
            name: n,
            className: c
          }
        },
        201,
        {
          'Set-Cookie':
            `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=31536000`
        }
      )
    }

    const learner = await currentLearner(request)

    if (!learner) {
      return fail(
        401,
        'Isi identitas terlebih dahulu dengan memulai latihan atau evaluasi.'
      )
    }

    if (path === '/results' && method === 'GET') {
      let rows = await db.sql`
        SELECT *
        FROM dc_attempts
        WHERE learner_id = ${learner.id}
        ORDER BY updated_at DESC
      `

      rows = await Promise.all(
        rows.map(row =>
          row.submitted_at &&
          parse(row.review)?.state !== 'complete'
            ? gradeAndStore(row)
            : row
        )
      )

      return json({
        learner,
        attempts: rows.map(present)
      })
    }

    if (path === '/attempt' && method === 'POST') {
      const { kind } = await body(request)

      if (!Object.hasOwn(QUESTION_IDS, kind)) {
        return fail(400, 'Jenis pengerjaan tidak dikenal.')
      }

      const [row] = await db.sql`
        INSERT INTO dc_attempts
          (id, learner_id, kind, answers)
        VALUES
          (
            ${randomUUID()},
            ${learner.id},
            ${kind},
            ${JSON.stringify(emptyAnswers(kind))}::jsonb
          )
        RETURNING *
      `

      return json(present(row), 201)
    }

    const m = path.match(
      /^\/attempt\/([0-9a-f-]{36})(\/grade)?$/
    )

    if (m) {
      const [row] = await db.sql`
        SELECT *
        FROM dc_attempts
        WHERE id = ${m[1]}
          AND learner_id = ${learner.id}
        LIMIT 1
      `

      if (!row) {
        return fail(404, 'Pengerjaan tidak ditemukan.')
      }

      if (!m[2] && method === 'PUT') {
        if (row.submitted_at) {
          return json(present(row))
        }

        const { answers, submit } = await body(request)
        const clean = cleanAnswers(row.kind, answers)

        let [updated] = submit
          ? await db.sql`
              UPDATE dc_attempts
              SET
                answers = ${JSON.stringify(clean)}::jsonb,
                submitted_at = now(),
                updated_at = now()
              WHERE id = ${row.id}
              RETURNING *
            `
          : await db.sql`
              UPDATE dc_attempts
              SET
                answers = ${JSON.stringify(clean)}::jsonb,
                updated_at = now()
              WHERE id = ${row.id}
              RETURNING *
            `

        if (submit) {
          updated = await gradeAndStore(updated)
        }

        return json(present(updated))
      }

      if (m[2] && method === 'POST') {
        if (!row.submitted_at) {
          return fail(
            400,
            'Kumpulkan jawaban terlebih dahulu.'
          )
        }

        const existing = parse(row.review)

        return json(
          present(
            existing?.state === 'complete'
              ? row
              : await gradeAndStore(row)
          )
        )
      }
    }

    if (path === '/reflection' && method === 'GET') {
      const rows = await db.sql`
        SELECT answers, created_at
        FROM dc_reflections
        WHERE learner_id = ${learner.id}
        ORDER BY created_at DESC
        LIMIT 1
      `

      return json(
        rows.map(r => ({
          answers: parse(r.answers),
          createdAt: r.created_at
        }))
      )
    }

    if (path === '/reflection' && method === 'POST') {
      const { answers } = await body(request)

      const clean = Array.from(
        { length: 5 },
        (_, i) =>
          String(answers?.[i] ?? '').slice(0, MAX_FIELD)
      )

      await db.sql`
        INSERT INTO dc_reflections
          (id, learner_id, answers)
        VALUES
          (
            ${randomUUID()},
            ${learner.id},
            ${JSON.stringify(clean)}::jsonb
          )
      `

      return json({ ok: true }, 201)
    }

    return fail(404, 'Alamat tidak ditemukan.')

  } catch (err) {
    console.error('Dimensi Cerdas API error:', err?.code ?? err?.name)

    return fail(
      500,
      'Penyimpanan sedang bermasalah. Coba lagi sebentar lagi.'
    )
  }
}
