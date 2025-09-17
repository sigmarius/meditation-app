<script setup lang="ts"></script>

<template>
  <button
    type="button"
    class="button-context"
  >
    <slot></slot>
  </button>
</template>

<style scoped>
  .button-context {
    padding: 10px 20px;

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

  .button-context:hover,
  .button-context:focus {
    background-color: var(--color-button-active);
  }
</style>
