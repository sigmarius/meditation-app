<script setup lang="ts">
  import ContentLayout from '@/layouts/ContentLayout.vue';
  import Profile from '@/components/profile/Profile.vue';
  import ContentCards from '@/components/meditations/ContentCards.vue';
</script>

<template>
  <ContentLayout>
    <div class="main">
      <section class="profile">
        <Profile />
      </section>
      <section class="content">
        <ContentCards />
      </section>
    </div>
  </ContentLayout>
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
