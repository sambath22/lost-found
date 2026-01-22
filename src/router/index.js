import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/modules/auth/Login.vue'
import ForgotPassword from '@/modules/auth/ForgotPassword.vue'
import ResetPassword from '@/modules/auth/ResetPassword.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'  // Add this
  },
  {
    path: '/login',
    name: 'login',
    component: Login
  },
  
  { 
    path: '/forgot-password', 
    component: ForgotPassword 
  },
  { 
    path: '/reset-password',
    component: ResetPassword 
  },
  {
    path: '/home',  // Change from '/' to '/home'
    name: 'home',
    component: () => import('@/modules/home/HomePage.vue')
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router