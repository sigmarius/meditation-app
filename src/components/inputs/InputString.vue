<script setup lang="ts">
  const data = defineModel<string>();
</script>

<template>
  <input
    type="text"
    class="input-string"
    v-model="data"
  />
</template>

<style scoped>
  .input-string {
    min-width: 305px;
    padding: 15px;

    font-size: 18px;
    color: var(--color-primary);
    border: none;
    border-bottom: 1px solid var(--color-primary);
    background: none;
  }

  .input-string::placeholder {
    color: var(--color-input);
  }

  .input-string:focus,
  .input-string:active {
    border-radius: 5px;
    outline: 1px solid var(--color-primary);
  }
</style>
