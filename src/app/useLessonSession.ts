import { useEffect, useMemo, useState } from 'react'
import { plainWeave, type Matrix } from '../engine/weaveModel'
import { loadLessonDraft, saveLessonDraft, type LessonDraft } from './drafts'
import { getStageStates } from './lessonProgress'
import { DEFAULT_WARP_DYE, DEFAULT_WEFT_DYE } from './palette'
import type { View } from './StructurePanel'

export function useLessonSession() {
  const [initialDraft] = useState(loadLessonDraft)
  const [started, setStarted] = useState(initialDraft?.started ?? false)
  const [prediction, setPrediction] = useState(initialDraft?.prediction ?? '')
  const [matrix, setMatrix] = useState<Matrix>(
    () => initialDraft?.matrix ?? plainWeave(4),
  )
  const [didEdit, setDidEdit] = useState(initialDraft?.didEdit ?? false)
  const [didObserve, setDidObserve] = useState(initialDraft?.didObserve ?? false)
  const [showRule, setShowRule] = useState(initialDraft?.showRule ?? false)
  const [structureReviewed, setStructureReviewed] = useState(
    initialDraft?.structureReviewed ?? false,
  )
  const [didInspect, setDidInspect] = useState(initialDraft?.didInspect ?? false)
  const [didSaveResult, setDidSaveResult] = useState(
    initialDraft?.didSaveResult ?? false,
  )
  const [draftEnabled, setDraftEnabled] = useState(initialDraft !== null)
  const [warpDye, setWarpDye] = useState(
    initialDraft?.warpDye ?? DEFAULT_WARP_DYE,
  )
  const [weftDye, setWeftDye] = useState(
    initialDraft?.weftDye ?? DEFAULT_WEFT_DYE,
  )
  const [view, setView] = useState<View>(initialDraft?.view ?? 'crossing')
  const [wovenUntil, setWovenUntil] = useState<number | null>(
    initialDraft?.wovenUntil ?? null,
  )
  const [explanation, setExplanation] = useState(initialDraft?.explanation ?? '')
  const stageStates = useMemo(
    () =>
      getStageStates([
        didObserve,
        didEdit,
        structureReviewed,
        didInspect,
        didSaveResult,
      ]),
    [didObserve, didEdit, structureReviewed, didInspect, didSaveResult],
  )

  const lessonDraft = useMemo<LessonDraft | null>(
    () =>
      started
        ? {
            schemaVersion: 1,
            started: true,
            prediction,
            matrix,
            warpDye,
            weftDye,
            view,
            showRule,
            didObserve,
            didEdit,
            structureReviewed,
            didInspect,
            didSaveResult,
            wovenUntil,
            explanation,
          }
        : null,
    [
      started,
      prediction,
      matrix,
      warpDye,
      weftDye,
      view,
      showRule,
      didObserve,
      didEdit,
      structureReviewed,
      didInspect,
      didSaveResult,
      wovenUntil,
      explanation,
    ],
  )

  useEffect(() => {
    if (draftEnabled && lessonDraft) saveLessonDraft(lessonDraft)
  }, [draftEnabled, lessonDraft])

  return {
    started,
    setStarted,
    prediction,
    setPrediction,
    matrix,
    setMatrix,
    didEdit,
    setDidEdit,
    didObserve,
    setDidObserve,
    showRule,
    setShowRule,
    structureReviewed,
    setStructureReviewed,
    didInspect,
    setDidInspect,
    didSaveResult,
    setDidSaveResult,
    draftEnabled,
    setDraftEnabled,
    warpDye,
    setWarpDye,
    weftDye,
    setWeftDye,
    view,
    setView,
    wovenUntil,
    setWovenUntil,
    explanation,
    setExplanation,
    stageStates,
  }
}
