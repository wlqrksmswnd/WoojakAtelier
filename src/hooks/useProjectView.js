import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { reducedMotion } from './motion'

const PARTS = { shot: '.shot', name: '.project-name', card: '.card, .facts' }

const setNames = (scope, on) => {
  for (const [name, selector] of Object.entries(PARTS)) {
    const el = scope?.querySelector(selector)
    if (el) el.style.viewTransitionName = on ? name : ''
  }
}

// 주소가 바뀌면 화면, 이름, 카드가 제자리에서 이어지도록 상세페이지를 열고 닫는다.
// 반환값은 지금 화면에 보여야 하는 프로젝트의 id다.
export default function useProjectView(projectId) {
  const [shown, setShown] = useState(projectId)

  useEffect(() => {
    if (projectId === shown) return
    if (reducedMotion() || !document.startViewTransition) {
      setShown(projectId)
      return
    }
    const scene = document.querySelector(`.scene[data-project="${projectId ?? shown}"]`)
    const detail = () => document.querySelector('.detail')
    const before = projectId ? scene : detail()
    const card = before.querySelector(PARTS.card)
    document.documentElement.style.setProperty('--card-morph', getComputedStyle(card).backgroundColor)

    setNames(before, true)
    const transition = document.startViewTransition(() => {
      setNames(before, false)
      flushSync(() => setShown(projectId))
      setNames(projectId ? detail() : scene, true)
    })
    transition.finished.finally(() => {
      setNames(scene, false)
      setNames(detail(), false)
    })
  }, [projectId, shown])

  return shown
}
