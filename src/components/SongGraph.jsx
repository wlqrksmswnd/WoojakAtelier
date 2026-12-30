const COLUMNS = [
  { x: 60, ys: [170], pick: 0 },
  { x: 190, ys: [70, 170, 270], pick: 1 },
  { x: 330, ys: [40, 130, 215, 300], pick: 2 },
  { x: 470, ys: [60, 160, 280], pick: 0 },
  { x: 610, ys: [45, 135, 220, 300], pick: 1 },
  { x: 750, ys: [80, 190, 270], pick: 1 },
  { x: 890, ys: [170], pick: 0 },
]
const REACH = 125
const LAST = COLUMNS.length - 1

const lines = COLUMNS.slice(1).flatMap((to, c) => {
  const from = COLUMNS[c]
  return from.ys.flatMap((y1, i) => to.ys.map((y2, j) => ({
    x1: from.x, y1, x2: to.x, y2,
    on: i === from.pick && j === to.pick,
    near: Math.abs(y1 - y2) < REACH,
  })))
}).filter((l) => l.on || l.near)

export default function SongGraph() {
  return (
    <svg className="graph" viewBox="0 0 950 345" role="img"
      aria-label="여러 후보 곡 중 시작 곡에서 끝 곡까지 하나의 길이 골라진 그래프">
      {lines.map(({ x1, y1, x2, y2, on }) => (
        <line key={`${x1}-${y1}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} className={on ? 'is-on' : undefined} />
      ))}
      {COLUMNS.flatMap(({ x, ys, pick }, c) => ys.map((y, i) => {
        const end = c === 0 || c === LAST
        return <circle key={`${x}-${y}`} cx={x} cy={y} r={end ? 20 : i === pick ? 13 : 9} className={i === pick ? 'is-on' : undefined} />
      }))}
      <text x="60" y="222">시작 곡</text>
      <text x="890" y="222">끝 곡</text>
    </svg>
  )
}
