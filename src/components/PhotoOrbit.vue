<template>
  <div
    class="orbit-stage"
    role="group"
    aria-label="可旋转的圣诞树照片环"
    @pointerdown="orbit.onPointerDown"
    @pointermove="orbit.onPointerMove"
    @pointerup="orbit.onPointerUp"
    @pointercancel="orbit.onPointerUp"
    @pointerleave="orbit.onPointerUp"
  >
    <div class="orbit-scene" :style="{ transform: `rotateY(${orbit.angle.value}deg)` }">
      <PhotoCard
        v-for="(photo, index) in photos"
        :key="photo.id"
        :photo="photo"
        :index="index"
        :step="step"
        :radius="radius"
        :checked="isChecked(photo.id)"
        @open="onCardClick(index, $event)"
      />
    </div>
    <p class="orbit-tip">← 拖动旋转 · 点击照片查看 →</p>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import PhotoCard from './PhotoCard.vue'
import { useOrbit } from '../composables/useOrbit.js'
import { useCheckins } from '../composables/useCheckins.js'

const props = defineProps({
  photos: { type: Array, required: true }
})
const emit = defineEmits(['open'])

const orbit = useOrbit()
const { isChecked } = useCheckins()

const vw = ref(typeof window !== 'undefined' ? window.innerWidth : 390)
function onResize() {
  vw.value = window.innerWidth
}
onMounted(() => window.addEventListener('resize', onResize))
onUnmounted(() => window.removeEventListener('resize', onResize))

const radius = computed(() => Math.max(140, Math.min(vw.value * 0.32, 300)))
const step = computed(() => 360 / props.photos.length)

function onCardClick(index) {
  // 拖拽结束后的 click 不应误触发查看
  if (orbit.didDrag.value) return
  emit('open', index)
}

defineExpose({
  nudge: orbit.nudge,
  toggleAutoRotate: orbit.toggleAutoRotate,
  autoRotate: orbit.autoRotate
})
</script>

<style scoped>
.orbit-stage {
  position: absolute;
  inset: 0;
  z-index: 12;
  perspective: 1100px;
  perspective-origin: 50% 46%;
  touch-action: none;
  cursor: grab;
}
.orbit-stage:active { cursor: grabbing; }
.orbit-scene {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  will-change: transform;
}
.orbit-tip {
  position: absolute;
  left: 50%;
  bottom: max(20px, env(safe-area-inset-bottom));
  transform: translateX(-50%);
  margin: 0;
  white-space: nowrap;
  font-size: 12px;
  letter-spacing: 0.08em;
  color: rgba(207, 228, 255, 0.75);
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.8);
  pointer-events: none;
}
</style>
