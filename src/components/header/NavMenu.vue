<script setup lang="ts">
  import { ref } from 'vue';
  import NavMenuItem from '@/components/header/NavMenuItem.vue';

  const activeIndex = ref(0);
</script>

<template>
  <nav>
    <ul class="nav-menu">
      <li>
        <NavMenuItem
          title="Медитация"
          icon="start"
          :active="activeIndex === 0"
          @click="activeIndex = 0"
        />
      </li>
      <li>
        <NavMenuItem
          title="Статистика"
          icon="statistics"
          :active="activeIndex === 1"
          @click="activeIndex = 1"
        />
      </li>
      <li>
        <NavMenuItem
          title="Выход"
          icon="exit"
          :active="activeIndex === 2"
          @click="activeIndex = 2"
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
