import { describe, expect, test } from 'vitest'
import { getStageStates } from './lessonProgress'

describe('실제 행동을 반영하는 학습 단계', () => {
  test('첫 미완료 행동만 현재 단계로, 이후는 아직 단계로 표시한다', () => {
    expect(getStageStates([true, true, false, false, false])).toEqual([
      'done',
      'done',
      'current',
      'todo',
      'todo',
    ])
  })

  test('결과 저장까지 완료되면 모든 단계가 완료된다', () => {
    expect(getStageStates([true, true, true, true, true])).toEqual([
      'done',
      'done',
      'done',
      'done',
      'done',
    ])
  })

  test('아직 관찰하지 않았으면 관찰부터 시작한다', () => {
    expect(getStageStates([false, false, false, false, false])[0]).toBe('current')
  })
})
