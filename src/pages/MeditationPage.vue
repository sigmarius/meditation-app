<script setup lang="ts">
  import type { Meditation } from '@/interfaces/meditation.interface';
  import { useMeditationsStore } from '@/stores/meditations.store';
  import { useStatisticsStore } from '@/stores/statistics.store';
  import { watch, ref, computed, onUnmounted } from 'vue';
  import { useRoute, useRouter } from 'vue-router';

  import ContentLayout from '@/layouts/ContentLayout.vue';
  import ButtonIcon from '@/components/buttons/ButtonIcon.vue';
  import IconBack from '@/components/icons/IconBack.vue';
  import IconPause from '@/components/icons/IconPause.vue';
  import IconRepeat from '@/components/icons/IconRepeat.vue';
  import IconStart from '@/components/icons/IconStart.vue';

  const route = useRoute();
  const router = useRouter();

  const meditationsStore = useMeditationsStore();
  const statisticsStore = useStatisticsStore();

  const meditation = ref<Meditation | undefined>();
  const isRunning = ref<boolean>(true);
  const totalSeconds = ref<number>(0);
  const lastSentMinutes = ref<number>(0); // Последняя отправленная длительность в минутах

  let timerInterval: number | null = null;

  // Форматируем время в MM:SS
  const formattedTime = computed(() => {
    const minutes = Math.floor(totalSeconds.value / 60);
    const seconds = totalSeconds.value % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  });

  // Запуск таймера
  const startTimer = () => {
    // Таймер уже запущен
    if (timerInterval) {
      return;
    }

    isRunning.value = true;

    timerInterval = window.setInterval(() => {
      totalSeconds.value--;

      if (totalSeconds.value <= 0) {
        stopTimer();
      }
    }, 1000);
  };

  // Остановка таймера
  const stopTimer = () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      isRunning.value = false;
    }
  };

  // Переключение таймера (пауза/старт)
  const toggleTimer = async () => {
    if (isRunning.value) {
      stopTimer();

      const elapsedMinutes = Math.floor(
        (meditation.value!.duration_min * 60 - totalSeconds.value) / 60,
      );

      // Отправляем только если прошла хотя бы 1 минута и это новая минута
      if (elapsedMinutes > lastSentMinutes.value) {
        await statisticsStore.changeDurationMin(elapsedMinutes - lastSentMinutes.value);

        lastSentMinutes.value = elapsedMinutes;
      }
    } else {
      startTimer();
    }
  };

  // Сброс таймера
  const resetTimer = () => {
    stopTimer();

    if (meditation.value) {
      totalSeconds.value = meditation.value.duration_min * 60;
      lastSentMinutes.value = 0;
    }
  };

  watch(
    () => Number(route.params.id),
    async (id) => {
      // Дожидаемся загрузки медитаций
      if (meditationsStore.meditations.length === 0) {
        await meditationsStore.fetchMeditations();
      }

      // получаем медитацию из стора по id из роута
      meditation.value = meditationsStore.getMeditationById(id);

      // Если медитация не найдена — редирект на Dashboard
      if (!meditation.value) {
        router.push({ name: 'Dashboard' });
        return;
      }

      // Инициализируем таймер
      totalSeconds.value = meditation.value.duration_min * 60;
      startTimer(); // Автоматически запускаем таймер
    },
    {
      immediate: true,
    },
  );

  // Очищаем интервал при размонтировании компонента
  onUnmounted(() => {
    stopTimer();
  });
</script>

<template>
  <ContentLayout>
    <div
      v-if="meditation"
      class="meditation"
    >
      <div class="meditation__timer">{{ formattedTime }}</div>

      <div class="meditation__text">
        <h1>{{ meditation.title }}</h1>
        <p>{{ meditation.description }}</p>
      </div>

      <div class="meditation__actions">
        <ButtonIcon
          :size="24"
          @click="router.push({ name: 'Dashboard' })"
        >
          <IconBack />
        </ButtonIcon>

        <ButtonIcon
          :size="75"
          @click="toggleTimer"
        >
          <IconPause v-if="isRunning" />
          <IconStart
            v-else
            :size="75"
          />
        </ButtonIcon>

        <ButtonIcon
          :size="24"
          @click="resetTimer"
        >
          <IconRepeat />
        </ButtonIcon>
      </div>
    </div>
  </ContentLayout>
</template>

<style scoped>
  .meditation {
    height: 100%;
    margin-top: 25px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .meditation__timer {
    width: 250px;
    height: 250px;
    margin-bottom: 27px;
    display: flex;
    justify-content: center;
    align-items: center;

    font-size: 44px;
    background-image: url('@/assets/meditation.png');
    background-repeat: no-repeat;
    background-size: contain;
  }

  .meditation__text {
    margin-bottom: 27px;
    text-align: center;
  }

  .meditation__text h1 {
    font-size: 35px;
    font-weight: 500;
  }

  .meditation__text p {
    font-size: 25px;
    opacity: 50%;
  }

  .meditation__actions {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 33px;
  }
</style>
