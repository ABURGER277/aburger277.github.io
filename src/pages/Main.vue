<script setup lang="ts">
import site from '@/content/site.json'
import projects from '@/content/projects.json'
import { ArrowUpIcon } from '@heroicons/vue/24/outline'

const sections = [
  { id: 'profile', title: site.navigation.profile },
  { id: 'career', title: site.navigation.career },
  ...(projects.length ? [{ id: 'projects', title: site.navigation.projects }] : []),
  { id: 'contact', title: site.navigation.contact }
]
</script>

<template>
  <NavigationRoot :sections="sections" />
  <main class="wrap">
    <Profile id="profile" />
    <CareerTimeline id="career" />
    <ProjectList v-if="projects.length" id="projects" :title="site.headings.projects" :items="projects" />
    <section id="contact">
      <h2>{{ site.headings.contact }}</h2>
      <p>{{ site.contactMessage }}</p>
      <ContactLinks />
    </section>
  </main>
  <footer class="wrap">
    © {{ new Date().getFullYear() }} {{ site.brand }}
    <a href="#profile">{{ site.labels.backToTop }} <ArrowUpIcon /></a>
  </footer>
</template>

<style scoped>
#contact { text-align: center; padding: 72px 0; }
#contact h2 { margin-bottom: 12px; }
#contact p { margin-bottom: 26px; }
#contact .contact { justify-content: center; margin: auto; }
</style>
