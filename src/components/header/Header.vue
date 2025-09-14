<script setup lang="ts">
  import NavMenu from '@/components/header/NavMenu.vue';
</script>

<template>
  <header class="header">
    <RouterLink :to="{ name: 'Dashboard' }">
      <img
        alt="Meditation App Logo"
        class="logo"
        src="../../assets/logo.svg"
        width="76"
        height="86"
      />
    </RouterLink>

    <div class="nav-menu">
      <NavMenu />
    </div>
  </header>
</template>

<style scoped>
  .header {
    grid-area: header;

    display: grid;
    gap: 100px;
    grid-template-columns: 1fr 3fr;
    justify-content: space-between;
    align-items: center;
  }

  .nav-menu {
    justify-items: end;
  }
</style>
