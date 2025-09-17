<script setup lang="ts">
  import ContentButton from '@/components/buttons/ButtonSmall.vue';
  import type { Meditation } from '@/interfaces/meditation.interface';
  import { useRouter } from 'vue-router';
  import IconStart from '../icons/IconStart.vue';

  const props = defineProps<Meditation>();

  const router = useRouter();

  const handleStartClick = () => {
    router.push({
      name: 'Meditation',
      params: {
        id: props.id,
      },
    });
  };
</script>

<template>
  <div class="card">
    <div class="card__text">
      <h2>{{ title }}</h2>
      <p>{{ description }}</p>
    </div>
    <div class="card__action">
      <ContentButton @click="handleStartClick">
        Начать
        <IconStart />
      </ContentButton>
      <span>{{ duration_min }} мин</span>
    </div>
  </div>
</template>

<style scoped>
  .card {
    width: 100%;
    height: 100%;
    padding: 22px 30px;

    display: flex;
    flex-direction: column;
    justify-content: space-between;

    color: var(--color-secondary);
    border-radius: 20px;
    background-color: var(--color-card);
  }

  .card__text {
    font-weight: 500;
  }

  .card__text h2 {
    margin: 0 0 5px 0;

    font-size: 25px;
    line-height: 28px;
  }

  .card__text p {
    margin: 0;

    font-size: 15px;
    line-height: 20px;
  }

  .card__action {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
</style>
