import { useEffect, useRef } from 'react'
import Icon from '../components/Icon'
import Shot from '../components/Shot'
import SongGraph from '../components/SongGraph'
import TimeTable from '../components/TimeTable'
import '../styles/detail.css'

const NIGHT_HOURS = [18, 19, 20, 21, 22, 23, 0, 1]

const DUTIES = [
  { icon: 'route', title: '곡 순서를 정하는 알고리즘', text: '수많은 후보 곡 중에서, 원하는 시간에 맞으면서 가장 자연스럽게 이어지는 순서를 계산합니다. (DAG, 동적 계획법)' },
  { icon: 'screen', title: '사용자가 보는 모든 화면', text: '곡을 고르는 첫 화면부터, 완성된 목록과 그래프를 보여주는 결과 화면까지 만들었습니다.' },
  { icon: 'music', title: 'Spotify 연결', text: '완성된 플레이리스트를 미리 듣는 기능과, Spotify 계정에 저장하는 기능을 만들었습니다.' },
]

const BODY = {
  haru: (
    <>
      <section className="section">
        <h3>말을 알아듣는 순서</h3>
        <p className="section-lead">자주 쓰는 말은 AI를 거치지 않고 바로 처리합니다. 위험한 명령은 실행하기 전에 먼저 묻습니다.</p>
        <div className="board lane">
          <span className="lane-voice">3000번 포트 꺼줘</span>
          <ol>
            <li><b>규칙</b><span>자주 하는 말은 여기서 바로 끝냅니다.</span></li>
            <li><b>배운 표현</b><span>전에 AI가 풀어 준 말을 기억해 두었다가 씁니다.</span></li>
            <li><b>AI</b><span>처음 듣는 말만 AI에게 물어봅니다.</span></li>
          </ol>
        </div>
      </section>
      <section className="section plan">
        <div>
          <h3>추후 계획: 로컬 AI</h3>
          <p>처음에는 성능 좋은 유료 모델을 두뇌로 쓰려고 했습니다. 하지만 주인장은 돈이 없고, 남이 만든 모델을 그대로 가져다 쓰기만 하는 것도 아쉬웠습니다.</p>
          <p>적은 돈으로, 개인정보를 밖으로 보내지 않으면서도 제대로 일하는 AI가 목표입니다.</p>
        </div>
        <div className="laptop">
          <span className="is-me">하루야, 크롬 왼쪽에 놔줘</span>
          <span>왼쪽에 놓았어요.</span>
        </div>
        <ol className="steps">
          <li>유료 모델을 두뇌로 시작</li>
          <li className="steps-arrow" aria-hidden="true"><Icon name="arrow" /></li>
          <li className="is-now">지금은 파인 튜닝 준비</li>
          <li className="steps-arrow" aria-hidden="true"><Icon name="arrow" /></li>
          <li>내 노트북에서 돌아가는 Haru</li>
        </ol>
      </section>
    </>
  ),
  'path-mix': (
    <>
      <section className="section">
        <h3>수많은 길 중 하나를 고릅니다</h3>
        <p className="section-lead">비슷한 곡끼리 이어 그래프를 만들고, 원하는 시간에 맞으면서 가장 자연스럽게 이어지는 길을 찾습니다.</p>
        <div className="board"><SongGraph /></div>
      </section>
      <section className="section section-follow">
        <h3>우작이 맡은 일</h3>
        <p className="section-lead">둘이서 나눠 만들었습니다. 후보 곡을 모으고 곡끼리 얼마나 비슷한지 점수를 매기는 일은 팀원이 했고, 나머지를 우작이 맡았습니다.</p>
        <ul className="duties">
          {DUTIES.map(({ icon, title, text }) => (
            <li key={icon}><Icon name={icon} /><b>{title}</b><p>{text}</p></li>
          ))}
        </ul>
      </section>
    </>
  ),
  scheduler: (
    <>
      <section className="section">
        <h3>각자 칠하면 겹치는 시간이 보입니다</h3>
        <p className="section-lead">친구마다 되는 시간을 칠하면, 많이 겹치는 순서대로 보여줍니다.</p>
        <div className="board board-paper"><TimeTable /></div>
      </section>
      <section className="section section-follow">
        <h3>친구가 그만두지 않게</h3>
        <p className="section-lead">링크를 받은 친구가 끝까지 칠하도록, 걸리는 부분을 줄였습니다.</p>
        <div className="cares">
          <div>
            <span className="cares-link">되는 시간 칠해줘!</span>
            <b>친구는 가입 없이 링크로 바로 들어옵니다</b>
          </div>
          <div>
            <div className="night" aria-hidden="true">
              <i />
              {NIGHT_HOURS.map((h) => <span key={h}>{h}시</span>)}
            </div>
            <b>자정을 넘기는 약속도 끊지 않고 한 구간으로 봅니다</b>
          </div>
          <div>
            <p className="missing"><strong>4/5명</strong>영희 안 됨</p>
            <b>다 되는 시간이 없으면 누가 빠지는지 알려줍니다</b>
          </div>
        </div>
      </section>
    </>
  ),
}

export default function ProjectDetail({ project, onClose }) {
  const backRef = useRef(null)
  const { name, summary, role, tech, link, why } = project

  useEffect(() => {
    backRef.current.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <main className="detail" data-project={project.id}>
      <div className="detail-bar">
        <button type="button" className="detail-back" ref={backRef} onClick={onClose}>
          <Icon name="arrow" />공방으로 돌아가기
        </button>
      </div>
      <div className="detail-top">
        <h1 className="project-name">{name}</h1>
        <div className="facts">
          <p className="card-summary">{summary}</p>
          <dl>
            <dt>역할</dt><dd>{role}</dd>
            <dt>기술</dt><dd>{tech}</dd>
          </dl>
          <a className="button" href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
        </div>
        <Shot project={project} />
      </div>

      <section className="section why">
        <h3>왜 만들었나</h3>
        <div>
          <p className="why-quote">{why.quote}</p>
          <p className="why-body">{why.body}</p>
        </div>
      </section>

      {BODY[project.id]}
    </main>
  )
}
