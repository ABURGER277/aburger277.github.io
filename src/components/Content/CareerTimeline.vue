<script setup lang="ts">
import careerData from '@/content/careers.json'
import site from '@/content/site.json'
import { ChevronDownIcon } from '@heroicons/vue/24/outline'
import type { Study } from './CaseStudies.vue'

const careers: {
  period: string
  company: string
  position: string
  description?: string
  highlights?: string[]
  studies?: Study[]
  responsibilities?: { title: string, items?: string[] }[]
}[] = careerData
</script>

<template>
  <section>
    <h2>{{ site.headings.career }}</h2>
    <article v-for="career in careers" :key="career.company + career.period">
      <div class="period">{{ career.period }}</div>
      <div>
        <h3>{{ career.company }}</h3>
        <div class="position">{{ career.position }}</div>
        <p v-if="career.description">{{ career.description }}</p>
        <h4 v-if="career.highlights?.length" class="highlights">{{ site.labels.highlights }}</h4>
        <ul v-if="career.highlights?.length">
          <li v-for="item in career.highlights" :key="item">
            <template v-for="(part, i) in item.split(/(\d+(?:\.\d+)?%)/)" :key="i">
              <strong v-if="i % 2">{{ part }}</strong><template v-else>{{ part }}</template>
            </template>
          </li>
        </ul>
        <details v-if="career.responsibilities?.length">
          <summary>{{ site.labels.details }} <ChevronDownIcon /></summary>
          <div v-for="group in career.responsibilities" :key="group.title">
            <h4>{{ group.title }}</h4>
            <ul><li v-for="item in group.items" :key="item">{{ item }}</li></ul>
          </div>
        </details>
        <CaseStudies v-if="career.studies?.length" :studies="career.studies" />
      </div>
    </article>
  </section>
</template>

<style scoped>
article { display: grid; grid-template-columns: 26% 1fr; gap: 15px; }
article + article { margin-top: 34px; padding-top: 34px; border-top: 1px solid var(--line); }
.period { font: 600 15px/1.8 ui-monospace, Consolas, monospace; color: var(--accent); }
.position { margin: 4px 0 14px; font-size: 15px; color: var(--muted); }
ul { padding-left: 20px; margin: 12px 0; }
li { list-style: disc; padding-left: 3px; line-height: 1.85; }
li::marker, strong { color: var(--accent); }
summary { display: flex; align-items: center; gap: 6px; cursor: pointer; color: var(--accent); font-weight: 600; font-size: 15px; padding: 10px 0; width: fit-content; }
summary::-webkit-details-marker { display: none; }
details[open] svg { transform: rotate(180deg); }
details div { padding: 18px 20px 8px; background: var(--soft); }
h4 { margin: 0; }
.highlights { margin-top: 22px; }
@media(max-width: 700px) { article { grid-template-columns: 1fr; gap: 5px; } }
</style>
