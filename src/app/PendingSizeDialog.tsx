type Props = {
  rows: number
  pendingSize: number
  onConfirm: () => void
  onCancel: () => void
}

export function PendingSizeDialog({
  rows,
  pendingSize,
  onConfirm,
  onCancel,
}: Props) {
  return (
    <div className="dialog-backdrop" onClick={onCancel}>
      <div
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="shrink-title"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => {
          if (event.key === 'Escape') onCancel()
        }}
      >
        <div className="dialog__head">
          <h2 className="dialog__title" id="shrink-title">
            반복 단위 줄이기
          </h2>
        </div>
        <div className="dialog__body">
          <p className="rule-text">
            {rows}×{rows} 격자를 {pendingSize}×{pendingSize}로 줄이면 규칙이
            달라질 수 있습니다. 이전 격자는 되돌리기로 복원할 수 있습니다.
          </p>
          <div className="row">
            <button
              type="button"
              className="button button--primary"
              onClick={onConfirm}
            >
              줄이기
            </button>
            <button
              type="button"
              className="button"
              autoFocus
              onClick={onCancel}
            >
              취소
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
