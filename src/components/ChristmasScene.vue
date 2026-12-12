<template>
  <div class="scene">
    <header class="scene-header">
      <div class="brand">
        <span class="brand-icon" aria-hidden="true">✦</span>
        <div>
          <h1>圣诞相册</h1>
          <p>Christmas Photo</p>
        </div>
      </div>
      <div class="header-actions">
        <span class="progress">已打卡 <strong>{{ checkedCount }}</strong> / {{ photos.length }}</span>
        <button class="rotate-toggle" type="button" :aria-pressed="autoRotating" @click="toggleRotate">
          {{ autoRotating ? '自动旋转 · 开' : '自动旋转 · 关' }}
        </button>
      </div>
    </header>

    <div class="scene-body">
      <TreeArt />
      <PhotoOrbit ref="orbitRef" :photos="photos" @open="openPhoto" />
    </div>

    <PhotoViewer
      :visible="activeIndex !== null"
      :photos="photos"
      :index="activeIndex === null ? 0 : activeIndex"
      :checked="activePhoto ? isChecked(activePhoto.id) : false"
      @close="close"
      @prev="prev"
      @next="next"
      @checkin="onCheckin"
    />
  </div>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import TreeArt from './TreeArt.vue'
import PhotoOrbit from './PhotoOrbit.vue'
import PhotoViewer from './PhotoViewer.vue'
import { photos } from '../data/photos.js'
import { useCheckins } from '../composables/useCheckins.js'
import { prefersReducedMotion } from '../composables/motion.js'

const emit = defineEmits(['celebrate'])
const { checkedCount, isChecked, check } = useCheckins()

const orbitRef = ref(null)
const activeIndex = ref(null)
const autoRotating = ref(!prefersReducedMotion())

const activePhoto = computed(() =>
  activeIndex.value === null ? null : photos[activeIndex.value]
)

function openPhoto(index) {
  activeIndex.value = index
}
function close() {
  activeIndex.value = null
}
function prev() {
  if (activeIndex.value === null) return
  activeIndex.value = (activeIndex.value - 1 + photos.length) % photos.length
}
function next() {
  if (activeIndex.value === null) return
  activeIndex.value = (activeIndex.value + 1) % photos.length
}
function onCheckin(id) {
  if (check(id)) emit('celebrate')
}
function toggleRotate() {
  autoRotating.value = !autoRotating.value
  orbitRef.value?.toggleAutoRotate()
}
function onKeydown(event) {
  if (activeIndex.value !== null) return
  if (event.key === 'ArrowLeft') orbitRef.value?.nudge(-15)
  else if (event.key === 'ArrowRight') orbitRef.value?.nudge(15)
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<style scoped>
.scene {
  position: relative;
  z-index: 10;
  width: 100%;
  height: 100%;
}
.scene-header {
  position: absolute;
  z-index: 20;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: max(16px, env(safe-area-inset-top)) 18px 12px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
}
.brand-icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: rgba(245, 196, 81, 0.12);
  border: 1px solid rgba(245, 196, 81, 0.4);
  color: var(--gold);
  font-size: 18px;
}
.brand h1 {
  margin: 0;
  font-size: 16px;
  letter-spacing: 0.08em;
}
.brand p {
  margin: 2px 0 0;
  font-size: 10px;
  letter-spacing: 0.2em;
  color: var(--muted);
}
.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
.progress {
  padding: 7px 12px;
  border-radius: 999px;
  background: rgba(11, 30, 61, 0.7);
  border: 1px solid rgba(245, 196, 81, 0.25);
  font-size: 12px;
  white-space: nowrap;
  color: #dce8fa;
}
.progress strong {
  color: var(--gold);
  font-size: 14px;
}
.rotate-toggle {
  min-height: 36px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(159, 179, 209, 0.35);
  background: rgba(11, 30, 61, 0.55);
  color: #dce8fa;
  font-size: 11px;
  white-space: nowrap;
}
.scene-body {
  position: absolute;
  inset: 0;
}
@media (max-width: 480px) {
  .brand h1 { font-size: 14px; }
  .progress { font-size: 11px; padding: 6px 9px; }
  .rotate-toggle { font-size: 10px; padding: 0 8px; }
}
</style>
