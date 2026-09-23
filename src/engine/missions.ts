import { inspectWeave } from './floatInspector'
import {
  plainWeave,
  twill22,
  twill22Mirror,
  type Matrix,
} from './weaveModel'

export type MissionId = 'plain' | 'twill' | 'stripe'

export type MissionCheck = {
  pass: boolean
  detail: string
}

export function checkPlain(matrix: Matrix): MissionCheck {
  const size = squareSize(matrix)
  if (size === null) return fail('격자가 2~8 크기의 정사각형이 아닙니다.')
  if (!equals(matrix, plainWeave(size))) {
    return fail(
      '교차마다 위아래가 번갈아야 해요. 평직 버튼을 눌러 보고 다른 칸을 한 칸씩 바꿔 보세요.',
    )
  }
  if (inspectWeave(matrix).maxFloat !== 1) {
    return fail(
      '평직은 모든 교차에서 위아래가 바뀌어야 해요. 평직 버튼으로 격자를 다시 맞춰 보세요.',
    )
  }
  return {
    pass: true,
    detail: `${size}×${size} 평직입니다. 모든 실이 1교차마다 엮였습니다.`,
  }
}

export function checkTwill(matrix: Matrix): MissionCheck {
  const size = squareSize(matrix)
  if (size === null) return fail('격자가 2~8 크기의 정사각형이 아닙니다.')
  const mirror = equals(matrix, twill22Mirror(size))
  if (!equals(matrix, twill22(size)) && !mirror) {
    return fail(
      '2칸은 위, 다음 2칸은 아래로 이어지는 대각 줄을 만들어 보세요. 능직 버튼과 비교해도 좋아요.',
    )
  }
  if (inspectWeave(matrix).maxFloat !== 2) {
    return fail(
      '뜀실 길이는 2가 아니에요. 각 실에서 위쪽이 2교차씩 이어지도록 대각 줄을 다시 살펴보세요.',
    )
  }
  return {
    pass: true,
    detail: `${size}×${size} 2:2 능직입니다 (${
      mirror ? '반대 대각' : '오른쪽 대각'
    }). 대각 무늬가 생겼고 결속이 유지됩니다.`,
  }
}

export function checkStripe(matrix: Matrix): MissionCheck {
  const size = squareSize(matrix)
  if (size === null) return fail('격자가 2~8 크기의 정사각형이 아닙니다.')
  const columnStripes = everyIndex(size, (j) => uniformColumn(matrix, j))
  const rowStripes = everyIndex(size, (i) => uniformRow(matrix, i))
  if (!columnStripes && !rowStripes) {
    return fail(
      '아직 같은 상태로 채운 줄이 없어요. 가로나 세로 한 줄을 같은 숫자로 채워 보세요.',
    )
  }
  if (matrix.every((row) => row.every((cell) => cell === matrix[0][0]))) {
    return fail(
      '모든 칸이 같은 숫자라 줄무늬가 아니에요. 다른 줄 하나를 반대로 바꿔 줄무늬를 만들어 보세요.',
    )
  }
  return {
    pass: true,
    detail: `${
      columnStripes ? '세로' : '가로'
    } 줄무늬입니다. 통째로 한 상태인 줄은 결속 부족 경고를 함께 확인하세요.`,
  }
}

export const MISSION_CHECKS: Record<MissionId, (matrix: Matrix) => MissionCheck> = {
  plain: checkPlain,
  twill: checkTwill,
  stripe: checkStripe,
}

function fail(detail: string): MissionCheck {
  return { pass: false, detail }
}

function squareSize(matrix: Matrix): number | null {
  const size = matrix.length
  if (size < 2 || size > 8) return null
  const valid = matrix.every(
    (row) =>
      row.length === size && row.every((cell) => typeof cell === 'boolean'),
  )
  return valid ? size : null
}

function equals(a: Matrix, b: Matrix): boolean {
  return (
    a.length === b.length &&
    a.every((row, i) => row.every((cell, j) => cell === b[i][j]))
  )
}

function uniformColumn(matrix: Matrix, col: number): boolean {
  return matrix.every((row) => row[col] === matrix[0][col])
}

function uniformRow(matrix: Matrix, row: number): boolean {
  return matrix[row].every((cell) => cell === matrix[row][0])
}

function everyIndex(size: number, predicate: (index: number) => boolean) {
  return Array.from({ length: size }, (_, index) => index).every(predicate)
}
