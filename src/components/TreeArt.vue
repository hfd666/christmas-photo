<template>
  <div class="tree-wrap" aria-hidden="true">
    <svg class="tree" viewBox="0 0 320 470" role="img" aria-label="圣诞树">
      <defs>
        <linearGradient id="treeGrad" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#2e8b57" />
          <stop offset="55%" stop-color="#1b5e3c" />
          <stop offset="100%" stop-color="#0e3b26" />
        </linearGradient>
        <radialGradient id="starGlow">
          <stop offset="0%" stop-color="#fff6cf" stop-opacity="1" />
          <stop offset="40%" stop-color="#f5c451" stop-opacity="0.65" />
          <stop offset="100%" stop-color="#f5c451" stop-opacity="0" />
        </radialGradient>
        <filter id="softGlow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse cx="160" cy="432" rx="118" ry="18" fill="rgba(215,235,255,0.18)" />
      <rect x="142" y="360" width="36" height="62" rx="5" fill="#5b3a21" />
      <rect x="142" y="360" width="36" height="10" rx="3" fill="#6d4829" />

      <g class="tree-body">
        <polygon points="160,54 104,182 216,182" fill="url(#treeGrad)" />
        <polygon points="160,128 82,286 238,286" fill="url(#treeGrad)" />
        <polygon points="160,198 54,372 266,372" fill="url(#treeGrad)" />
        <path d="M160 54 L104 182 L216 182 Z" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="2" />
        <path d="M160 128 L82 286 L238 286 Z" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="2" />
      </g>

      <path class="garland" d="M108 176 Q160 206 212 176" />
      <path class="garland" d="M86 280 Q160 318 234 280" />
      <path class="garland" d="M62 366 Q160 406 258 366" />

      <g class="lights">
        <circle class="light l1" cx="160" cy="92" r="5" />
        <circle class="light l2" cx="132" cy="142" r="5" />
        <circle class="light l3" cx="188" cy="148" r="5" />
        <circle class="light l4" cx="158" cy="168" r="5" />
        <circle class="light l5" cx="104" cy="232" r="5" />
        <circle class="light l6" cx="146" cy="214" r="5" />
        <circle class="light l7" cx="196" cy="238" r="5" />
        <circle class="light l8" cx="228" cy="270" r="5" />
        <circle class="light l9" cx="118" cy="298" r="5" />
        <circle class="light l10" cx="170" cy="312" r="5" />
        <circle class="light l11" cx="78" cy="342" r="5" />
        <circle class="light l12" cx="136" cy="358" r="5" />
        <circle class="light l13" cx="204" cy="350" r="5" />
        <circle class="light l14" cx="246" cy="360" r="5" />
      </g>

      <circle cx="160" cy="46" r="34" fill="url(#starGlow)" class="star-aura" />
      <path class="star" d="M160 18 l7.6 17.4 18.9 1.8 -14.2 12.5 4.2 18.5 -16.5-9.4 -16.5 9.4 4.2-18.5 -14.2-12.5 18.9-1.8z" fill="#f5c451" filter="url(#softGlow)" />

      <g class="gifts">
        <rect x="88" y="392" width="44" height="38" rx="4" fill="#c62828" />
        <rect x="86" y="388" width="48" height="8" rx="2" fill="#ef5350" />
        <path d="M110 388 v42 M86 400 h48" stroke="#f5c451" stroke-width="4" />
        <rect x="196" y="398" width="40" height="32" rx="4" fill="#1d4f8c" />
        <rect x="194" y="394" width="44" height="7" rx="2" fill="#3f7cc4" />
        <path d="M216 394 v36 M194 406 h44" stroke="#f5c451" stroke-width="3.5" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.tree-wrap {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -46%);
  width: clamp(230px, 62vw, 360px);
  pointer-events: none;
}
.tree {
  width: 100%;
  height: auto;
  overflow: visible;
  filter: drop-shadow(0 18px 30px rgba(0, 0, 0, 0.45));
  animation: breathe 5s ease-in-out infinite;
}
.garland {
  fill: none;
  stroke: rgba(245, 196, 81, 0.55);
  stroke-width: 2;
  stroke-dasharray: 4 5;
}
.light {
  fill: #ffe9a3;
  filter: drop-shadow(0 0 6px rgba(245, 196, 81, 0.9));
  animation: blink 1.6s ease-in-out infinite;
}
.light:nth-child(even) { fill: #ef5350; animation-duration: 2.1s; }
.l1 { animation-delay: 0.1s; } .l2 { animation-delay: 0.35s; }
.l3 { animation-delay: 0.6s; } .l4 { animation-delay: 0.85s; }
.l5 { animation-delay: 1.1s; } .l6 { animation-delay: 0.2s; }
.l7 { animation-delay: 0.5s; } .l8 { animation-delay: 0.75s; }
.l9 { animation-delay: 1.0s; } .l10 { animation-delay: 0.4s; }
.l11 { animation-delay: 0.65s; } .l12 { animation-delay: 0.9s; }
.l13 { animation-delay: 1.2s; } .l14 { animation-delay: 0.3s; }
.star { animation: starPulse 2.4s ease-in-out infinite; transform-origin: 160px 46px; }
.star-aura { animation: aura 2.4s ease-in-out infinite; transform-origin: 160px 46px; }
@keyframes breathe {
  0%, 100% { transform: scale(1) rotate(-0.4deg); }
  50% { transform: scale(1.015) rotate(0.4deg); }
}
@keyframes blink {
  0%, 100% { opacity: 0.35; }
  50% { opacity: 1; }
}
@keyframes starPulse {
  0%, 100% { transform: scale(0.95); }
  50% { transform: scale(1.08); }
}
@keyframes aura {
  0%, 100% { opacity: 0.55; transform: scale(0.9); }
  50% { opacity: 1; transform: scale(1.15); }
}
</style>
