import { useLocation, useMatch } from 'react-router-dom'
import { PROJECTS } from './data/projects'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

// 상세페이지는 메인 위에 겹쳐 열린다. 그래서 두 주소가 같은 Home을 쓴다.
export default function App() {
  const { pathname } = useLocation()
  const id = useMatch('/projects/:id')?.params.id ?? null
  const known = pathname === '/' || PROJECTS.some((p) => p.id === id)
  return known ? <Home projectId={id} /> : <NotFound />
}
