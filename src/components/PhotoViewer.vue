<template>
  <Teleport to="body">
    <Transition name="viewer">
      <div v-if="visible" class="viewer" role="dialog" aria-modal="true" :aria-label="photo.title">
        <div class="viewer-backdrop" @click="$emit('close')"></div>

        <div class="viewer-panel" @touchstart="onTouchStart" @touchend="onTouchEnd">
          <button class="close-btn" type="button" aria-label="关闭查看" @click="$emit('close')">×</button>

          <div class="photo-frame">
            <img :src="photo.src" :alt="photo.title" draggable="false" />
            <span class="frame-glow" aria-hidden="true"></span>
          </div>

          <div class="photo-meta">
            <p class="index">{{ pad(index + 1) }} <span>/ {{ pad(photos.length) }}</span></p>
            <h2>{{ photo.title }}</h2>
            <p class="wish">{{ photo.wish }}</p>
            <p class="date">{{ photo.date }} · CHRISTMAS</p>
            <button
              class="checkin-btn"
              :class="{ done: checked }"
              type="button"
              @click="$emit('checkin', photo.id)"
            >
              <span aria-hidden="true">{{ checked ? '✓' : '♥' }}</span>
              {{ checked ? '已打卡' : '打卡留念' }}
            </button>
            <p class="tip">← → 切换 · Esc 关闭</p>
          </div>

          <button class="nav prev" type="button" aria-label="上一张" @click="$emit('prev')">‹</button>
          <button class="nav next" type="button" aria-label="下一张" @click="$emit('next')">›</button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  visible: { type: Boolean, default: false },
  photos: { type: Array, required: true },
  index: { type: Number, required: true },
  checked: { type: Boolean, default: false }
})
const emit = defineEmits(['close', 'prev', 'next', 'checkin'])

const photo = computed(() => props.photos[props.index] || props.photos[0])
const pad = (n) => String(n).padStart(2, '0')
let touchX = 0

function onTouchStart(event) {
  touchX = event.changedTouches[0]?.clientX || 0
}
function onTouchEnd(event) {
  const dx = (event.changedTouches[0]?.clientX || 0) - touchX
  if (dx > 50) emit('prev')
  else if (dx < -50) emit('next')
}

function onKeydown(event) {
  if (!props.visible) return
  if (event.key === 'Escape') emit('close')
  else if (event.key === 'ArrowLeft') emit('prev')
  else if (event.key === 'ArrowRight') emit('next')
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<style scoped>
.viewer {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}
.viewer-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(3, 10, 24, 0.82);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
.viewer-panel {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 260px;
  gap: 28px;
  align-items: center;
  width: min(880px, 96vw);
  max-height: 92vh;
}
.photo-frame {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 0;
}
.photo-frame img {
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 74vh;
  object-fit: contain;
  border: 3px solid rgba(245, 196, 81, 0.9);
  border-radius: 12px;
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.7), 0 0 42px rgba(245, 196, 81, 0.25);
}
.frame-glow {
  position: absolute;
  inset: -14px;
  border-radius: 20px;
  border: 1px solid rgba(245, 196, 81, 0.22);
  pointer-events: none;
}
.photo-meta { color: var(--ink); }
.photo-meta .index {
  margin: 0 0 10px;
  font-size: 13px;
  letter-spacing: 0.24em;
  color: var(--gold);
}
.photo-meta .index span { color: var(--muted); }
.photo-meta h2 {
  margin: 0 0 14px;
  font-size: clamp(24px, 4vw, 34px);
  letter-spacing: 0.04em;
}
.photo-meta .wish {
  margin: 0 0 18px;
  font-size: 15px;
  line-height: 1.9;
  color: #dce8fa;
}
.photo-meta .date {
  margin: 0 0 24px;
  font-size: 12px;
  letter-spacing: 0.2em;
  color: var(--muted);
}
.checkin-btn {
  min-width: 150px;
  min-height: 44px;
  border-radius: 999px;
  border: 1px solid rgba(245, 196, 81, 0.6);
  background: linear-gradient(135deg, var(--red) 0%, #8e1c1c 100%);
  color: #fff;
  font-weight: 600;
  box-shadow: 0 8px 26px rgba(198, 40, 40, 0.4);
  transition: transform 0.2s var(--ease-pop), opacity 0.2s;
}
.checkin-btn span { margin-right: 6px; }
.checkin-btn:hover { transform: translateY(-2px); }
.checkin-btn.done {
  background: rgba(27, 94, 60, 0.7);
  border-color: rgba(245, 196, 81, 0.3);
  box-shadow: none;
  opacity: 0.9;
}
.tip {
  margin: 16px 0 0;
  font-size: 11px;
  color: rgba(159, 179, 209, 0.7);
}
.close-btn {
  position: absolute;
  top: max(8px, env(safe-area-inset-top));
  right: 8px;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 26px;
  line-height: 1;
}
.nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 64px;
  border: 0;
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
  font-size: 34px;
  line-height: 1;
  border-radius: 10px;
}
.nav:hover { background: rgba(255, 255, 255, 0.18); }
.nav.prev { left: -8px; }
.nav.next { right: -8px; }

.viewer-enter-active, .viewer-leave-active { transition: opacity 0.3s ease; }
.viewer-enter-from, .viewer-leave-to { opacity: 0; }
.viewer-enter-active .photo-frame img { animation: photoIn 0.36s var(--ease-pop) both; }
.viewer-leave-active .photo-frame img { animation: photoOut 0.24s ease-in both; }
@keyframes photoIn {
  from { opacity: 0; transform: perspective(900px) rotateY(-32deg) scale(0.68) translateY(26px); }
  to { opacity: 1; transform: perspective(900px) rotateY(0) scale(1) translateY(0); }
}
@keyframes photoOut {
  from { opacity: 1; transform: scale(1); }
  to { opacity: 0; transform: scale(0.8) translateY(16px); }
}

@media (max-width: 720px) {
  .viewer-panel {
    grid-template-columns: 1fr;
    gap: 14px;
    align-content: center;
    max-height: 94vh;
  }
  .photo-frame img { max-height: 52vh; }
  .photo-meta { text-align: center; }
  .photo-meta h2 { margin-bottom: 8px; }
  .photo-meta .wish { margin-bottom: 10px; font-size: 14px; }
  .photo-meta .date { margin-bottom: 14px; }
  .tip { display: none; }
  .nav { top: 38%; width: 40px; height: 52px; font-size: 28px; }
  .nav.prev { left: 0; }
  .nav.next { right: 0; }
}
</style>
