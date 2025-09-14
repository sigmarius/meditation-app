<script setup lang="ts">
  import AppLogo from '@/components/icons/AppLogo.vue';
</script>

<template>
  <main class="auth-layout">
    <div>
      <AppLogo class="auth_layout__logo" />

      <div class="auth_layout__content">
        <slot></slot>
      </div>
    </div>
  </main>
</template>

<style scoped>
  .auth-layout {
    min-height: 100vh;
    display: grid;
    place-items: stretch center;

    background-image: url('@/assets/app-bg.png');
    background-repeat: no-repeat;
    background-size: cover;
  }

  .auth_layout__logo {
    width: 100%;
    margin-top: 100px;
  }

  .auth_layout__content {
    margin-top: -90px;

    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
