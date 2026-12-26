<script setup lang="ts">
import { onClickOutside } from '@vueuse/core'
import { SunIcon, MoonIcon, ChevronDownIcon, CheckIcon, SwatchIcon } from '@heroicons/vue/24/outline'
import site from '@/content/site.json'

const { currentTheme, themes, setTheme } = useTheme()
const picker = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()
const menuOpen = ref(false)
const selectedIndex = computed(() => themes.findIndex(theme => theme.key === currentTheme.value?.key))

async function focusOption(index: number) {
  menuOpen.value = true
  await nextTick()
  const options = picker.value?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]')
  options?.[(index + themes.length) % themes.length]?.focus()
}
function closeMenu() {
  menuOpen.value = false
  trigger.value?.focus()
}
function leavePicker(event: FocusEvent) {
  if (!picker.value?.contains(event.relatedTarget as Node | null)) menuOpen.value = false
}
onClickOutside(picker, () => { menuOpen.value = false })
</script>

<template>
  <div ref="picker" class="picker" @focusout="leavePicker" @keydown.esc.stop="closeMenu">
    <button ref="trigger" class="theme" type="button" aria-haspopup="menu"
      :aria-label="[site.navigation.theme, currentTheme?.name].join(' ')"
      :aria-expanded="menuOpen" aria-controls="themes"
      @click="menuOpen ? closeMenu() : focusOption(selectedIndex)"
      @keydown.down.prevent="focusOption(0)" @keydown.up.prevent="focusOption(-1)">
      <SunIcon v-if="currentTheme?.key === 'light'" />
      <MoonIcon v-else-if="currentTheme?.key === 'dark'" />
      <SwatchIcon v-else />
      <ChevronDownIcon />
    </button>
    <div v-show="menuOpen" id="themes" role="menu" :aria-label="site.navigation.theme"
      @keydown.home.prevent="focusOption(0)" @keydown.end.prevent="focusOption(-1)">
      <button v-for="(theme, index) in themes" :key="theme.key" type="button"
        role="menuitemradio" :aria-checked="index === selectedIndex" tabindex="-1"
        @keydown.down.prevent="focusOption(index + 1)" @keydown.up.prevent="focusOption(index - 1)"
        @click="setTheme(theme.key); closeMenu()">
        <span class="sample" :style="{ background: theme.colors.background, color: theme.colors.accent1 }"></span>
        {{ theme.name.toLowerCase() }}
        <CheckIcon v-if="index === selectedIndex" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.theme { display: flex; align-items: center; }
.picker { position: relative; }
.theme {
  border-radius: 20px;
  padding: 8px 11px;
  border: 1px solid var(--line);
  gap: 5px;
}
.theme svg:last-of-type { width: 13px; }
.theme[aria-expanded="true"] svg:last-of-type { transform: rotate(180deg); }
.theme[aria-expanded="true"], .theme:hover { background: var(--soft); color: var(--accent); }
#themes {
  position: absolute;
  z-index: 1;
  right: 0;
  top: calc(100% + 8px);
  width: 172px;
  padding: 6px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--color-background);
  box-shadow: 0 10px 32px rgb(0 0 0 / 14%);
}
#themes button {
  display: flex;
  align-items: center;
  gap: 11px;
  width: 100%;
  min-height: 44px;
  padding: 0 12px;
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  text-transform: capitalize;
  border-radius: 10px;
  outline-offset: -2px;
}
#themes button:hover, #themes button:focus-visible { background: var(--soft); }
#themes [aria-checked="true"] {
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  font-weight: 700;
}
#themes svg { margin-left: auto; width: 17px; stroke-width: 2.5; }
.sample {
  width: 19px;
  height: 19px;
  border-radius: 50%;
  box-shadow: 0 0 0 1px var(--line);
  display: grid;
  place-items: center;
}
.sample::after { content: ''; width: 9px; height: 9px; border-radius: 50%; background: currentColor; }
</style>
