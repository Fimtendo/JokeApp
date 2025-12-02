import './assets/main.css'

import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import Home from './views/home.vue'
import Generate from './views/generate.vue'
import Favorites from './views/favorites.vue'
import Create from './views/create.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/generate', component: Generate },
  { path: '/favorites', component: Favorites },
  { path: '/create', component: Create }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

createApp(App).use(router).mount('#app')