<script setup lang="ts">
  import NavMenuItem from '@/components/header/NavMenuItem.vue';
  import { useAuthStore } from '@/stores/auth.store';
  import { useRouter } from 'vue-router';

  const router = useRouter();
  const authStore = useAuthStore();

  const logout = () => {
    authStore.logout();

    router.push({ name: 'Welcome' });
  };
</script>

<template>
  <nav>
    <ul class="nav-menu">
      <li>
        <NavMenuItem
          title="Медитация"
          icon="start"
          :to="{ name: 'Dashboard' }"
        />
      </li>
      <li>
        <NavMenuItem
          title="Статистика"
          icon="statistics"
          :to="{ name: 'Statistics' }"
        />
      </li>
      <li>
        <NavMenuItem
          title="Выход"
          icon="exit"
          @click="logout"
        />
      </li>
    </ul>
  </nav>
</template>

<style scoped>
  .nav-menu {
    padding: 0;
    margin: 0;

    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 0;

    list-style: none;
  }

  .nav-menu li {
    position: relative;
    min-width: 209px;
    min-height: 92px;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .nav-menu li:not(:last-child)::after {
    position: absolute;
    top: 50%;
    right: 0;
    transform: translateY(-50%);
    width: 3px;
    height: 100%;
    background-color: var(--color-accent-line);
    content: '';
  }
</style>
