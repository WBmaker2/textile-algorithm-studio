import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { App } from './App'

beforeEach(() => {
  window.localStorage.clear()
})

afterEach(cleanup)

describe('학생의 단계별 다음 행동', () => {
  test('관찰 표를 열고 설계한 뒤에만 구조 확인 단계가 열린다', () => {
    const { container } = render(<App />)

    fireEvent.click(
      screen.getByRole('button', { name: /두 실이 교차마다 번갈아/ }),
    )
    const start = screen.getByRole('button', { name: '직조 공방 시작' })
    expect(start.className).toContain('button--pulse')
    fireEvent.click(start)

    const observe = screen.getByRole('button', { name: '평직 규칙표 보기' })
    expect(observe.className).toContain('button--pulse')
    fireEvent.click(observe)
    expect(screen.getByRole('cell', { name: /씨실 1, 날실 1/ })).toBeTruthy()

    fireEvent.click(
      screen.getByRole('button', { name: '씨실 1, 날실 1, 씨실이 위' }),
    )
    expect(screen.getByRole('button', { name: '옆 단면 살펴보기' })).toBeTruthy()
    expect(container.querySelectorAll('.stages__item')[2].getAttribute('data-state')).toBe(
      'current',
    )
  })

  test('설명을 저장한 뒤 구조 보기만 바꿔도 완료 상태를 유지한다', () => {
    const { container } = render(<App />)
    fireEvent.click(
      screen.getByRole('button', { name: /두 실이 교차마다 번갈아/ }),
    )
    fireEvent.click(screen.getByRole('button', { name: '직조 공방 시작' }))
    fireEvent.click(screen.getByRole('button', { name: '평직 규칙표 보기' }))
    fireEvent.click(
      screen.getByRole('button', { name: '씨실 1, 날실 1, 씨실이 위' }),
    )
    fireEvent.click(screen.getByRole('button', { name: '옆 단면 살펴보기' }))
    fireEvent.click(screen.getByRole('button', { name: '뜀실 검사' }))
    fireEvent.click(screen.getByRole('button', { name: '결과 설명 적기' }))
    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: '위아래가 바뀌는 규칙을 확인했다.' },
    })
    fireEvent.click(screen.getByRole('button', { name: '설명 저장하기' }))

    expect(
      [...container.querySelectorAll('.stages__item')].every(
        (item) => item.getAttribute('data-state') === 'done',
      ),
    ).toBe(true)

    fireEvent.click(screen.getByRole('button', { name: '옆 단면 바로 보기' }))

    expect(
      [...container.querySelectorAll('.stages__item')].every(
        (item) => item.getAttribute('data-state') === 'done',
      ),
    ).toBe(true)
  })
})
