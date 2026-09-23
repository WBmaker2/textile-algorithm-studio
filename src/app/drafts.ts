import { isValidMatrix } from './records'
import { DYES } from './palette'
import type { View } from './StructurePanel'

const DRAFT_KEY = 'textile-algorithm-studio:draft'

export type LessonDraft = {
  schemaVersion: 1
  started: true
  prediction: string
  matrix: boolean[][]
  warpDye: string
  weftDye: string
  view: View
  showRule: boolean
  didObserve: boolean
  didEdit: boolean
  structureReviewed: boolean
  didInspect: boolean
  didSaveResult: boolean
  wovenUntil: number | null
  explanation: string
}

export function loadLessonDraft(): LessonDraft | null {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY)
    if (!raw) return null
    const value: unknown = JSON.parse(raw)
    return isLessonDraft(value) ? value : null
  } catch {
    return null
  }
}

export function saveLessonDraft(draft: LessonDraft): boolean {
  try {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
    return true
  } catch {
    return false
  }
}

export function clearLessonDraft(): boolean {
  try {
    window.localStorage.removeItem(DRAFT_KEY)
    return true
  } catch {
    return false
  }
}

function isLessonDraft(value: unknown): value is LessonDraft {
  if (!value || typeof value !== 'object') return false
  const draft = value as Partial<LessonDraft>
  return (
    draft.schemaVersion === 1 &&
    draft.started === true &&
    typeof draft.prediction === 'string' &&
    isValidMatrix(draft.matrix) &&
    isDye(draft.warpDye) &&
    isDye(draft.weftDye) &&
    isView(draft.view) &&
    typeof draft.showRule === 'boolean' &&
    typeof draft.didObserve === 'boolean' &&
    typeof draft.didEdit === 'boolean' &&
    typeof draft.structureReviewed === 'boolean' &&
    typeof draft.didInspect === 'boolean' &&
    typeof draft.didSaveResult === 'boolean' &&
    (draft.wovenUntil === null ||
      (typeof draft.wovenUntil === 'number' &&
        Number.isInteger(draft.wovenUntil) &&
        draft.wovenUntil >= 1 &&
        draft.wovenUntil <= draft.matrix.length)) &&
    typeof draft.explanation === 'string'
  )
}

function isDye(value: unknown): value is string {
  return typeof value === 'string' && DYES.some((dye) => dye.id === value)
}

function isView(value: unknown): value is View {
  return value === 'crossing' || value === 'section' || value === 'loom'
}
