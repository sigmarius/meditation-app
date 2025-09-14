<script setup lang="ts"></script>

<template>
  <button
    type="button"
    class="button-text"
  >
    <slot />
  </button>
</template>

<style scoped>
  .button-text {
    width: 320px;
    padding: 16px;

    font-size: 25px;
    font-weight: 500;

    color: var(--color-primary);

    border: none;
    border-radius: 10px;
    background-color: var(--color-button-text);
    transition: all 0.5s ease;
    cursor: pointer;
  }

  .button-text:hover,
  .button-text:focus {
    background-color: var(--color-accent-background);
  }
</style>
