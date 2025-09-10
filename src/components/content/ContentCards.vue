<script setup lang="ts">
  import { useMeditationsStore } from '@/stores/meditations.store';
  import ContentCardItem from './ContentCardItem.vue';
  import { onMounted } from 'vue';

  const store = useMeditationsStore();

  onMounted(() => {
    store.fetchMeditations();
  });
</script>

<template>
  <ul class="content-cards">
    <li
      v-for="meditation in store.meditations"
      :key="meditation.id"
    >
      <ContentCardItem
        :title="meditation.title"
        :description="meditation.description"
        :time="meditation.duration_min"
      />
    </li>
  </ul>
</template>

<style scoped>
  .content-cards {
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 22px 24px;
    list-style-type: none;
  }

  .content-cards li {
    width: 340px;
    height: 170px;
  }
</style>
