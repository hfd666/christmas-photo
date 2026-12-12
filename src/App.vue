<template>
  <div class="app-shell">
    <div class="stars-layer" aria-hidden="true"></div>
    <div class="ground-glow" aria-hidden="true"></div>
    <ParticleStage ref="particles" />

    <Transition name="stage" mode="out-in">
      <IntroScreen
        v-if="phase === 'intro'"
        key="intro"
        @enter="enterScene"
        @skip="enterScene"
      />
      <ChristmasScene v-else key="scene" @celebrate="celebrate" />
    </Transition>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import ParticleStage from './components/ParticleStage.vue'
import IntroScreen from './components/IntroScreen.vue'
import ChristmasScene from './components/ChristmasScene.vue'

const phase = ref('intro')
const particles = ref(null)
let autoTimer = null

function enterScene() {
  if (phase.value !== 'intro') return
  phase.value = 'scene'
  clearTimeout(autoTimer)
  nextTick(() => particles.value?.entrance())
}

function celebrate() {
  particles.value?.hearts(window.innerWidth / 2, window.innerHeight * 0.52)
}

onMounted(() => {
  // 用户不操作时自动进入主场景
  autoTimer = setTimeout(enterScene, 5000)
})

onUnmounted(() => clearTimeout(autoTimer))
</script>

<style scoped>
.stage-enter-active,
.stage-leave-active {
  transition: opacity 0.45s ease, transform 0.45s var(--ease-pop);
}
.stage-enter-from {
  opacity: 0;
  transform: scale(1.03);
}
.stage-leave-to {
  opacity: 0;
  transform: scale(0.98);
}
</style>
