export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
// 손가락으로 넘기는 기기(폰, 태블릿)
export const isTouch = matchMedia('(hover: none) and (pointer: coarse)').matches
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
