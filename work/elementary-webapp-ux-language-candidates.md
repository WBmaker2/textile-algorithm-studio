# Learner Text Inventory

- Root: `/Volumes/ External Drive 256G/Dev2/codex/textile-algorithm-studio`
- Files scanned: `32`
- Candidates: `297`
- Status: `triage only`; not a grade-level certification or automatic rewrite.

## Candidate strings

| Source | Surface | Text | Role hints | Review signals |
| --- | --- | --- | --- | --- |
| index.html:8:16 | text | 0과 1의 직조 규칙을 실의 위아래 구조로 바꿔 보고 뜀실을 검사하는 학습용 직조 실험실 | learner-text-candidate | — |
| index.html:15:12 | text | 직물 알고리즘 공방 | learner-text-candidate | repeated-text |
| src/app/App.tsx:32:18 | text | 관찰 | learner-text-candidate | — |
| src/app/App.tsx:32:24 | text | 설계 | learner-text-candidate | — |
| src/app/App.tsx:32:30 | text | 직조 | learner-text-candidate | — |
| src/app/App.tsx:32:36 | text | 검사 | learner-text-candidate | — |
| src/app/App.tsx:32:42 | text | 결과 | learner-text-candidate | — |
| src/app/App.tsx:179:10 | text | 최대 뜀실 ${inspection.maxFloat}교차 | learner-text-candidate | — |
| src/app/App.tsx:180:10 | text | 긴 뜀실 ${inspection.floats.filter((run) => run.length > 1).length}곳 | learner-text-candidate | long-or-dense |
| src/app/App.tsx:181:10 | text | 결속 부족 행 ${inspection.unboundRows.length}개, 열 ${inspection.unboundCols.length}개 | learner-text-candidate | long-or-dense |
| src/app/App.tsx:190:12 | text | 이 기기에 설계를 저장했습니다. JSON으로도 내려받을 수 있습니다. | learner-text-candidate | missing-term-explanation, technical-or-internal |
| src/app/App.tsx:191:12 | text | 이 브라우저에서는 저장이 막혀 있습니다. JSON 내려받기로 기록을 보관하세요. | learner-text-candidate | missing-term-explanation, technical-or-internal |
| src/app/App.tsx:197:18 | text | 이 기록의 격자를 읽을 수 없습니다. | learner-text-candidate | — |
| src/app/App.tsx:204:8 | text | 저장한 설계를 복원했습니다. 되돌리기로 이전 격자로 돌아갈 수 있습니다. | learner-text-candidate | — |
| src/app/App.tsx:225:38 | text | 0 setNotice( needsWork ? '검사 결과: 고쳐야 할 구간이 있습니다. 아래 검사 목록에서 위치로 이동할 수 있습니다.' : `검사 결과: 최대 뜀실 ${inspection.maxFloat}교차로 결속이 유지됩니다.`, ) document .getElementById('inspect-title') ?.scrollIntoView({ behavior: 'smooth', block: 'start' }) } if (!started) { return ( | learner-text-candidate | long-or-dense, technical-or-internal |
| src/app/App.tsx:228:12 | text | 검사 결과: 고쳐야 할 구간이 있습니다. 아래 검사 목록에서 위치로 이동할 수 있습니다. | learner-text-candidate | — |
| src/app/App.tsx:229:12 | text | 검사 결과: 최대 뜀실 ${inspection.maxFloat}교차로 결속이 유지됩니다. | learner-text-candidate | — |
| src/app/App.tsx:232:24 | text | inspect-title | learner-text-candidate | repeated-text |
| src/app/App.tsx:250:12 | text | 업데이트 내역 | button-or-action | repeated-text |
| src/app/App.tsx:261:50 | text | 작업 화면으로 건너뛰기 | learner-text-candidate | — |
| src/app/App.tsx:266:38 | text | 직물 알고리즘 공방 | heading | repeated-text |
| src/app/App.tsx:268:17 | text | 직조 견본 장부 | learner-text-candidate | — |
| src/app/App.tsx:275:10 | text | 업데이트 내역 | button-or-action | repeated-text |
| src/app/App.tsx:280:43 | aria-label | 활동 단계 | aria-label | — |
| src/app/App.tsx:344:55 | text | inspect-title | learner-text-candidate | repeated-text |
| src/app/App.tsx:346:63 | text | 검사 · 뜀실 | heading | — |
| src/app/App.tsx:349:45 | text | 반복 경계를 넘어 계산 | learner-text-candidate | — |
| src/app/App.tsx:384:10 | text | 뜀실 검사 | button-or-action | repeated-text |
| src/app/App.tsx:391:10 | text | 옆 단면 보기 | button-or-action | — |
| src/app/App.tsx:394:43 | text | 검사는 반복 경계를 넘어 이어지는 뜀실까지 셉니다. | hint | — |
| src/app/App.tsx:408:30 | text | shrink-title | learner-text-candidate | — |
| src/app/App.tsx:415:63 | text | 반복 단위 줄이기 | heading | — |
| src/app/App.tsx:420:40 | text | {rows}×{rows} 격자를 {pendingSize}×{pendingSize}로 줄이면 규칙이 달라질 수 있습니다. 이전 격자는 되돌리기로 복원할 수 있습니다. | learner-text-candidate | long-or-dense |
| src/app/App.tsx:429:18 | text | 줄이기 | button-or-action | — |
| src/app/App.tsx:437:18 | text | 취소 | button-or-action | — |
| src/app/CrossSection.tsx:48:20 | text | 씨실 ${rowIndex + 1}번 줄의 옆 단면 | learner-text-candidate | — |
| src/app/CrossSection.tsx:109:17 | text | label-${col} | learner-text-candidate | — |
| src/app/CrossingDiagram.tsx:31:20 | text | 위에서 본 교차 확대 ${span}×${span} | learner-text-candidate | — |
| src/app/DesignPanel.tsx:43:51 | text | design-title | learner-text-candidate | — |
| src/app/DesignPanel.tsx:45:58 | text | 설계 · 반복 격자 | heading | — |
| src/app/DesignPanel.tsx:56:63 | text | 1 · 날실이 위 | learner-text-candidate | — |
| src/app/DesignPanel.tsx:59:80 | text | 0 · 씨실이 위 | learner-text-candidate | — |
| src/app/DesignPanel.tsx:63:38 | text | 행은 씨실, 열은 날실입니다. 방향키로 옮기고 Space로 바꿉니다. | learner-text-candidate | — |
| src/app/DesignPanel.tsx:69:51 | text | rule-title | learner-text-candidate | — |
| src/app/DesignPanel.tsx:71:56 | text | 규칙 | heading | — |
| src/app/DesignPanel.tsx:81:14 | text | 평직 | button-or-action | repeated-text |
| src/app/DesignPanel.tsx:88:14 | text | 2:2 능직 | button-or-action | repeated-text |
| src/app/DesignPanel.tsx:95:14 | text | 능직 반대 | button-or-action | — |
| src/app/DesignPanel.tsx:100:51 | text | 반복 크기 {rows}×{cols} | learner-text-candidate | — |
| src/app/DesignPanel.tsx:109:27 | aria-label | 반복 단위 크기 | aria-label | — |
| src/app/DesignPanel.tsx:118:14 | text | 되돌리기 | button-or-action | — |
| src/app/DesignPanel.tsx:126:14 | text | 다시 실행 | button-or-action | — |
| src/app/DesignPanel.tsx:129:74 | text | 1행을 2행에 복사 | button-or-action | — |
| src/app/DesignPanel.tsx:133:36 | text | 평직은 | learner-text-candidate | — |
| src/app/DesignPanel.tsx:134:48 | text | , 능직은{' '} | learner-text-candidate | — |
| src/app/DesignPanel.tsx:135:44 | text | 입니다. | learner-text-candidate | — |
| src/app/DesignPanel.tsx:140:51 | text | dye-title | learner-text-candidate | — |
| src/app/DesignPanel.tsx:142:55 | text | 실 색 | heading | — |
| src/app/DesignPanel.tsx:148:51 | text | 날실 색 | learner-text-candidate | — |
| src/app/DesignPanel.tsx:157:32 | text | 날실 ${dye.name} | learner-text-candidate | — |
| src/app/DesignPanel.tsx:159:18 | text | {warpDye === dye.id && ( | learner-text-candidate | technical-or-internal |
| src/app/DesignPanel.tsx:168:51 | text | 씨실 색 | learner-text-candidate | — |
| src/app/DesignPanel.tsx:177:32 | text | 씨실 ${dye.name} | learner-text-candidate | — |
| src/app/DesignPanel.tsx:179:18 | text | {weftDye === dye.id && ( | learner-text-candidate | technical-or-internal |
| src/app/DesignPanel.tsx:187:36 | text | 색을 바꾸면 표면은 달라지지만 조직과 뜀실 검사 결과는 그대로입니다. | learner-text-candidate | — |
| src/app/FloatPanel.tsx:43:33 | text | 0 ? '교육용 한계를 넘었습니다' : '결속이 부족합니다' : '결속 양호'} | learner-text-candidate | — |
| src/app/FloatPanel.tsx:44:18 | text | 교육용 한계를 넘었습니다 | learner-text-candidate | — |
| src/app/FloatPanel.tsx:45:18 | text | 결속이 부족합니다 | learner-text-candidate | — |
| src/app/FloatPanel.tsx:46:16 | text | 결속 양호 | learner-text-candidate | — |
| src/app/FloatPanel.tsx:49:50 | text | 최대 뜀실 {inspection.maxFloat}교차 | learner-text-candidate | — |
| src/app/FloatPanel.tsx:53:50 | text | 긴 뜀실 {longFloats.length}곳 | learner-text-candidate | — |
| src/app/FloatPanel.tsx:55:50 | text | 결속 부족 {unbound.length}곳 | learner-text-candidate | — |
| src/app/FloatPanel.tsx:74:52 | text | 결속 부족 | learner-text-candidate | repeated-text |
| src/app/FloatPanel.tsx:75:51 | text | {item.thread === 'weft' ? '씨실' : '날실'} {item.index + 1}번째 줄이 반복 단위 전체에서 한쪽에만 있습니다. 그대로 반복하면 이 실은 붙잡히지 않습니다. | learner-text-candidate | long-or-dense |
| src/app/FloatPanel.tsx:76:48 | text | 씨실 | learner-text-candidate | repeated-text |
| src/app/FloatPanel.tsx:76:55 | text | 날실 | learner-text-candidate | repeated-text |
| src/app/FloatPanel.tsx:108:52 | text | {over ? '한계 초과' : '가장 긴 뜀실'} | learner-text-candidate | — |
| src/app/FloatPanel.tsx:109:30 | text | 한계 초과 | learner-text-candidate | — |
| src/app/FloatPanel.tsx:109:40 | text | 가장 긴 뜀실 | learner-text-candidate | — |
| src/app/FloatPanel.tsx:111:51 | text | {run.thread === 'weft' ? '씨실' : '날실'} {run.index + 1}번째 줄이 {run.above ? '위' : '아래'}로 {run.length}교차 이어집니다 {run.wraps ? ' · 반복 경계를 넘습니다' : ''}. | learner-text-candidate | long-or-dense |
| src/app/FloatPanel.tsx:112:47 | text | 씨실 | learner-text-candidate | repeated-text |
| src/app/FloatPanel.tsx:112:54 | text | 날실 | learner-text-candidate | repeated-text |
| src/app/FloatPanel.tsx:113:38 | text | 위 | learner-text-candidate | — |
| src/app/FloatPanel.tsx:113:44 | text | 아래 | learner-text-candidate | — |
| src/app/FloatPanel.tsx:115:35 | text | · 반복 경계를 넘습니다 | learner-text-candidate | — |
| src/app/FloatPanel.tsx:124:30 | text | 긴 뜀실이 없습니다. 모든 실이 교차마다 엮여 있습니다. | learner-text-candidate | — |
| src/app/FloatPanel.tsx:130:34 | text | 같은 길이 {inspection.maxFloat}교차 구간이 {others}곳 더 있습니다. | learner-text-candidate | long-or-dense |
| src/app/FloatPanel.tsx:136:34 | text | 최대 뜀실 {TUTORIAL_FLOAT_LIMIT}교차는 이 활동의 과제 제약입니다. 실제 직물에서 쓸 수 있는 보편적인 한계가 아닙니다. | learner-text-candidate | long-or-dense |
| src/app/LoomScene.tsx:32:4 | text | 이 기기에서는 입체 보기를 열 수 없습니다. 위에서 본 교차 확대와 옆 단면 보기로 같은 구조를 확인할 수 있습니다. | learner-text-candidate | long-or-dense |
| src/app/MissionPanel.tsx:8:13 | text | 평직 짜기 | learner-text-candidate | — |
| src/app/MissionPanel.tsx:9:12 | text | 격자를 평직 규칙으로 맞춥니다. | learner-text-candidate | — |
| src/app/MissionPanel.tsx:10:12 | text | R[i,j]=(i+j) mod 2. 모든 뜀실이 1교차가 되어야 합니다. | hint | — |
| src/app/MissionPanel.tsx:14:13 | text | 대각 능직 짜기 | learner-text-candidate | — |
| src/app/MissionPanel.tsx:15:12 | text | 2:2 능직의 대각 무늬를 만듭니다. | learner-text-candidate | — |
| src/app/MissionPanel.tsx:16:12 | text | (j−i) mod 4 < 2, 또는 반대 대각도 됩니다. | hint | — |
| src/app/MissionPanel.tsx:20:13 | text | 줄무늬 짜기 | learner-text-candidate | — |
| src/app/MissionPanel.tsx:21:12 | text | 반복 크기를 늘리지 않고 줄무늬를 만듭니다. | learner-text-candidate | — |
| src/app/MissionPanel.tsx:22:12 | text | 한 열이나 한 행 전체를 같은 상태로 채워 보세요. | hint | — |
| src/app/MissionPanel.tsx:50:44 | text | completed[mission.id]).length return ( | learner-text-candidate | technical-or-internal |
| src/app/MissionPanel.tsx:53:49 | text | mission-title | learner-text-candidate | — |
| src/app/MissionPanel.tsx:55:57 | text | 미션 | heading | — |
| src/app/MissionPanel.tsx:58:39 | text | 완료 {done}/3 | learner-text-candidate | — |
| src/app/MissionPanel.tsx:66:49 | text | {completed[mission.id] && ( | learner-text-candidate | technical-or-internal |
| src/app/MissionPanel.tsx:68:67 | text | 완료 | learner-text-candidate | — |
| src/app/MissionPanel.tsx:77:18 | text | 확인 | button-or-action | — |
| src/app/MissionPanel.tsx:82:58 | text | {result && ( | hint | — |
| src/app/ObservePanel.tsx:20:49 | text | observe-title | learner-text-candidate | — |
| src/app/ObservePanel.tsx:22:57 | text | 관찰 · 평직 표본 | heading | — |
| src/app/ObservePanel.tsx:25:39 | text | 엔진 가상 표본 | learner-text-candidate | — |
| src/app/ObservePanel.tsx:34:34 | text | 엔진으로 그린 가상 표본입니다. 실제 사진이 아니므로 결을 읽는 연습용으로만 씁니다. | learner-text-candidate | — |
| src/app/ObservePanel.tsx:39:19 | text | {correct ? '예측 적중' : '예측과 다릅니다'} | learner-text-candidate | — |
| src/app/ObservePanel.tsx:39:31 | text | 예측 적중 | learner-text-candidate | — |
| src/app/ObservePanel.tsx:39:41 | text | 예측과 다릅니다 | learner-text-candidate | — |
| src/app/ObservePanel.tsx:40:17 | text | 고른 예측 “{predictionLabel(prediction)}”. 평직에서는 교차마다 위의 실이 바뀝니다. | learner-text-candidate | long-or-dense |
| src/app/ObservePanel.tsx:51:12 | text | {showRule ? '1/0 규칙 숨기기' : '1/0 규칙 보기'} | button-or-action | — |
| src/app/ObservePanel.tsx:52:26 | text | 1/0 규칙 숨기기 | learner-text-candidate | — |
| src/app/ObservePanel.tsx:52:41 | text | 1/0 규칙 보기 | learner-text-candidate | — |
| src/app/ObservePanel.tsx:57:42 | text | 평직 4×4의 1과 0. 1은 날실이 위, 0은 씨실이 위. | learner-text-candidate | — |
| src/app/ObservePanel.tsx:68:38 | text | 날실이 위 | learner-text-candidate | repeated-text |
| src/app/ObservePanel.tsx:68:48 | text | 씨실이 위 | learner-text-candidate | repeated-text |
| src/app/RepeatGrid.tsx:6:42 | text | void highlight?: { row: number; col: number } \| null } export function RepeatGrid({ matrix, onToggle, highlight }: Props) { const refs = useRef | learner-text-candidate | long-or-dense, technical-or-internal |
| src/app/RepeatGrid.tsx:15:50 | text | { const wrappedRow = (row + rows) % rows const wrappedCol = (col + cols) % cols refs.current.get(`${wrappedRow}-${wrappedCol}`)?.focus() } const onKeyDown = ( event: KeyboardEvent | learner-text-candidate | long-or-dense |
| src/app/RepeatGrid.tsx:57:20 | text | 반복 격자 ${rows}행 ${cols}열 | learner-text-candidate | — |
| src/app/RepeatGrid.tsx:77:30 | text | 날실이 위 | learner-text-candidate | repeated-text |
| src/app/RepeatGrid.tsx:77:40 | text | 씨실이 위 | learner-text-candidate | repeated-text |
| src/app/ResultPanel.tsx:12:19 | text | void } export function ResultPanel({ explanation, onExplanationChange, records, notice, onSave, onDownload, onRestore, onDelete, onRestart, }: Props) { return ( | learner-text-candidate | long-or-dense, technical-or-internal |
| src/app/ResultPanel.tsx:27:49 | text | result-title | learner-text-candidate | — |
| src/app/ResultPanel.tsx:29:56 | text | 결과 · 기록 | heading | — |
| src/app/ResultPanel.tsx:32:39 | text | 저장 {records.length}건 | learner-text-candidate | — |
| src/app/ResultPanel.tsx:36:49 | text | 이 조직을 어떻게 설명하겠습니까? | learner-text-candidate | — |
| src/app/ResultPanel.tsx:43:26 | placeholder | 예: 2:2 능직으로 대각선이 생겼고, 뜀실이 2교차라 결속이 유지된다. | placeholder, input | — |
| src/app/ResultPanel.tsx:60:12 | text | 이 설계 저장 | button-or-action | — |
| src/app/ResultPanel.tsx:63:73 | text | JSON 내려받기 | button-or-action | missing-term-explanation, technical-or-internal |
| src/app/ResultPanel.tsx:66:86 | text | 처음 화면으로 | button-or-action | — |
| src/app/ResultPanel.tsx:71:45 | aria-label | 저장한 설계 | aria-label | — |
| src/app/ResultPanel.tsx:74:45 | text | {record.createdAt.slice(0, 10)}{' '} {record.createdAt.slice(11, 16)} ·{' '} {record.parameters.repeatRows}×{record.parameters.repeatCols} ·{' '} {record.explanation \|\| '설명 없음'} | learner-text-candidate | long-or-dense |
| src/app/ResultPanel.tsx:78:43 | text | 설명 없음 | learner-text-candidate | — |
| src/app/ResultPanel.tsx:85:20 | text | 복원 | button-or-action | — |
| src/app/ResultPanel.tsx:92:20 | text | 삭제 | button-or-action | — |
| src/app/StartScreen.tsx:6:13 | text | 날실이 씨실 위로 지나간다 | learner-text-candidate | — |
| src/app/StartScreen.tsx:7:12 | text | 세로 실이 가로 실을 덮고 있다고 본 경우 | learner-text-candidate | — |
| src/app/StartScreen.tsx:11:13 | text | 씨실이 날실 위로 지나간다 | learner-text-candidate | — |
| src/app/StartScreen.tsx:12:12 | text | 가로 실이 세로 실을 덮고 있다고 본 경우 | learner-text-candidate | — |
| src/app/StartScreen.tsx:16:13 | text | 두 실이 교차마다 번갈아 위로 올라온다 | learner-text-candidate | — |
| src/app/StartScreen.tsx:17:12 | text | 규칙적으로 자리를 바꾼다고 본 경우 | learner-text-candidate | — |
| src/app/StartScreen.tsx:22:75 | text | 선택 없음 | learner-text-candidate | — |
| src/app/StartScreen.tsx:35:41 | text | 무늬를 반복하면 실제 천도 짤 수 있을까? | heading | — |
| src/app/StartScreen.tsx:38:36 | text | 0과 1로 적은 규칙을 실의 위아래 관계로 바꿔 봅니다. 규칙을 고치면 천의 구조가 어떻게 달라지는지, 어디에서 실이 붙잡히지 않는지 확인합니다. | learner-text-candidate | long-or-dense |
| src/app/StartScreen.tsx:45:45 | text | 시작하기 전에 하나만 골라 두세요. 나중에 비교합니다. | learner-text-candidate | — |
| src/app/StartScreen.tsx:74:10 | text | 직조 공방 시작 | button-or-action | — |
| src/app/StartScreen.tsx:77:39 | text | 약 25분 · 수학 · 미술 · 정보 · 예측을 고르면 시작할 수 있습니다. | hint | — |
| src/app/StructurePanel.tsx:7:41 | text | ({ default: module.LoomScene })), ) export type View = 'crossing' \| 'section' \| 'loom' export const VIEW_LABEL: Record | learner-text-candidate | long-or-dense |
| src/app/StructurePanel.tsx:13:14 | text | 교차 확대 | learner-text-candidate | repeated-text |
| src/app/StructurePanel.tsx:14:13 | text | 옆 단면 | learner-text-candidate | — |
| src/app/StructurePanel.tsx:15:10 | text | 입체 | learner-text-candidate | — |
| src/app/StructurePanel.tsx:27:22 | text | void } export function StructurePanel({ matrix, warpColor, weftColor, view, onViewChange, highlight, onClearHighlight, sceneKey, onResetScene, }: Props) { const rows = matrix.length const cols = matrix[0]?.length ?? 0 return ( | learner-text-candidate | long-or-dense, technical-or-internal |
| src/app/StructurePanel.tsx:45:49 | text | view-title | learner-text-candidate | — |
| src/app/StructurePanel.tsx:47:54 | text | 구조 보기 | heading | — |
| src/app/StructurePanel.tsx:50:39 | text | {highlight ? `씨실 ${highlight.row + 1} · 날실 ${highlight.col + 1}` : '교차를 고르면 함께 표시됩니다'} | learner-text-candidate | long-or-dense |
| src/app/StructurePanel.tsx:52:16 | text | 씨실 ${highlight.row + 1} · 날실 ${highlight.col + 1} | learner-text-candidate | — |
| src/app/StructurePanel.tsx:53:16 | text | 교차를 고르면 함께 표시됩니다 | learner-text-candidate | — |
| src/app/StructurePanel.tsx:58:60 | aria-label | 구조 보기 선택 | aria-label | — |
| src/app/StructurePanel.tsx:67:16 | text | {VIEW_LABEL[item]} | button-or-action | — |
| src/app/StructurePanel.tsx:77:12 | text | 표시 지우기 | button-or-action | — |
| src/app/StructurePanel.tsx:79:20 | text | {view === 'loom' && ( | button-or-action | — |
| src/app/StructurePanel.tsx:85:14 | text | 정면으로 | button-or-action | — |
| src/app/StructurePanel.tsx:113:53 | text | 입체 보기를 준비하고 있습니다. | learner-text-candidate | — |
| src/app/StructurePanel.tsx:127:43 | text | {VIEW_LABEL[view]} | learner-text-candidate | — |
| src/app/StructurePanel.tsx:129:42 | text | 위에서 본 확대는 표면 무늬를, 옆 단면과 입체는 실의 위아래 구조를 보여줍니다. 입체 보기는 끌어서 돌리고 휠로 당길 수 있습니다. | learner-text-candidate | long-or-dense |
| src/app/SurfacePanel.tsx:29:68 | text | 1).length const unbound = inspection.unboundRows.length + inspection.unboundCols.length return ( | learner-text-candidate | long-or-dense |
| src/app/SurfacePanel.tsx:33:49 | text | surface-title | learner-text-candidate | — |
| src/app/SurfacePanel.tsx:35:57 | text | 직조 · 표면 | heading | — |
| src/app/SurfacePanel.tsx:38:39 | text | 24×24 교차점 | learner-text-candidate | — |
| src/app/SurfacePanel.tsx:47:30 | text | {wovenUntil === null ? ( | button-or-action | technical-or-internal |
| src/app/SurfacePanel.tsx:53:14 | text | 한 줄씩 짜기 | button-or-action | — |
| src/app/SurfacePanel.tsx:58:43 | text | 씨실 {Math.min(wovenUntil, rows)}번째 줄까지 짰다 | learner-text-candidate | — |
| src/app/SurfacePanel.tsx:66:30 | text | = rows ? '전부 보기' : '다음 줄'} | button-or-action | — |
| src/app/SurfacePanel.tsx:66:40 | text | 전부 보기 | learner-text-candidate | — |
| src/app/SurfacePanel.tsx:66:50 | text | 다음 줄 | learner-text-candidate | — |
| src/app/SurfacePanel.tsx:72:16 | text | 그만두기 | button-or-action | — |
| src/app/SurfacePanel.tsx:80:45 | text | 최대 뜀실 | learner-text-candidate | — |
| src/app/SurfacePanel.tsx:89:45 | text | 긴 뜀실 | learner-text-candidate | — |
| src/app/SurfacePanel.tsx:93:45 | text | 결속 부족 | learner-text-candidate | repeated-text |
| src/app/SurfacePanel.tsx:99:45 | text | 교차 기하 | learner-text-candidate | — |
| src/app/SurfacePanel.tsx:100:69 | text | {geometryOk ? '정상' : '관통'} | learner-text-candidate | — |
| src/app/SurfacePanel.tsx:101:30 | text | 정상 | learner-text-candidate | — |
| src/app/SurfacePanel.tsx:101:37 | text | 관통 | learner-text-candidate | — |
| src/app/SurfacePreview.tsx:27:20 | text | ${size}×${size} 교차점으로 반복한 직물 표면 | learner-text-candidate | — |
| src/app/UpdateLog.tsx:5:17 | text | void } export function UpdateLog({ onClose }: Props) { const closeRef = useRef | learner-text-candidate | long-or-dense, technical-or-internal |
| src/app/UpdateLog.tsx:27:26 | text | log-title | learner-text-candidate | — |
| src/app/UpdateLog.tsx:31:56 | text | 업데이트 내역 | heading | repeated-text |
| src/app/UpdateLog.tsx:40:12 | text | 닫기 | button-or-action | — |
| src/app/UpdateLog.tsx:46:50 | text | ${entry.date}-${entry.title} | learner-text-candidate | — |
| src/app/changelog.ts:12:13 | text | 첫 개발 | learner-text-candidate | — |
| src/app/changelog.ts:13:12 | text | 반복 격자 편집, 24×24 표면 미리보기, 위에서 본 교차 확대와 옆 단면, 뜀실 검사, 설계 저장과 JSON 내보내기를 만들었습니다. | learner-text-candidate | long-or-dense, missing-term-explanation, technical-or-internal |
| src/app/changelog.ts:17:13 | text | 입체 보기 추가 | learner-text-candidate | — |
| src/app/changelog.ts:18:12 | text | 격자 규칙을 그대로 따라 실이 오르내리는 입체 보기를 넣었습니다. 이 기기에서 입체 보기를 열 수 없으면 교차 확대와 단면 보기로 같은 구조를 확인할 수 있습니다. | learner-text-candidate | long-or-dense |
| src/app/changelog.ts:22:13 | text | 관찰 표본과 미션 추가 | learner-text-candidate | — |
| src/app/changelog.ts:23:12 | text | 엔진으로 그린 평직 가상 표본과 시작 화면의 예측을 대조하는 관찰 패널, 평직·대각 능직·줄무늬 미션 3종, 반대 대각 능직을 넣었습니다. | learner-text-candidate | long-or-dense |
| src/app/changelog.ts:27:13 | text | 복원과 한 줄 짜기 | learner-text-candidate | — |
| src/app/changelog.ts:28:12 | text | 저장한 설계를 복원·삭제할 수 있습니다. 표면에서 한 줄씩 짜기를 실행하고, 반복 단위를 줄이기 전에 규칙 변경을 미리 알립니다. 활동 단계 표시가 실제 진행에 따라 바뀝니다. | learner-text-candidate | long-or-dense |
| src/app/components.test.tsx:9:11 | text | 반복 격자 편집기 | learner-text-candidate | — |
| src/app/components.test.tsx:10:9 | text | 각 셀은 씨실 행과 날실 열을 이름으로 알린다 | learner-text-candidate | — |
| src/app/components.test.tsx:13:33 | text | button | button-or-action | repeated-text |
| src/app/components.test.tsx:14:30 | text | button | button-or-action | repeated-text |
| src/app/components.test.tsx:14:48 | text | 씨실 2, 날실 1, 날실이 위 | button-or-action | — |
| src/app/components.test.tsx:17:9 | text | 누른 셀의 행과 열을 그대로 알려준다 | learner-text-candidate | — |
| src/app/components.test.tsx:21:39 | text | button | button-or-action | repeated-text |
| src/app/components.test.tsx:26:9 | text | Space와 Enter로도 셀을 바꾼다 | learner-text-candidate | — |
| src/app/components.test.tsx:29:36 | text | button | button-or-action | repeated-text |
| src/app/components.test.tsx:38:9 | text | 방향키는 격자를 벗어나지 않고 순환한다 | learner-text-candidate | — |
| src/app/components.test.tsx:40:36 | text | button | button-or-action | repeated-text |
| src/app/components.test.tsx:46:25 | text | button | button-or-action | repeated-text |
| src/app/components.test.tsx:51:11 | text | 교차 확대 | learner-text-candidate | repeated-text |
| src/app/components.test.tsx:52:9 | text | 씨실이 위인 교차에만 씨실이 날실 위로 올라온다 | learner-text-candidate | — |
| src/app/components.test.tsx:79:9 | text | 선택한 교차를 표시한다 | learner-text-candidate | — |
| src/app/palette.ts:8:26 | text | 쪽 | learner-text-candidate | repeated-text |
| src/app/palette.ts:9:24 | text | 다홍 | learner-text-candidate | — |
| src/app/palette.ts:10:24 | text | 풀 | learner-text-candidate | — |
| src/app/palette.ts:11:25 | text | 황토 | learner-text-candidate | — |
| src/app/palette.ts:12:24 | text | 자두 | learner-text-candidate | — |
| src/app/palette.ts:13:28 | text | 숯 | learner-text-candidate | — |
| src/app/palette.ts:14:25 | text | 라일락 | learner-text-candidate | — |
| src/app/palette.ts:15:24 | text | 모래 | learner-text-candidate | — |
| src/app/palette.ts:26:54 | text | 쪽 | learner-text-candidate | repeated-text |
| src/app/records.test.ts:26:19 | text | 평직 | learner-text-candidate | repeated-text |
| src/app/records.test.ts:27:21 | text | 최대 뜀실 1교차 | learner-text-candidate | — |
| src/app/records.test.ts:32:11 | text | 설계 기록 보관 | learner-text-candidate | — |
| src/app/records.test.ts:33:9 | text | 저장한 설계를 불러올 수 있다 | learner-text-candidate | — |
| src/app/records.test.ts:44:9 | text | 지정한 기록만 지운다 | learner-text-candidate | — |
| src/app/records.test.ts:48:21 | text | 능직 | learner-text-candidate | repeated-text |
| src/app/records.test.ts:55:48 | text | 능직 | learner-text-candidate | repeated-text |
| src/app/records.test.ts:58:9 | text | 없는 기록을 지워도 목록이 유지된다 | learner-text-candidate | — |
| src/app/records.test.ts:67:11 | text | 격자 검증 | learner-text-candidate | abstract-or-formal |
| src/app/records.test.ts:68:9 | text | 2~8 크기의 정사각 불리언 격자만 유효하다 | learner-text-candidate | abstract-or-formal |
| src/engine/floatInspector.test.ts:5:11 | text | 뜀실 검사 | learner-text-candidate | repeated-text |
| src/engine/floatInspector.test.ts:6:9 | text | 평직의 모든 뜀실 길이는 1이다 | learner-text-candidate | — |
| src/engine/floatInspector.test.ts:17:9 | text | 2:2 능직의 뜀실 길이는 2다 | learner-text-candidate | — |
| src/engine/floatInspector.test.ts:25:9 | text | 모든 교차를 씨실과 날실 양쪽에서 검사한다 | learner-text-candidate | — |
| src/engine/floatInspector.test.ts:32:9 | text | 반복 경계를 넘는 뜀실을 하나의 구간으로 합친다 | learner-text-candidate | — |
| src/engine/floatInspector.test.ts:48:9 | text | 길이 4를 넘는 뜀실은 교육용 한계로 표시한다 | learner-text-candidate | — |
| src/engine/floatInspector.test.ts:63:9 | text | 단위 전체가 한 상태인 행과 열은 결속 부족으로 경고한다 | learner-text-candidate | — |
| src/engine/floatInspector.test.ts:76:9 | text | 크기 2와 8 경계에서도 검사가 동작한다 | learner-text-candidate | — |
| src/engine/floatInspector.test.ts:82:9 | text | 결속 부족 행은 무한 뜀실이 아니라 단위 전체 길이로 보고한다 | learner-text-candidate | — |
| src/engine/missions.test.ts:5:11 | text | 미션 판정 | learner-text-candidate | — |
| src/engine/missions.test.ts:6:9 | text | 평직 미션은 평직 격자에서만 통과한다 | learner-text-candidate | — |
| src/engine/missions.test.ts:13:9 | text | 능직 미션은 양쪽 대각을 모두 인정한다 | learner-text-candidate | — |
| src/engine/missions.test.ts:19:9 | text | 6 크기에서는 대각이 경계에서 이어져 표준 뜀실 2가 되지 않는다 | learner-text-candidate | — |
| src/engine/missions.test.ts:21:60 | text | 뜀실 길이는 2 | learner-text-candidate | — |
| src/engine/missions.test.ts:24:9 | text | 줄무늬 미션은 통째로 같은 줄이 있어야 한다 | learner-text-candidate | — |
| src/engine/missions.test.ts:39:53 | text | 세로 | learner-text-candidate | repeated-text |
| src/engine/missions.test.ts:41:55 | text | 가로 | learner-text-candidate | repeated-text |
| src/engine/missions.test.ts:51:9 | text | 실패하면 이유를 알려준다 | feedback-or-error | — |
| src/engine/missions.test.ts:52:54 | text | 평직 규칙 | learner-text-candidate | — |
| src/engine/missions.test.ts:53:57 | text | 능직 | learner-text-candidate | repeated-text |
| src/engine/missions.ts:18:35 | text | 격자가 2~8 크기의 정사각형이 아닙니다. | learner-text-candidate | repeated-text |
| src/engine/missions.ts:20:18 | text | 평직 규칙 R[i,j]=(i+j) mod 2와 다릅니다. | learner-text-candidate | — |
| src/engine/missions.ts:23:18 | text | 평직의 모든 뜀실 길이는 1이어야 합니다. | learner-text-candidate | — |
| src/engine/missions.ts:27:14 | text | ${size}×${size} 평직입니다. 모든 실이 1교차마다 엮였습니다. | learner-text-candidate | — |
| src/engine/missions.ts:33:35 | text | 격자가 2~8 크기의 정사각형이 아닙니다. | learner-text-candidate | repeated-text |
| src/engine/missions.ts:36:18 | text | 2:2 능직의 대각 규칙과 다릅니다. | learner-text-candidate | — |
| src/engine/missions.ts:39:18 | text | 표준 2:2 능직의 뜀실 길이는 2입니다. | learner-text-candidate | — |
| src/engine/missions.ts:44:17 | text | 반대 대각 | learner-text-candidate | — |
| src/engine/missions.ts:44:27 | text | 오른쪽 대각 | learner-text-candidate | — |
| src/engine/missions.ts:51:35 | text | 격자가 2~8 크기의 정사각형이 아닙니다. | learner-text-candidate | repeated-text |
| src/engine/missions.ts:55:18 | text | 한 줄 전체가 같은 상태인 열이나 행이 없습니다. | learner-text-candidate | — |
| src/engine/missions.ts:57:48 | text | cell === matrix[0][0]))) { return fail('격자 전체가 한 상태이면 줄무늬가 아니라 한 장입니다.') } return { pass: true, detail: `${ columnStripes ? '세로' : '가로' } 줄무늬입니다. 통째로 한 상태인 줄은 결속 부족 경고를 함께 확인하세요.`, } } export const MISSION_CHECKS: Record | learner-text-candidate | long-or-dense |
| src/engine/missions.ts:58:18 | text | 격자 전체가 한 상태이면 줄무늬가 아니라 한 장입니다. | learner-text-candidate | — |
| src/engine/missions.ts:63:24 | text | 세로 | learner-text-candidate | repeated-text |
| src/engine/missions.ts:63:31 | text | 가로 | learner-text-candidate | repeated-text |
| src/engine/threadGeometry.test.ts:11:11 | text | 실 교차 기하 | learner-text-candidate | — |
| src/engine/threadGeometry.test.ts:12:9 | text | 평직은 교차마다 날실과 씨실이 위아래로 뒤바뀐다 | learner-text-candidate | — |
| src/engine/threadGeometry.test.ts:24:9 | text | 모든 교차점에서 기하가 격자 규칙과 일치한다 | learner-text-candidate | — |
| src/engine/threadGeometry.test.ts:44:9 | text | 반복 타일 수만큼 실이 이어진다 | learner-text-candidate | — |
| src/engine/threadGeometry.test.ts:51:9 | text | 시각 반경보다 높이 차이가 커서 관통하지 않는다 | learner-text-candidate | — |
| src/engine/threadGeometry.test.ts:57:9 | text | 반경이 높이보다 크면 관통으로 판정한다 | learner-text-candidate | — |
| src/engine/threadGeometry.ts:91:22 | text | 격자가 비어 있습니다 | feedback-or-error | — |
| src/engine/weaveModel.test.ts:11:11 | text | 평직 | learner-text-candidate | repeated-text |
| src/engine/weaveModel.test.ts:12:9 | text | R[i,j]는 (i+j) mod 2이며 1이면 날실이 위다 | learner-text-candidate | — |
| src/engine/weaveModel.test.ts:22:9 | text | 8×8까지 만들 수 있고 크기에 따라 값이 대칭이다 | learner-text-candidate | — |
| src/engine/weaveModel.test.ts:32:11 | text | 2:2 능직 | learner-text-candidate | repeated-text |
| src/engine/weaveModel.test.ts:33:9 | text | R[i,j]는 (j-i) mod 4가 2 미만이면 날실이 위다 | learner-text-candidate | — |
| src/engine/weaveModel.test.ts:42:9 | text | 평직과 능직은 서로 다른 구조다 | learner-text-candidate | — |
| src/engine/weaveModel.test.ts:46:9 | text | 반대 대각 능직은 행마다 2교차씩 엮인다 | learner-text-candidate | — |
| src/engine/weaveModel.test.ts:57:11 | text | 셀 토글 | learner-text-candidate | — |
| src/engine/weaveModel.test.ts:58:9 | text | 지정한 셀만 뒤집고 원본은 바꾸지 않는다 | learner-text-candidate | — |
| src/engine/weaveModel.test.ts:69:11 | text | 반복 전개 | learner-text-candidate | — |
| src/engine/weaveModel.test.ts:70:9 | text | 2×2 단위를 24×24 교차점으로 타일링한다 | learner-text-candidate | — |
| src/engine/weaveModel.test.ts:80:9 | text | 8×8 단위도 경계에서 정확히 이어진다 | learner-text-candidate | — |
| src/engine/weaveModel.test.ts:88:11 | text | 주기 수열의 연속 구간 | learner-text-candidate | — |
| src/engine/weaveModel.test.ts:89:9 | text | 평직 행은 모두 길이 1이다 | learner-text-candidate | — |
| src/engine/weaveModel.test.ts:96:9 | text | 반복 경계 양끝의 연속 구간을 하나로 합친다 | learner-text-candidate | — |
| src/engine/weaveModel.test.ts:103:9 | text | 경계를 감싸는 구간과 아닌 구간을 구분한다 | learner-text-candidate | — |
| src/engine/weaveModel.test.ts:111:9 | text | 전부 참이면 전체를 덮는 한 구간으로 표시한다 | learner-text-candidate | — |
| src/engine/weaveModel.test.ts:118:9 | text | 전부 거짓이면 구간이 없다 | learner-text-candidate | — |
| src/engine/weaveModel.ts:37:50 | text | 반복 단위가 비어 있습니다 | feedback-or-error | — |
| src/engine/weaveModel.ts:74:8 | text | 반복 크기는 ${MIN_REPEAT}~${MAX_REPEAT} 사이의 정수여야 합니다 | learner-text-candidate | — |

## Limitations

- Candidates are triage signals, not an automatic grade-level or readability certification.
- Static scanning can miss runtime-composed text, fetched content, canvas/image text, and some template syntax.
- Every candidate requires rendered-state, target-grade, learning-intent, and curriculum-accuracy review.
- This command reads source files and writes only the optional report path; it never rewrites source files.

## Configuration

- Extensions: `.astro, .cjs, .htm, .html, .js, .jsx, .mjs, .svelte, .ts, .tsx, .vue`
- Excluded directories: `.git, .next, .nuxt, .parcel-cache, .turbo, .vite, build, coverage, dist, node_modules, out, target, vendor`
