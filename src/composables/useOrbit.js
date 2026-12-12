import { ref, onMounted, onUnmounted } from 'vue'
import { prefersReducedMotion } from './motion.js'

/**
 * 照片环旋转控制：拖拽跟手 + 惯性滑行 + 自动旋转。
 * 角度单位为度，闭环 0–360（绕场景中心垂直轴，即用户感知的 360° 旋转）。
 */
export function useOrbit() {
  const angle = ref(0)
  const autoRotate = ref(!prefersReducedMotion())
  const dragging = ref(false)
  const didDrag = ref(false)

  let startX = 0
  let lastX = 0
  let velocity = 0
  let lastTime = 0
  let raf = null
  let pointerId = null

  function normalize(value) {
    return ((value % 360) + 360) % 360
  }

  function onPointerDown(event) {
    if (event.button !== undefined && event.button !== 0) return
    dragging.value = true
    didDrag.value = false
    startX = event.clientX
    lastX = event.clientX
    velocity = 0
    pointerId = event.pointerId
  }

  function onPointerMove(event) {
    if (!dragging.value) return
    const dx = event.clientX - lastX
    angle.value = normalize(angle.value + dx * 0.45)
    velocity = dx * 0.45
    lastX = event.clientX
    if (Math.abs(event.clientX - startX) > 6) didDrag.value = true
  }

  function onPointerUp(event) {
    if (!dragging.value) return
    dragging.value = false
    pointerId = null
    if (didDrag.value && Math.abs(velocity) < 0.15) velocity = 0
    if (!didDrag.value) velocity = 0
  }

  function nudge(degrees) {
    angle.value = normalize(angle.value + degrees)
    velocity = 0
  }

  function toggleAutoRotate() {
    autoRotate.value = !autoRotate.value
  }

  function tick(now) {
    const dt = Math.min((now - lastTime) / 1000 || 0, 0.05)
    lastTime = now
    if (!dragging.value) {
      if (Math.abs(velocity) > 0.02) {
        angle.value = normalize(angle.value + velocity)
        velocity *= 0.94
      } else if (autoRotate.value && !prefersReducedMotion()) {
        angle.value = normalize(angle.value + 8 * dt)
      }
    }
    raf = requestAnimationFrame(tick)
  }

  onMounted(() => {
    lastTime = performance.now()
    raf = requestAnimationFrame(tick)
  })

  onUnmounted(() => {
    if (raf) cancelAnimationFrame(raf)
  })

  return {
    angle,
    autoRotate,
    dragging,
    didDrag,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    nudge,
    toggleAutoRotate
  }
}
