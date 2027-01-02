<script setup lang="ts">
import profile from '@/content/profile.json'
import site from '@/content/site.json'
import { EnvelopeIcon, DocumentDuplicateIcon, CheckIcon, ArrowUpRightIcon } from '@heroicons/vue/24/outline'
import { useClipboard } from '@vueuse/core'
const { copy, copied } = useClipboard({ legacy: true })
</script>

<template>
  <div class="contact">
    <a v-if="profile.github" class="github" :href="profile.github">
      <GithubSvg color="currentColor" :size="18" />{{ site.profileGithubLabel }}<ArrowUpRightIcon />
    </a>
    <div class="mail">
      <a :href="'mailto:' + profile.mail"><EnvelopeIcon />{{ profile.mail }}</a>
      <button type="button" :aria-label="site.labels.copy" @click="copy(profile.mail)">
        <CheckIcon v-if="copied" /><DocumentDuplicateIcon v-else />
        <span role="status">{{ copied ? site.labels.copied : '' }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.contact, a, .mail, button { display: flex; align-items: center; }
.contact { flex-wrap: wrap; }
.contact { gap: 12px; font-size: 15px; font-weight: 600; }
a { gap: 9px; padding: 0 16px; height: 46px; }
.github { background: var(--color-text); color: var(--color-background); border-radius: 10px; }
.github:hover { background: var(--accent); color: var(--color-background); }
.github svg:last-child { width: 15px; }
.mail { border-radius: 10px; box-shadow: inset 0 0 0 1px var(--line); }
.mail a { padding-right: 0; }
button { position: relative; padding: 0 13px; height: 44px; }
button span:not(:empty) { position: absolute; bottom: 100%; background: var(--color-text); color: var(--color-background); padding: 5px; white-space: nowrap; border-radius: 5px; font-size: 12px; }
@media(max-width: 500px) {
  .contact { display: grid; width: 100%; max-width: 360px; }
  a { justify-content: center; flex: 1; }
}
</style>
