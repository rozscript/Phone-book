import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ContactFormView from '../views/ContactFormView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/contact-form',
      name: 'contact-form',
      component: ContactFormView,
    },
    // {
    //   path: '/contact-edit/:id',
    //   name: 'contact-edit',
    //   component: ContactFormView,
    // },
  ],
})

export default router
