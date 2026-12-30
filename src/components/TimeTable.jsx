// 색은 스케줄러 앱의 형광펜 색(lib/paintColors.ts)이다.
const PEOPLE = [
  { name: '민수', color: '#ffe14d', free: [0, 1, 1, 1, 1, 1, 0, 0] },
  { name: '영희', color: '#ffb35c', free: [1, 1, 1, 1, 1, 0, 0, 0] },
  { name: '수진', color: '#b8e46a', free: [0, 0, 1, 1, 1, 1, 1, 1] },
  { name: '지훈', color: '#8ccbff', free: [0, 0, 1, 1, 1, 1, 1, 0] },
  { name: '나', color: '#c6b0ff', free: [0, 1, 1, 1, 1, 1, 1, 0] },
]
const HOURS = [12, 13, 14, 15, 16, 17, 18, 19]
const OVERLAP = HOURS.map((_, i) => PEOPLE.filter((p) => p.free[i]).length)

export default function TimeTable({ compact = false }) {
  return (
    <div className={compact ? 'times times-compact' : 'times'} role="img"
      aria-label="다섯 명이 칠한 시간이 14시부터 16시까지 모두 겹치는 표">
      {PEOPLE.map(({ name, color, free }) => (
        <div className="times-row" key={name}>
          <span className="times-name">{name}</span>
          {free.map((on, i) => (
            <i key={HOURS[i]} style={on ? { background: color } : undefined}
              className={[on && !free[i - 1] && 'is-start', on && !free[i + 1] && 'is-end'].filter(Boolean).join(' ')} />
          ))}
        </div>
      ))}
      {!compact && (
        <div className="times-row times-sum">
          <span className="times-name">겹침</span>
          {OVERLAP.map((n, i) => <i key={HOURS[i]} style={{ '--n': n / PEOPLE.length }}>{n}명</i>)}
        </div>
      )}
      <div className="times-row times-hours">
        <span className="times-name" />
        {HOURS.map((h) => <span key={h}>{h}시</span>)}
      </div>
    </div>
  )
}
