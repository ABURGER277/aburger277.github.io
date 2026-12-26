<template>
  <svg class="layers" viewBox="0 0 420 360" fill="none" aria-hidden="true">
    <defs>
      <pattern id="dots" width="17" height="17" patternUnits="userSpaceOnUse">
        <circle cx="4" cy="4" r="1.15" fill="currentColor" opacity=".34"/>
      </pattern>
      <linearGradient id="surface" x2="1" y2="1">
        <stop stop-color="#fff"/><stop offset="1" stop-color="currentColor" stop-opacity=".32"/>
      </linearGradient>
      <linearGradient id="edge">
        <stop stop-color="currentColor"/><stop offset=".45" stop-color="#b1a2ff"/>
        <stop offset=".54" stop-color="currentColor"/><stop offset="1" stop-color="#433192"/>
      </linearGradient>
      <g id="plate" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round">
        <path fill="url(#edge)" d="M70 108v18q0 7 12 13l108 57q20 10 40 0l108-57q12-6 12-13v-18Z"/>
        <path fill="#fff" d="M82 94l108-57q20-10 40 0l108 57q24 14 0 28l-108 57q-20 10-40 0L82 122q-24-14 0-28Z"/>
        <path fill="url(#surface)" d="M82 94l108-57q20-10 40 0l108 57q24 14 0 28l-108 57q-20 10-40 0L82 122q-24-14 0-28Z"/>
      </g>
    </defs>
    <rect width="420" height="360" fill="url(#dots)" rx="80"/>
    <path d="M70 95v163m280-163v163M210 10v340" stroke="currentColor" stroke-dasharray="4 6"/>
    <use href="#plate" y="116"/>
    <use href="#plate" y="58"/>
    <use href="#plate"/>
    <path d="M184 86l-45 22 45 22m52-44 45 22-45 22m-13-55-26 66" stroke="currentColor" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M330 12q0 27 24 27-24 0-24 27 0-27-24-27 24 0 24-27M59 276q0 19 18 19-18 0-18 19 0-19-18-19 18 0 18-19" fill="currentColor"/>
    <path d="M40 60h16m-8-8v16m305 222h20m-10-10v20" stroke="currentColor" stroke-width="3"/>
  </svg>
</template>

<style scoped>
.layers { color: var(--accent); width: 100%; }
@media(max-width: 830px) {
  .layers { position: absolute; right: 0; top: 33px; width: min(30%, 135px); }
}
@media(max-width: 360px) { .layers { width: 24%; top: 55px; } }
</style>
