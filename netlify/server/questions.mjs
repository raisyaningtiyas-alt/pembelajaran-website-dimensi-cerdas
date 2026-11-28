// Question texts come from the same content module the browser uses, so the
// grader always sees exactly the 20 questions shown to students.
import { questions, practices } from '../../public/content.js'

export const questionTexts = kind =>
  (kind === 'evaluasi' ? questions : practices[kind.slice(-1)] ?? []).map(q => q.text)
