<script setup lang="ts">
import profile from '@/content/profile.json'
import site from '@/content/site.json'
</script>

<template>
  <section class="intro">
    <div>
      <div class="role">{{ site.headings.profile }}</div>
      <h1>{{ profile.name }}<span>.</span></h1>
      <p>{{ profile.description }}</p>
      <ul class="skills">
        <li v-for="stack in profile.stacks" :key="stack">
          <svg aria-hidden="true"><use :href="'#icon-' + stack.toLowerCase()" /></svg>{{ stack }}
        </li>
      </ul>
      <ContactLinks />
    </div>
    <CodeLayers />
  </section>
</template>

<style scoped>
.intro { display: grid; grid-template-columns: 1.55fr 1fr; align-items: center; padding: 76px 0; gap: 24px; }
.role { font: bold 15px ui-monospace, Consolas, monospace; color: var(--accent); letter-spacing: .03em; }
h1 { font-size: clamp(52px, 6vw, 76px); letter-spacing: -.06em; line-height: 1.15; margin: 14px 0 20px; }
h1 span { color: var(--accent); }
p { white-space: pre-line; font-size: 18px; line-height: 1.75; }
.skills, li { display: flex; align-items: center; }
.skills { flex-wrap: wrap; }
.skills { gap: 12px 18px; margin: 23px 0 34px; }
li { gap: 6px; font-size: 14px; font-weight: 600; }
li svg { height: 19px; }
@media(max-width: 830px) {
  .intro { display: block; padding: 48px 0; position: relative; }
  p { font-size: 16px; white-space: normal; }
  .skills { gap: 12px; }
}
@media(max-width: 560px) {
  .skills { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px 6px; }
  li { font-size: 13px; gap: 4px; }
}
</style>
