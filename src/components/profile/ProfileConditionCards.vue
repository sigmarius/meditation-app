<script setup lang="ts">
  import ConditionButton from '@/components/buttons/ConditionButton.vue';
  import { useStatisticsStore } from '@/stores/statistics.store';
  import { FEELINGS } from '@/constants';

  const statisticsStore = useStatisticsStore();

  function handleFeelingChange(feeling: string) {
    statisticsStore.changeFeeling(feeling);
  }
</script>

<template>
  <ul class="condition-list">
    <li
      v-for="(title, feeling) in FEELINGS"
      :key="feeling"
    >
      <ConditionButton
        :feeling="feeling"
        :title="title"
        @change-feeling="handleFeelingChange"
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
