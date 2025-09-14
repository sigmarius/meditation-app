import { API_ROUTES, client } from '@/api';
import { STORE_STATISTICS } from '@/constants';
import type { StatisticsChangeApiResponse } from '@/interfaces/statistics.interface';
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useStatisticsStore = defineStore(STORE_STATISTICS, () => {
  const activeFeeling = ref<string>();

  async function changeFeeling(feeling: string) {
    const response = await client().post<StatisticsChangeApiResponse>(API_ROUTES.statistics.saveFeeling, {
      type: `feeling_${feeling}`,
      value: 1,
    });

    activeFeeling.value = feeling;
  }

  return { activeFeeling, changeFeeling };
});
