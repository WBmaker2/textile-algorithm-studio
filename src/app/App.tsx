import { useMemo, useState } from 'react'
import { inspectWeave } from '../engine/floatInspector'
import { geometryStatus } from '../engine/threadGeometry'
import { plainWeave } from '../engine/weaveModel'
import { clearLessonDraft } from './drafts'
import { DesignPanel } from './DesignPanel'
import { FloatPanel } from './FloatPanel'
import { STAGE_NAMES } from './lessonProgress'
import { LessonActionBar } from './LessonActionBar'
import { MissionPanel } from './MissionPanel'
import { ObservePanel } from './ObservePanel'
import { PendingSizeDialog } from './PendingSizeDialog'
import { DEFAULT_WARP_DYE, DEFAULT_WEFT_DYE, dyeHex } from './palette'
import {
  deleteRecord,
  isValidMatrix,
  loadRecords,
  makeRecord,
  recordToJson,
  saveRecord,
  type WeaveRecord,
} from './records'
import { ResultPanel } from './ResultPanel'
import { StartScreen } from './StartScreen'
import { StructurePanel } from './StructurePanel'
import { SurfacePanel } from './SurfacePanel'
import { UpdateLog } from './UpdateLog'
import { useLessonSession } from './useLessonSession'
import { useDesignActions } from './useDesignActions'

export function App() {
  const {
    started,
    setStarted,
    prediction,
    setPrediction,
    matrix,
    setMatrix,
    didEdit,
    setDidEdit,
    setDidObserve,
    showRule,
    setShowRule,
    setStructureReviewed,
    setDidInspect,
    setDidSaveResult,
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
  } = useLessonSession()
  const [sceneKey, setSceneKey] = useState(0)
  const [highlight, setHighlight] = useState<{
    row: number
    col: number
  } | null>(null)
  const [activeWarning, setActiveWarning] = useState<string | null>(null)
  const [logOpen, setLogOpen] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const [records, setRecords] = useState<WeaveRecord[]>(
    () => loadRecords().records,
  )
  const {
    pendingSize,
    setPendingSize,
    resetHistory,
    commit,
    canUndo,
    canRedo,
    toggle,
    undo,
    redo,
    copyRow,
    applyPreset,
    applySize,
    requestSize,
    changeView,
    jumpToWarning,
  } = useDesignActions({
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
  })

  const inspection = useMemo(() => inspectWeave(matrix), [matrix])
  const geometryOk = useMemo(() => geometryStatus(matrix) === 'ok', [matrix])
  const warpColor = dyeHex(warpDye)
  const weftColor = dyeHex(weftDye)
  const rows = matrix.length

  const scrollTo = (id: string, focusSelector?: string) => {
    window.requestAnimationFrame(() => {
      const target = document.getElementById(id)
      target?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
      if (focusSelector) {
        document.querySelector<HTMLElement>(focusSelector)?.focus({
          preventScroll: true,
        })
      }
    })
  }

  const buildRecord = () =>
    makeRecord({
      matrix,
      warpDye,
      weftDye,
      view,
      prediction,
      explanation,
      observations: [
        `최대 뜀실 ${inspection.maxFloat}교차`,
        `긴 뜀실 ${inspection.floats.filter((run) => run.length > 1).length}곳`,
        `결속 부족 행 ${inspection.unboundRows.length}개, 열 ${inspection.unboundCols.length}개`,
      ],
    })

  const saveDesign = () => {
    const saved = saveRecord(buildRecord())
    setRecords(saved.records)
    const hasReflection = explanation.trim().length > 0
    setDidSaveResult(saved.ok && hasReflection)
    setNotice(
      saved.ok
        ? hasReflection
          ? '설명이 포함된 결과를 이 기기에 저장했습니다. JSON으로도 내려받을 수 있습니다.'
          : '설명 미작성 초안으로 저장했습니다. 문장을 더한 뒤 다시 저장하면 결과 단계가 완료됩니다.'
        : '이 브라우저에서는 저장이 막혀 있습니다. JSON 내려받기로 기록을 보관하세요.',
    )
    if (saved.ok) setDraftEnabled(!clearLessonDraft())
    else setDraftEnabled(true)
  }

  const restoreDesign = (record: WeaveRecord) => {
    if (!isValidMatrix(record.parameters.matrix)) {
      setNotice('이 기록의 격자를 읽을 수 없습니다.')
      return
    }
    commit(record.parameters.matrix.map((cells) => [...cells]))
    setWarpDye(record.parameters.warpDye)
    setWeftDye(record.parameters.weftDye)
    setDraftEnabled(true)
    setNotice(
      '저장한 설계를 복원했습니다. 되돌리기로 이전 격자로 돌아갈 수 있습니다.',
    )
  }

  const download = () => {
    const record = buildRecord()
    const blob = new Blob([recordToJson(record)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `textile-weave-${record.createdAt.slice(0, 10)}.json`
    anchor.click()
    URL.revokeObjectURL(url)
  }

  const runInspection = () => {
    changeView('crossing')
    setDidInspect(true)
    setDraftEnabled(true)
    const needsWork =
      inspection.floats.some((run) => run.length > 4) ||
      inspection.unboundRows.length > 0 ||
      inspection.unboundCols.length > 0
    setNotice(
      needsWork
        ? '검사 결과: 고쳐야 할 구간이 있습니다. 아래 검사 목록에서 위치로 이동할 수 있습니다.'
        : `검사 결과: 최대 뜀실 ${inspection.maxFloat}교차로 결속이 유지됩니다.`,
    )
    scrollTo('inspect-title')
  }

  const toggleRule = () => {
    const next = !showRule
    setShowRule(next)
    if (next) setDidObserve(true)
    setDraftEnabled(true)
  }

  const updateExplanation = (value: string) => {
    setExplanation(value)
    setDidSaveResult(false)
    setDraftEnabled(true)
  }

  const updateWarpDye = (value: string) => {
    setWarpDye(value)
    setDidSaveResult(false)
    setDraftEnabled(true)
  }

  const updateWeftDye = (value: string) => {
    setWeftDye(value)
    setDidSaveResult(false)
    setDraftEnabled(true)
  }

  const advanceLesson = () => {
    const current = stageStates.findIndex((stage) => stage === 'current')
    switch (current) {
      case 0:
        setShowRule(true)
        setDidObserve(true)
        setDraftEnabled(true)
        scrollTo('observe-title')
        break
      case 1:
        scrollTo('design-title', '.pegplan__cell')
        break
      case 2:
        changeView('section')
        scrollTo('structure-panel')
        break
      case 3:
        runInspection()
        break
      case 4:
        if (explanation.trim()) saveDesign()
        else scrollTo('result-panel', '#result-explanation')
        break
      default:
        scrollTo('result-panel')
    }
  }

  const actionLabel = (() => {
    switch (stageStates.findIndex((stage) => stage === 'current')) {
      case 0:
        return '평직 규칙표 보기'
      case 1:
        return '격자 한 칸 바꾸기'
      case 2:
        return '옆 단면 살펴보기'
      case 3:
        return '뜀실 검사'
      case 4:
        return explanation.trim() ? '설명 저장하기' : '결과 설명 적기'
      default:
        return '결과 확인'
    }
  })()

  const restartLesson = () => {
    clearLessonDraft()
    setDraftEnabled(false)
    setStarted(false)
    setPrediction('')
    setMatrix(plainWeave(4))
    resetHistory()
    setDidObserve(false)
    setShowRule(false)
    setDidEdit(false)
    setStructureReviewed(false)
    setDidInspect(false)
    setDidSaveResult(false)
    setWarpDye(DEFAULT_WARP_DYE)
    setWeftDye(DEFAULT_WEFT_DYE)
    setView('crossing')
    setHighlight(null)
    setActiveWarning(null)
    setWovenUntil(null)
    setExplanation('')
    setNotice(null)
  }

  if (!started) {
    return (
      <>
        <StartScreen
          onOpenLog={() => setLogOpen(true)}
          onStart={(choice) => {
            setPrediction(choice)
            setStarted(true)
            setDidObserve(false)
            setShowRule(false)
            setDidEdit(false)
            setStructureReviewed(false)
            setDidInspect(false)
            setDidSaveResult(false)
            setDraftEnabled(true)
          }}
        />
        {logOpen && <UpdateLog onClose={() => setLogOpen(false)} />}
      </>
    )
  }

  return (
    <div className="app">
      <a className="skip-link" href="#workbench">
        작업 화면으로 건너뛰기
      </a>

      <header className="topbar">
        <h1 className="topbar__mark">
          직물 알고리즘 공방
          <span>직조 견본 장부</span>
        </h1>
        <div className="topbar__spacer" />
        <button
          type="button"
          className="ghost-button ghost-button--sm"
          onClick={() => setLogOpen(true)}
        >
          업데이트 내역
        </button>
      </header>

      <nav className="stages" aria-label="활동 단계">
        {STAGE_NAMES.map((stage, index) => (
          <span className="stages__item" key={stage} data-state={stageStates[index]}>
            <span className="stages__num">{index + 1}</span>
            {stage}
          </span>
        ))}
      </nav>

      <main className="workspace" id="workbench">
        <div className="workspace__side">
          <ObservePanel
            prediction={prediction}
            warpColor={warpColor}
            weftColor={weftColor}
            showRule={showRule}
            onToggleRule={toggleRule}
          />
          <DesignPanel
            matrix={matrix}
            onToggle={toggle}
            highlight={highlight}
            onPreset={applyPreset}
            onSizeChange={requestSize}
            onUndo={undo}
            onRedo={redo}
            canUndo={canUndo}
            canRedo={canRedo}
            onCopyRow={copyRow}
            warpDye={warpDye}
            weftDye={weftDye}
            onWarpDye={updateWarpDye}
            onWeftDye={updateWeftDye}
          />
          <MissionPanel matrix={matrix} />
        </div>

        <div className="workspace__main">
          <SurfacePanel
            matrix={matrix}
            warpColor={warpColor}
            weftColor={weftColor}
            inspection={inspection}
            geometryOk={geometryOk}
            wovenUntil={wovenUntil}
            onWeaveStart={() => {
              setWovenUntil(1)
              setDraftEnabled(true)
            }}
            onWeaveNext={() => {
              setWovenUntil((prev) =>
                prev === null || prev >= rows ? null : prev + 1,
              )
              setDraftEnabled(true)
            }}
            onWeaveReset={() => {
              setWovenUntil(null)
              setDraftEnabled(true)
            }}
          />

          <StructurePanel
            matrix={matrix}
            warpColor={warpColor}
            weftColor={weftColor}
            view={view}
            onViewChange={changeView}
            highlight={highlight}
            onClearHighlight={() => setHighlight(null)}
            sceneKey={sceneKey}
            onResetScene={() => setSceneKey((key) => key + 1)}
          />

          <section className="panel" aria-labelledby="inspect-title">
            <div className="panel__head">
              <h2 className="panel__title" id="inspect-title">
                검사 · 뜀실
              </h2>
              <span className="panel__note">반복 경계를 넘어 계산</span>
            </div>
            <div className="panel__body">
              <FloatPanel
                inspection={inspection}
                active={activeWarning}
                onJump={jumpToWarning}
              />
            </div>
          </section>

          <ResultPanel
            explanation={explanation}
            onExplanationChange={updateExplanation}
            records={records}
            notice={notice}
            onSave={saveDesign}
            onDownload={download}
            onRestore={restoreDesign}
            onDelete={(createdAt) =>
              setRecords(deleteRecord(createdAt).records)
            }
            onRestart={restartLesson}
          />
        </div>
      </main>

      <LessonActionBar
        label={actionLabel}
        pulse={stageStates.some((stage) => stage === 'current')}
        onPrimary={advanceLesson}
        onSection={() => {
          changeView('section')
          scrollTo('structure-panel')
        }}
      />

      {pendingSize !== null && (
        <PendingSizeDialog
          rows={rows}
          pendingSize={pendingSize}
          onConfirm={() => applySize(pendingSize)}
          onCancel={() => setPendingSize(null)}
        />
      )}

      {logOpen && <UpdateLog onClose={() => setLogOpen(false)} />}
    </div>
  )
}
