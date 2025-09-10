<script setup lang="ts">
  import Profile from '@/components/profile/Profile.vue';
  import ContentCards from './ContentCards.vue';
</script>

<template>
  <div class="main">
    <section class="profile">
      <Profile />
    </section>
    <section class="content">
      <ContentCards />
    </section>
  </div>
</template>

<style scoped>
  .main {
    min-height: 100%;

    grid-area: main;

    display: grid;
    gap: 100px;
    grid-template-columns: 1fr 3fr;
    justify-content: space-between;
  }
</style>
