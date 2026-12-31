import { asset } from '../data/asset'
import Icon from './Icon'
import TimeTable from './TimeTable'

const SKETCH = {
  haru: (
    <>
      <div className="say"><span className="say-voice">플레이리스트 만드는 프로젝트 열어줘</span></div>
      <div className="say">
        <Icon name="arrow" />
        <span>규칙</span><Icon name="arrow" />
        <span>배운 표현</span><Icon name="arrow" />
        <span>AI</span>
      </div>
      <p>이 순서로 알아듣고, 위험한 명령은 먼저 물어봅니다.</p>
    </>
  ),
  'path-mix': (
    <>
      <div className="way">
        <img src={asset('shots/cover-blueming.webp')} alt="시작 곡, 아이유 Blueming 앨범 표지" />
        <i /><i /><i /><i />
        <img src={asset('shots/cover-love-lee.webp')} alt="끝 곡, 악뮤 Love Lee 앨범 표지" />
      </div>
      <p>시작 곡에서 끝 곡까지, 원하는 시간에 맞춰 채웁니다.</p>
    </>
  ),
  scheduler: (
    <>
      <TimeTable compact />
      <p>모두 겹치는 시간을 찾고, 빠지는 사람도 알려줍니다.</p>
    </>
  ),
}

export default function ProjectCard({ project, onOpen }) {
  return (
    <div className="card">
      <p className="card-summary">{project.summary}</p>
      <p>{project.reason}</p>
      <div className="card-sketch">{SKETCH[project.id]}</div>
      <div className="card-foot">
        <p className="card-role">{project.role}</p>
        <button type="button" className="button" onClick={onOpen}>{project.more}</button>
      </div>
    </div>
  )
}
