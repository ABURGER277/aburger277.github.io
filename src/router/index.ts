import { createRouter, createWebHistory } from 'vue-router'
import Main from '@/pages/Main.vue'

const routes = [
  { path: '/', alias: '/main', component: Main }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash }
    return { top: 0 }
  }
})

export default router
