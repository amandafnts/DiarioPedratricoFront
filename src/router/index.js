import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import LoginView from '../views/LoginView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      meta: { requiresGuest: true }
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/RegisterView.vue'),
      meta: { requiresGuest: true }
    },
    {
      path: '/diario',
      name: 'diario',
      component: () => import('../views/DiarioView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/nino/nuevo',
      name: 'nuevo-nino',
      component: () => import('../views/FormularioNinoView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/nino/:id/editar',
      name: 'editar-nino',
      component: () => import('../views/FormularioNinoView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/entrada/nueva',
      name: 'nueva-entrada',
      component: () => import('../views/EntradaDiarioView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/historial',
      name: 'historial',
      component: () => import('../views/HistorialView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/error',
      name: 'error',
      component: () => import('../views/ErrorView.vue')
    },
    {
      path: '/',
      redirect: '/login'
    }
  ]
})

//Esto es el Navigation Guard
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.logueado) {
    next('/login')
  }
  else if (to.meta.requiresGuest && authStore.logueado) {
    next('/diario')
  }
  else {
    next()
  }
})

export default router
