<script setup lang="ts">
  import { ref } from 'vue';
  import ConditionButton from '../buttons/ConditionButton.vue';

  const activeIndex = ref(0);
</script>

<template>
  <ul class="condition-list">
    <li>
      <ConditionButton
        icon="quietly"
        title="Спокойно"
        :active="activeIndex === 0"
        @click="activeIndex = 0"
      />
    </li>
    <li>
      <ConditionButton
        icon="relaxed"
        title="Расслабленно"
        :active="activeIndex === 1"
        @click="activeIndex = 1"
      />
    </li>
    <li>
      <ConditionButton
        icon="focused"
        title="Фокусировано"
        :active="activeIndex === 2"
        @click="activeIndex = 2"
      />
    </li>
    <li>
      <ConditionButton
        icon="anxious"
        title="Тревожно"
        :active="activeIndex === 3"
        @click="activeIndex = 3"
      />
    </li>
  </ul>
</template>

<style scoped>
  .condition-list {
    display: flex;
    list-style: none;

    gap: 22px;
    padding: 0;
    margin: 0;
  }
</style>
