<script setup lang="ts">
  import { useStatisticsStore } from '@/stores/statistics.store';
  import { storeToRefs } from 'pinia';
  import { computed, defineAsyncComponent } from 'vue';

  const props = defineProps<{
    feeling: string;
    title: string;
  }>();

  const iconComponent = computed(() =>
    defineAsyncComponent(() => import(`@/assets/icons/condition/${props.feeling}.svg`)),
  );

  const statisticsStore = useStatisticsStore();

  // Используем storeToRefs, чтобы сохранить реактивность
  const { activeFeeling } = storeToRefs(statisticsStore);

  const emit = defineEmits<{
    (event: 'changeFeeling', feeling: string): void;
  }>();
</script>

<template>
  <button
    type="button"
    class="icon"
    :class="{ active: feeling === activeFeeling }"
    @click="() => emit('changeFeeling', feeling)"
  >
    <div class="icon-item">
      <component
        :is="iconComponent"
        class="icon-item__icon"
      />
    </div>
    <span class="icon-item__text">{{ title }}</span>
  </button>
</template>

<style scoped>
  .icon {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    font-family: var(--font);
    color: var(--color-primary);
    background: none;
    border: none;
    cursor: pointer;
  }

  .icon-item {
    width: 62px;
    height: 65px;
    margin-bottom: 5px;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    border-radius: 20px;
    background-color: var(--color-primary);
    transition: all ease 0.3s;
  }

  .icon.active .icon-item,
  .icon:hover .icon-item {
    background-color: var(--color-accent-background);
  }

  .icon-item__icon {
    width: 35px;
    height: 35px;
  }

  .icon-item__text {
    font-size: 12px;
  }
</style>
