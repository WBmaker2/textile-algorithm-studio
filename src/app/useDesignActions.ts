import { useState } from 'react'
import {
  plainWeave,
  repeatTo,
  toggleCell,
  twill22,
  twill22Mirror,
  type Matrix,
} from '../engine/weaveModel'
import type { View } from './StructurePanel'

type WarningTarget = {
  thread: 'warp' | 'weft'
  index: number
  start: number
  id: string
}

type Props = {
  matrix: Matrix
  setMatrix: (matrix: Matrix) => void
  didEdit: boolean
  setDidEdit: (value: boolean) => void
  view: View
  setView: (view: View) => void
  setStructureReviewed: (value: boolean) => void
  setDidInspect: (value: boolean) => void
  setDidSaveResult: (value: boolean) => void
  setDraftEnabled: (value: boolean) => void
  setWovenUntil: (value: number | null) => void
  setHighlight: (target: { row: number; col: number } | null) => void
  setActiveWarning: (id: string | null) => void
}

export function useDesignActions({
  matrix,
  setMatrix,
  didEdit,
  setDidEdit,
  view,
  setView,
  setStructureReviewed,
  setDidInspect,
  setDidSaveResult,
  setDraftEnabled,
  setWovenUntil,
  setHighlight,
  setActiveWarning,
}: Props) {
  const [history, setHistory] = useState<Matrix[]>([])
  const [future, setFuture] = useState<Matrix[]>([])
  const [pendingSize, setPendingSize] = useState<number | null>(null)
  const rows = matrix.length
  const cols = matrix[0]?.length ?? 0

  const invalidateAfterEdit = () => {
    setStructureReviewed(false)
    setDidInspect(false)
    setDidSaveResult(false)
    setWovenUntil(null)
    setDraftEnabled(true)
  }

  const commit = (next: Matrix) => {
    setHistory((previous) => [...previous, matrix])
    setFuture([])
    setDidEdit(true)
    invalidateAfterEdit()
    setMatrix(next)
  }

  const toggle = (row: number, col: number) =>
    commit(toggleCell(matrix, row, col))

  const undo = () => {
    if (history.length === 0) return
    setFuture((previous) => [matrix, ...previous])
    setMatrix(history[history.length - 1])
    setHistory((previous) => previous.slice(0, -1))
    setDidEdit(true)
    invalidateAfterEdit()
  }

  const redo = () => {
    if (future.length === 0) return
    setHistory((previous) => [...previous, matrix])
    setMatrix(future[0])
    setFuture((previous) => previous.slice(1))
    setDidEdit(true)
    invalidateAfterEdit()
  }

  const copyRow = () => {
    const next = matrix.map((cells) => [...cells])
    next[1 % rows] = [...matrix[0]]
    commit(next)
  }

  const applyPreset = (preset: 'plain' | 'twill' | 'twillMirror') =>
    commit(
      preset === 'plain'
        ? plainWeave(rows)
        : preset === 'twill'
          ? twill22(rows)
          : twill22Mirror(rows),
    )

  const applySize = (size: number) => {
    const surface = repeatTo(matrix, size)
    commit(Array.from({ length: size }, (_, index) => surface[index].slice(0, size)))
    setHighlight(null)
    setActiveWarning(null)
    setPendingSize(null)
  }

  const requestSize = (size: number) => {
    if (size === rows) return
    if (size < rows) {
      setPendingSize(size)
      return
    }
    applySize(size)
  }

  const changeView = (next: View) => {
    if (next !== view) setView(next)
    if (next !== 'crossing' && didEdit) setStructureReviewed(true)
    setDraftEnabled(true)
  }

  const resetHistory = () => {
    setHistory([])
    setFuture([])
    setPendingSize(null)
  }

  const jumpToWarning = (run: WarningTarget) => {
    const target = {
      row: run.thread === 'weft' ? run.index % rows : run.start % rows,
      col: run.thread === 'warp' ? run.index % cols : run.start % cols,
    }
    setActiveWarning(run.id)
    setHighlight(target)
    changeView('crossing')
    window.requestAnimationFrame(() => {
      const cell = document.querySelector<HTMLButtonElement>(
        `[data-row="${target.row}"][data-col="${target.col}"]`,
      )
      cell?.scrollIntoView?.({ behavior: 'smooth', block: 'center' })
      cell?.focus({ preventScroll: true })
    })
  }

  return {
    pendingSize,
    setPendingSize,
    resetHistory,
    commit,
    canUndo: history.length > 0,
    canRedo: future.length > 0,
    toggle,
    undo,
    redo,
    copyRow,
    applyPreset,
    applySize,
    requestSize,
    changeView,
    jumpToWarning,
  }
}
