<script setup lang="ts">
  import Header from '@/components/header/Header.vue';
</script>

<template>
  <div class="content">
    <Header />

    <main>
      <slot></slot>
    </main>
  </div>
</template>

<style scoped>
  .content {
    max-width: 1200px;
    min-height: 100vh;
    margin: 0 auto;

    display: grid;
    grid-template-areas:
      'header'
      'main';
    grid-template-rows: 140px auto;
    gap: 50px;

    font-weight: normal;
  }
</style>
