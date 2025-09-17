<script setup lang="ts">
  import StatisticCardBg from '@/components/icons/StatisticCardBg.vue';
  import { STATISTICS, STATISTICS_CLASSES, STATISTICS_ORDER } from '@/constants';
  import type { StatSummary } from '@/interfaces/statistics.interface';
  import ContentLayout from '@/layouts/ContentLayout.vue';
  import { useStatisticsStore } from '@/stores/statistics.store';
  import { onMounted } from 'vue';

  const store = useStatisticsStore();

  onMounted(() => {
    store.fetchStatistics();
  });
</script>

<template>
  <ContentLayout>
    <ul
      class="statistics"
      v-if="store.statistics"
    >
      <li
        v-for="key in STATISTICS_ORDER"
        :key="key"
        class="statistics__item"
        :class="STATISTICS_CLASSES[key]"
      >
        <span class="statistics__item-score">{{ store.statistics[key] }}</span>
        <div class="statistics__item-text">
          <span class="statistics__item-feeling">{{ STATISTICS[key] }}</span>
          <StatisticCardBg />
        </div>
      </li>
    </ul>
  </ContentLayout>
</template>

<style scoped>
  .statistics {
    margin: 0 auto;
    padding: 0;
    max-width: 1000px;

    display: flex;
    flex-wrap: wrap;
    gap: 50px;
    list-style-type: none;
  }

  .statistics__item {
    position: relative;

    width: 300px;
    height: 200px;

    display: flex;
    flex-direction: column;
    justify-content: space-between;

    border-radius: 20px;
  }

  .statistics__item-score {
    height: 100px;
    margin-right: 30px;

    display: flex;
    justify-content: flex-end;
    align-items: flex-end;

    text-align: right;
    font-size: 80px;
    font-weight: 700;
  }

  .statistics__item-text {
    display: flex;
    flex-direction: column;

    font-size: 18px;
    font-weight: 500;
  }

  .statistics__item-feeling {
    position: absolute;
    left: 20px;
    bottom: 20px;
  }

  .statistics__item--minutes {
    background-color: var(--statistics-minutes-bg);
  }
  .statistics__item--minutes svg {
    color: var(--statistics-minutes-svg);
  }

  .statistics__item--calm {
    background-color: var(--statistics-calm-bg);
  }
  .statistics__item--calm svg {
    color: var(--statistics-calm-svg);
  }

  .statistics__item--relax {
    background-color: var(--statistics-relax-bg);
  }
  .statistics__item--relax svg {
    color: var(--statistics-relax-svg);
  }

  .statistics__item--focus {
    background-color: var(--statistics-focus-bg);
  }
  .statistics__item--focus svg {
    color: var(--statistics-focus-svg);
  }

  .statistics__item--anxiety {
    background-color: var(--statistics-anxiety-bg);
  }
  .statistics__item--anxiety svg {
    color: var(--statistics-anxiety-svg);
  }
</style>
