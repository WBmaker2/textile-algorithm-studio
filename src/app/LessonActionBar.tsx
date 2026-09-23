type Props = {
  label: string
  pulse: boolean
  onPrimary: () => void
  onSection: () => void
}

export function LessonActionBar({ label, pulse, onPrimary, onSection }: Props) {
  return (
    <div className="actionbar">
      <button
        type="button"
        className={`button button--primary${pulse ? ' button--pulse' : ''}`}
        onClick={onPrimary}
      >
        {label}
      </button>
      <button type="button" className="ghost-button" onClick={onSection}>
        옆 단면 바로 보기
      </button>
      <span className="actionbar__hint">
        검사는 반복 경계를 넘어 이어지는 뜀실까지 셉니다.
      </span>
    </div>
  )
}
