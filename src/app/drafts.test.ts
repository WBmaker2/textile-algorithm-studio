import { afterEach, describe, expect, test } from 'vitest'
import { plainWeave } from '../engine/weaveModel'
import {
  clearLessonDraft,
  loadLessonDraft,
  saveLessonDraft,
  type LessonDraft,
} from './drafts'

afterEach(() => {
  window.localStorage.clear()
})

const draft: LessonDraft = {
  schemaVersion: 1,
  started: true,
  prediction: 'alternate',
  matrix: plainWeave(4),
  warpDye: 'indigo',
  weftDye: 'rust',
  view: 'section',
  showRule: true,
  didObserve: true,
  didEdit: true,
  structureReviewed: true,
  didInspect: false,
  didSaveResult: false,
  wovenUntil: 2,
  explanation: '대각선이 보입니다.',
}

describe('수업 초안 자동 저장', () => {
  test('격자·색·단계·설명을 한 기기에 저장하고 복원한다', () => {
    expect(saveLessonDraft(draft)).toBe(true)
    expect(loadLessonDraft()).toEqual(draft)
  })

  test('손상되었거나 지원하지 않는 데이터는 복원하지 않는다', () => {
    window.localStorage.setItem(
      'textile-algorithm-studio:draft',
      JSON.stringify({ ...draft, matrix: [[true]], view: 'unknown' }),
    )

    expect(loadLessonDraft()).toBeNull()
  })

  test('명시적으로 처음으로 돌아가면 초안만 지운다', () => {
    saveLessonDraft(draft)

    expect(clearLessonDraft()).toBe(true)
    expect(loadLessonDraft()).toBeNull()
  })
})
