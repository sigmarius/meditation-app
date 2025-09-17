import { API_ROUTES, client } from '@/api';
import { STORE_STATISTICS } from '@/constants';
import type {
  StatisticsChangeApiResponse,
  StatsApiResponse,
  StatSummary,
} from '@/interfaces/statistics.interface';
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useStatisticsStore = defineStore(STORE_STATISTICS, () => {
  const activeFeeling = ref<string>();
  const currentDurationMinutes = ref<number>();
  const statistics = ref<StatSummary>();

  async function changeFeeling(feeling: string) {
    await client().post<StatisticsChangeApiResponse>(API_ROUTES.statistics.saveFeeling, {
      type: `feeling_${feeling}`,
      value: 1,
    });

    activeFeeling.value = feeling;
  }

  async function changeDurationMin(duration: number) {
    await client().post<StatisticsChangeApiResponse>(API_ROUTES.statistics.saveDuration, {
      type: `duration_min`,
      value: duration,
    });

    currentDurationMinutes.value = duration;
  }

  async function fetchStatistics() {
    const response = await client().get<StatsApiResponse>(API_ROUTES.statistics.getAll);

    statistics.value = response.data.data.summary;
  }

  return { statistics, activeFeeling, changeFeeling, changeDurationMin, fetchStatistics };
});
