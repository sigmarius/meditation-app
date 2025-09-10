<script setup lang="ts">
  import { computed, defineAsyncComponent } from 'vue';

  const props = defineProps<{
    title: string;
    icon: string;
    active?: boolean;
  }>();

  const iconComponent = computed(() =>
    defineAsyncComponent(() => import(`@/assets/icons/menu/${props.icon}.svg`)),
  );
</script>

<template>
  <div
    class="menu-item"
    :class="{ active: props.active }"
  >
    <component
      :is="iconComponent"
      class="menu-item__icon"
    />
    {{ title }}
  </div>
</template>

<style scoped>
  .menu-item {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    font-size: 22px;
    opacity: 50%;
    transition: all ease 0.3s;
    cursor: pointer;
  }

  .menu-item__icon {
    width: 24px;
    height: 24px;
    color: var(--color-primary);
    transition: all ease 0.3s;
  }

  .menu-item.active,
  .menu-item:hover {
    opacity: 100%;
  }
</style>
