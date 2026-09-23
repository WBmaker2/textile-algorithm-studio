export type StageState = 'done' | 'current' | 'todo'

export const STAGE_NAMES = ['관찰', '설계', '구조', '검사', '결과'] as const

export function getStageStates(completed: readonly boolean[]): StageState[] {
  const firstOpen = completed.findIndex((item) => !item)
  return STAGE_NAMES.map((_, index) =>
    firstOpen === -1 || index < firstOpen
      ? 'done'
      : index === firstOpen
        ? 'current'
        : 'todo',
  )
}
