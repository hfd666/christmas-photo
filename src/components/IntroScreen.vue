<template>
  <div class="intro">
    <div class="intro-inner">
      <p class="kicker">CHRISTMAS · 2026</p>
      <h1 class="title">Merry<br /><span>Christmas</span></h1>
      <div class="divider"><i></i><span>✦</span><i></i></div>
      <p class="subtitle">一份给你的圣诞惊喜</p>
      <p class="hint">这里有挂满回忆的圣诞树，和只属于我们的照片。</p>
      <button class="enter-btn" type="button" @click="$emit('enter')">
        开启圣诞惊喜 <span aria-hidden="true">→</span>
      </button>
      <button class="skip-btn" type="button" @click="$emit('skip')">跳过动画</button>
    </div>
    <p class="foot">MADE WITH LOVE · FOR YOU</p>
  </div>
</template>

<script setup>
defineEmits(['enter', 'skip'])
</script>

<style scoped>
.intro {
  position: relative;
  z-index: 10;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  padding: 24px;
  text-align: center;
}
.intro-inner {
  animation: rise 0.9s var(--ease-pop) both;
}
.kicker {
  margin: 0 0 18px;
  font-size: 12px;
  letter-spacing: 0.42em;
  color: var(--gold);
}
.title {
  margin: 0;
  font-size: clamp(46px, 12vw, 92px);
  line-height: 1.02;
  font-weight: 800;
  letter-spacing: 0.02em;
  color: #fff;
  text-shadow: 0 0 32px rgba(245, 196, 81, 0.35);
}
.title span {
  background: linear-gradient(180deg, #fff4cf 0%, var(--gold) 60%, #d99b2b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin: 22px 0 14px;
  color: var(--gold);
}
.divider i {
  display: block;
  width: 46px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(245, 196, 81, 0.7));
}
.divider i:last-child {
  background: linear-gradient(90deg, rgba(245, 196, 81, 0.7), transparent);
}
.subtitle {
  margin: 0;
  font-size: clamp(16px, 4vw, 22px);
  letter-spacing: 0.18em;
  color: var(--ink);
}
.hint {
  margin: 14px auto 30px;
  max-width: 340px;
  font-size: 13px;
  line-height: 1.7;
  color: var(--muted);
}
.enter-btn {
  min-width: 220px;
  min-height: 48px;
  padding: 0 28px;
  border: 1px solid rgba(255, 228, 163, 0.5);
  border-radius: 999px;
  background: linear-gradient(135deg, var(--red) 0%, #8e1c1c 100%);
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.08em;
  box-shadow: 0 10px 36px rgba(198, 40, 40, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2);
  transition: transform 0.2s var(--ease-pop), box-shadow 0.2s;
}
.enter-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 44px rgba(198, 40, 40, 0.55);
}
.enter-btn span {
  display: inline-block;
  margin-left: 6px;
  transition: transform 0.2s;
}
.enter-btn:hover span { transform: translateX(4px); }
.skip-btn {
  display: block;
  margin: 18px auto 0;
  padding: 8px 16px;
  border: 0;
  background: transparent;
  color: var(--muted);
  font-size: 12px;
  text-decoration: underline;
  text-underline-offset: 4px;
}
.foot {
  position: absolute;
  bottom: max(18px, env(safe-area-inset-bottom));
  margin: 0;
  font-size: 10px;
  letter-spacing: 0.3em;
  color: rgba(159, 179, 209, 0.65);
}
@keyframes rise {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
