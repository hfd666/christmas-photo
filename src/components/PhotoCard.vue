<template>
  <div class="photo-slot" :style="slotStyle">
    <span class="hanger" aria-hidden="true"></span>
    <button class="photo-card" type="button" :aria-label="`查看照片：${photo.title}`" @click="$emit('open', $event)">
      <img :src="photo.src" :alt="photo.title" draggable="false" />
      <span class="photo-shade"></span>
      <span class="photo-tag">{{ photo.title }}</span>
      <span v-if="checked" class="checked">✓</span>
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  photo: { type: Object, required: true },
  index: { type: Number, required: true },
  step: { type: Number, required: true },
  radius: { type: Number, required: true },
  checked: { type: Boolean, default: false }
})
defineEmits(['open'])

const slotStyle = computed(() => ({
  transform: `rotateY(${props.index * props.step}deg) translateZ(${props.radius}px)`
}))
</script>

<style scoped>
.photo-slot {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 116px;
  height: 154px;
  margin-left: -58px;
  margin-top: -77px;
  transform-style: preserve-3d;
  backface-visibility: hidden;
}
.hanger {
  position: absolute;
  left: 50%;
  bottom: 100%;
  width: 1px;
  height: 22px;
  background: linear-gradient(180deg, rgba(245, 196, 81, 0), rgba(245, 196, 81, 0.8));
}
.hanger::before {
  content: '';
  position: absolute;
  top: -4px;
  left: -3px;
  width: 7px;
  height: 7px;
  border: 1px solid var(--gold);
  border-radius: 50%;
}
.photo-card {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 2px solid rgba(245, 196, 81, 0.85);
  border-radius: 9px;
  overflow: hidden;
  background: #0f2740;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.5), 0 0 16px rgba(245, 196, 81, 0.2);
  transform-origin: 50% -22px;
  animation: sway 4.2s ease-in-out infinite;
  transition: box-shadow 0.25s, border-color 0.25s;
}
.photo-slot:nth-child(2n) .photo-card { animation-duration: 4.8s; animation-delay: -1.2s; }
.photo-slot:nth-child(3n) .photo-card { animation-duration: 5.4s; animation-delay: -2.1s; }
.photo-card:hover {
  border-color: #fff0c2;
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.6), 0 0 26px rgba(245, 196, 81, 0.55);
}
.photo-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}
.photo-shade {
  position: absolute;
  inset: auto 0 0 0;
  height: 42%;
  background: linear-gradient(180deg, transparent, rgba(6, 18, 41, 0.92));
}
.photo-tag {
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 8px;
  font-size: 12px;
  text-align: left;
  color: #fff;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.7);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.checked {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 20px;
  height: 20px;
  line-height: 20px;
  border-radius: 50%;
  background: var(--red);
  color: #fff;
  font-size: 12px;
  box-shadow: 0 0 10px rgba(198, 40, 40, 0.7);
}
@keyframes sway {
  0%, 100% { transform: rotate(-2.2deg); }
  50% { transform: rotate(2.2deg); }
}
@media (max-width: 480px) {
  .photo-slot { width: 96px; height: 128px; margin-left: -48px; margin-top: -64px; }
  .photo-tag { font-size: 11px; }
}
</style>
