import { createRouter, createWebHistory } from 'vue-router'
import TheHomePage from './view/TheHomePage.vue'
import TheFanPage from './view/TheFanPage.vue'
import TheMoviePage from './view/TheMoviePage.vue'
import TheSearchPage from './view/TheSearchPage.vue'

const routes = [
  { path: '/', name: 'Home', component: TheHomePage },
  { path: '/fan', name: 'Fan', component: TheFanPage },
  { path: '/movie/:id', name: 'Movie', component: TheMoviePage },
  { path: '/search', name: 'Search', component: TheSearchPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { left: 0, top: 0 }
    }
  },
})

router.$reloadPush = function (path) {
  window.location.assign(path)
}

export default router
