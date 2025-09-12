import { createRouter, createWebHistory } from 'vue-router';

export const router = createRouter({
  routes: [
    {
      path: '/meditations',
      name: 'Meditations',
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
