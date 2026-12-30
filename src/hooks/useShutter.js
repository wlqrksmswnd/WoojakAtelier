import { useCallback, useEffect, useRef } from 'react'
import { clamp, ease, isTouch, reducedMotion } from './motion'

// 장면 하나에서 다음 장면까지의 스크롤 중 12~80%에서 셔터가 올라가고, 나머지는 멈춰서 읽는 시간이다.
const START = 0.12
const END = 0.8
// 마지막 장면에서 머무는 길이. 폰은 한 번 쓸면 바로 연락처로 넘어가야 하므로 짧다.
const LAST_REST = isTouch ? 0.05 : 0.4

// 셔터가 움직이는 전체 길이(장면 단위)와, 장면마다 멈추는 자리
export const shutterSpan = (sceneCount) => sceneCount - 1 + LAST_REST
export const sceneStop = (index) => Math.max(0, index - 0.03)

// 폰에서는 주소창이 접히면 innerHeight가 바뀌므로, 늘 일정한 무대 높이를 기준으로 삼는다.
const stageHeight = (pin) => pin.querySelector('.hold').offsetHeight

// 셔터가 움직이는 스크롤 길이. 연락처가 화면 아래에 나타나기 직전까지다.
const shutterRange = (pin, contact) =>
  Math.max(1, contact.getBoundingClientRect().top - pin.getBoundingClientRect().top - stageHeight(pin))

// 스크롤 위치에 맞춰 셔터를 올리고, 끝에서는 마지막 장면을 뒤로 물린다. 스크롤이 멈추면 계산도 멈춘다.
export default function useShutter({ pinRef, edgeRef, headerRef, contactRef, sceneCount }) {
  const span = shutterSpan(sceneCount)
  const snap = useRef(false)

  // 마지막 장면 다음 번호(sceneCount)는 연락처다.
  const scrollToScene = useCallback((index, smooth = true) => {
    const pin = pinRef.current
    const contact = contactRef.current
    let top
    if (index >= sceneCount) top = contact.getBoundingClientRect().top + scrollY
    else if (reducedMotion()) top = pin.querySelectorAll('.scene')[index].offsetTop
    else top = (shutterRange(pin, contact) * sceneStop(index)) / span
    // 바로 건너뛸 때는 중간 셔터가 움직이지 않게 한다.
    snap.current = !smooth
    scrollTo({ top, behavior: smooth && !reducedMotion() ? 'smooth' : 'instant' })
  }, [pinRef, contactRef, sceneCount, span])

  useEffect(() => {
    if (reducedMotion()) return
    const pin = pinRef.current
    const edge = edgeRef.current
    const header = headerRef.current
    const contact = contactRef.current
    const contactBody = contact.firstElementChild
    const scenes = [...pin.querySelectorAll('.scene')]
    let current = null
    let frame = 0
    let last = 0

    const draw = (progress) => {
      const t = progress * span
      const k = Math.min(sceneCount - 1, Math.floor(t))
      const open = k < sceneCount - 1 ? ease(clamp((t - k - START) / (END - START))) : 0
      const active = open > 0.5 ? k + 1 : k
      scenes.forEach((scene, i) => {
        const cut = i < k ? 100 : i === k ? open * 100 : 0
        scene.style.clipPath = cut ? `inset(0 0 ${cut}% 0)` : ''
        scene.style.visibility = i < k || i > k + 1 || (i === k + 1 && !open) ? 'hidden' : ''
        scene.inert = i !== active
        const body = scene.querySelector('.scene-body')
        if (body) body.style.transform = i === k + 1 ? `translate3d(0,${(1 - open) * 14}vh,0)` : ''
      })
      edge.style.visibility = open > 0 && open < 1 ? 'visible' : 'hidden'
      edge.style.transform = `translate3d(0,${(1 - open) * stageHeight(pin) - 17}px,0)`
      header.style.visibility = progress > 0.03 ? 'hidden' : ''
    }

    // 연락처는 스크롤을 그대로 따라 올라오므로, 물러나는 장면도 늦추지 않고 같은 박자로 움직인다.
    const cover = () => {
      const c = clamp(1 - contact.getBoundingClientRect().top / stageHeight(pin))
      const lastScene = scenes[sceneCount - 1]
      lastScene.style.transform = c ? `scale(${1 - c * 0.1})` : ''
      lastScene.style.opacity = c ? 1 - c * 0.65 : ''
      lastScene.style.borderRadius = c ? `${Math.min(1, c * 5) * 1.5}rem` : ''
      contactBody.style.transform = c < 1 ? `translate3d(0,${(1 - c) * 16}vh,0)` : ''
    }

    const tick = (now) => {
      frame = 0
      const dt = Math.min(now - last, 50) || 16
      last = now
      const target = clamp(-pin.getBoundingClientRect().top / shutterRange(pin, contact))
      current = current === null || snap.current ? target : current + (target - current) * (1 - Math.exp(-dt / 80))
      snap.current = false
      if (Math.abs(target - current) < 0.0002) current = target
      draw(current)
      cover()
      if (current !== target) frame = requestAnimationFrame(tick)
    }
    const kick = () => {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    addEventListener('scroll', kick, { passive: true })
    addEventListener('resize', kick)
    kick()
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', kick)
      removeEventListener('resize', kick)
    }
  }, [pinRef, edgeRef, headerRef, contactRef, sceneCount, span])

  return scrollToScene
}
