<template>
  <canvas ref="snowCanvas" class="snow-canvas" aria-hidden="true"></canvas>
  <canvas ref="fxCanvas" class="fx-canvas" aria-hidden="true"></canvas>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { createParticleEngine } from '../composables/useParticles.js'

const snowCanvas = ref(null)
const fxCanvas = ref(null)
let engine = null

onMounted(() => {
  engine = createParticleEngine(snowCanvas.value, fxCanvas.value)
  engine.start()
})

onUnmounted(() => engine?.destroy())

defineExpose({
  entrance: () => engine?.entrance(),
  hearts: (x, y) => engine?.hearts(x, y)
})
</script>

<style scoped>
.snow-canvas,
.fx-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.snow-canvas { z-index: 1; }
.fx-canvas { z-index: 60; }
</style>
