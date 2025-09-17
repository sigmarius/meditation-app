<script setup lang="ts">
  const { size = 32 } = defineProps<{ size?: number }>();
</script>

<template>
  <button
    type="button"
    class="button-icon"
    :style="{ width: `${size}px`, height: `${size}px` }"
  >
    <slot></slot>
  </button>
</template>

<style scoped>
  .button-icon {
    padding: 0;

    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;

    font-family: var(--font);
    font-weight: 500;
    font-size: 15px;
    line-height: 18px;
    color: var(--color-primary);
    background-color: var(--color-background);
    border: none;
    border-radius: 10px;
    transition: all ease 0.3s;
    cursor: pointer;
  }

  .button-icon:hover,
  .button-icon:focus {
    background-color: var(--color-button-active);
  }
</style>
