<script setup lang="ts">
import { PlusIcon } from '@heroicons/vue/24/outline'
import site from '@/content/site.json'

export type Study = {
  title: string
  topic: string
  problem: string
  analysis: string
  decision: string
  result: string
}

defineProps<{ studies: Study[] }>()

const steps = [
  ['problem', '문제'], ['analysis', '원인 분석'], ['decision', '기술 선택'], ['result', '결과']
] as const
</script>

<template>
  <div class="studies">
    <h4>{{ site.headings.studies }}</h4>
    <details v-for="study in studies" :key="study.title">
      <summary>
        <span>{{ study.title }}</span>
        <small>{{ study.topic }}</small>
        <PlusIcon />
      </summary>
      <dl>
        <div v-for="[key, label] in steps" :key="key">
          <dt>{{ label }}</dt>
          <dd>{{ study[key] }}</dd>
        </div>
      </dl>
    </details>
  </div>
</template>

<style scoped>
h4 { margin: 24px 0 12px; }
details { border-top: 1px solid var(--line); }
summary {
  display: grid;
  grid-template-columns: 1fr auto 20px;
  align-items: center;
  gap: 16px;
  padding: 16px 0;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}
summary::-webkit-details-marker { display: none; }
small { color: var(--muted); font-size: 14px; font-weight: 500; }
summary:hover, dt, details[open] svg { color: var(--accent); }
details[open] svg { transform: rotate(45deg); }
dl { margin: 0 0 18px; padding: 10px 18px; background: var(--soft); border-radius: 10px; }
dl div { display: grid; grid-template-columns: 95px 1fr; padding: 8px 0; line-height: 1.75; }
dt { font-weight: 600; }
dd { margin: 0; color: var(--muted); }
@media(max-width: 880px) {
  summary { grid-template-columns: 1fr 20px; gap: 5px 8px; }
  small { grid-column: 1; }
  svg { grid-area: 1/2; }
  dl div { display: block; }
}
</style>
