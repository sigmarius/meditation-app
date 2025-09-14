import { API_ROUTES, client } from '@/api';
import { STORE_MEDITATIONS } from '@/constants';
import type { Meditation, MeditationApiResponse } from '@/interfaces/meditation.interface';
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useMeditationsStore = defineStore(STORE_MEDITATIONS, () => {
  const meditations = ref<Meditation[]>([]);

  async function fetchMeditations() {
    const response = await client().get<MeditationApiResponse>(API_ROUTES.meditations.getAll);

    meditations.value = response.data.data.meditations;
  }

  return { meditations, fetchMeditations };
});
