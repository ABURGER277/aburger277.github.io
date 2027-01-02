<script setup lang="ts">
import { useEventListener } from '@vueuse/core'
import { CodeBracketIcon } from '@heroicons/vue/24/outline'
import site from '@/content/site.json'

const props = defineProps<{ sections: { id: string, title: string }[] }>()
const active = ref('profile')
function trackSection() {
  const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
  const visible = props.sections.filter(({ id }) =>
    (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 145
  )
  const candidates = bottom ? props.sections : visible
  active.value = candidates[candidates.length - 1]?.id ?? 'profile'
}
onMounted(trackSection)
useEventListener(window, 'scroll', trackSection, { passive: true })
useEventListener(window, 'resize', trackSection)
</script>

<template>
  <header>
    <nav class="wrap" aria-label="주요 메뉴">
      <a class="brand" href="#profile" :aria-label="site.brand + ' 홈'"><CodeBracketIcon />{{ site.brand }}</a>
      <div class="links">
        <a v-for="section in sections" :key="section.id" :href="'#' + section.id"
          :aria-current="active === section.id ? 'location' : undefined">{{ section.title }}</a>
      </div>
      <ThemePicker />
    </nav>
  </header>
</template>

<style scoped>
header {
  position: sticky;
  top: 0;
  z-index: 5;
  background: var(--color-background);
  border-bottom: 1px solid var(--line);
}
nav, .brand, .links { display: flex; align-items: center; }
nav { min-height: 74px; gap: 32px; }
.brand { margin-right: auto; gap: 8px; font-size: 22px; letter-spacing: -1px; font-weight: 800; }
.brand svg { width: 30px; color: var(--accent); stroke-width: 2.5; }
.links { gap: clamp(14px, 2vw, 28px); color: var(--muted); font-size: 15px; font-weight: 600; }
.links a { padding: 12px 0; }
[aria-current] { color: var(--accent); }
@media (max-width: 920px) {
  nav { flex-wrap: wrap; gap: 0; padding-top: 10px; }
  .links { width: 100%; order: 1; justify-content: space-between; font-size: 14px; gap: 8px; }
}
@media(max-width: 520px) {
  .links { font-size: clamp(11px, 3.3vw, 14px); gap: 4px; }
}
</style>
