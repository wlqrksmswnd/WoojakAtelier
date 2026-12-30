import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="notfound">
      <h1>주인장이 뭔가 실수를 했나봐요.</h1>
      <p>404, 찾는 페이지가 없습니다. 아마 곧 해결할 거예요.</p>
      <Link className="button" to="/">공방으로 돌아가기</Link>
    </main>
  )
}
