<script setup lang="ts">
  import ContentCardItem from './ContentCardItem.vue'
</script>

<template>
  <ul class="content-cards">
    <li>
      <ContentCardItem
        title="Короткая"
        description="Базовая медитация на 5 минут для успокоения сознания"
        time="5 мин"
      />
    </li>
    <li>
      <ContentCardItem
        title="Ежедневная"
        description="Стандартная медитация для ежедневной осознанности"
        time="10 мин"
      />
    </li>
    <li>
      <ContentCardItem
        title="Для опытных"
        description="Полноценная 15-ти минутная сессия для тех, кто хочет очистить сознание"
        time="15 мин"
      />
    </li>
    <li>
      <ContentCardItem
        title="Глубокое погружение"
        description="Большая медитация для погружения в себя и снятия стресса"
        time="30 мин"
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
