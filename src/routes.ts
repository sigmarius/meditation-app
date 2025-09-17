import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';
import { PUBLIC_ROUTES } from '@/constants';

export const router = createRouter({
  routes: [
    {
      path: '/',
      name: 'Welcome',
      component: () => import('@/pages/WelcomePage.vue'),
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/pages/LoginPage.vue'),
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('@/pages/RegisterPage.vue'),
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: () => import('@/pages/DashboardPage.vue'),
    },
    {
      path: '/meditation/:id',
      name: 'Meditation',
      component: () => import('@/pages/MeditationPage.vue'),
    },
    {
      path: '/statistics',
      name: 'Statistics',
      component: () => import('@/pages/StatisticsPage.vue'),
    },
  ],
  history: createWebHistory(),
});

router.beforeEach((to) => {
  const authStore = useAuthStore();

  const isPublicRoute = typeof to.name === 'string' && PUBLIC_ROUTES.includes(to.name);

  if (!authStore.getToken && !isPublicRoute) {
    return { name: 'Welcome' }; // Нет токена → только публичные маршруты
  }

  if (authStore.getToken && isPublicRoute) {
    return { name: 'Dashboard' }; // Есть токен → не пускаем на публичные маршруты
  }
});
