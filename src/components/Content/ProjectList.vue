<script setup lang="ts">
import { ArrowUpRightIcon } from '@heroicons/vue/24/outline'
import site from '@/content/site.json'

type Project = {
  title: string
  description: string
  techStacks?: string[]
  used?: string[]
  link?: string
  gitLink?: string
  imgSrc?: string
}
defineProps<{ title: string, items: Project[] }>()
</script>

<template>
  <section>
    <h2>{{ title }}</h2>
    <div class="grid">
      <article v-for="(item, index) in items" :key="index">
        <img v-if="item.imgSrc" :src="item.imgSrc" alt="" loading="lazy">
        <h3>{{ item.title }}</h3>
        <p>{{ item.description }}</p>
        <ul>
          <li v-for="stack in [...item.techStacks ?? [], ...item.used ?? []]" :key="stack">{{ stack }}</li>
        </ul>
        <div class="actions">
          <a v-if="item.link" :href="item.link" target="_blank" rel="noopener noreferrer"
            :aria-label="item.title + ' ' + site.cardLabels.projectLink + ' (새 탭)'">{{ site.cardLabels.projectLink }}<ArrowUpRightIcon /></a>
          <a v-if="item.gitLink" :href="item.gitLink">{{ site.cardLabels.githubLink }}<ArrowUpRightIcon /></a>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
h3 { font-size: 20px; margin: 0; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(290px,100%),1fr)); gap: 20px; }
article { display: flex; flex-direction: column; padding: 24px; border-radius: 16px; border: 1px solid var(--line); }
img { width: 100%; aspect-ratio: 16/9; object-fit: cover; margin-bottom: 20px; }
p { margin: 12px 0 20px; }
ul, .actions, a { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
li { padding: 4px 8px; font-size: 13px; background: var(--soft); border-radius: 6px; }
.actions { margin-top: auto; padding-top: 24px; gap: 18px; }
a { font-size: 14px; font-weight: 600; color: var(--accent); }
a:hover { text-decoration: underline; }
svg { width: 15px; }
</style>
