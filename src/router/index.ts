import { createRouter, createWebHistory } from 'vue-router'
import { authGuard } from '@/middleware/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/Login.vue'),
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('@/views/Register.vue'),
    },
    {
      path: '/',
      name: 'Home',
      component: () => import('@/views/Home.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/images',
      name: 'Images',
      component: () => import('@/views/Images.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/profile',
      name: 'Profile',
      component: () => import("@/views/Profile.vue"),
      meta: { requiresAuth: true },
    },
  ],
})

router.beforeEach(authGuard)

export default router
