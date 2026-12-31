import { asset } from '../data/asset'

const IMAGES = {
  haru: { src: asset('shots/haru-bg.webp'), small: asset('shots/haru-bg-small.webp'), alt: '코드는 큰 모니터에, 크롬은 노트북에 놓은 Haru 화면' },
  'path-mix': { src: asset('shots/pathmix.webp'), alt: '아이유 Blueming에서 악뮤 Love Lee까지 40분을 고른 Path Mix 화면' },
  scheduler: { src: asset('shots/scheduler.webp'), small: asset('shots/scheduler-small.webp'), alt: '되는 시간 순위와 날짜별로 겹친 정도를 보여주는 스케줄러 화면' },
}

// 프로젝트 화면 위에 진행 상태를 테이프 스티커로 붙인다.
export default function Shot({ project, onClick }) {
  const { src, small, alt } = IMAGES[project.id]
  return (
    <div className="shot" onClick={onClick}>
      <div className="shot-screen">
        <picture>
          {small && <source media="(max-width: 800px)" srcSet={small} />}
          <img src={src} alt={alt} />
        </picture>
        {project.id === 'haru' && <img className="shot-haru-face" src={asset('shots/haru.svg')} alt="" />}
      </div>
      <span className={project.status === '완성' ? 'sticker is-done' : 'sticker'}>{project.status}</span>
    </div>
  )
}
