import { createRouter, createWebHistory } from "vue-router"
import AnimeView from "../views/AnimeView.vue"
import TopAnimeView from "../views/TopAnimeView.vue"

const routes = [
  {
    path: '/anime',
    name: 'anime',
    component: AnimeView,
  },
  {
    path: '/top-anime',
    name: 'top-anime',
    component: TopAnimeView,
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})