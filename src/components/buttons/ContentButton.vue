<script setup lang="ts">
  import IconStart from '../icons/IconStart.vue';
  const { icon = 'start' } = defineProps<{
    icon?: string;
  }>();
</script>

<template>
  <button
    class="button"
    type="button"
  >
    <span>
      <slot></slot>
    </span>
    <IconStart v-if="icon === 'start'" />
  </button>
</template>

<style scoped>
  .button {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;

    padding: 10px 20px;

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

  .button:hover,
  .button:focus {
    background-color: var(--color-button-active);
  }
</style>
