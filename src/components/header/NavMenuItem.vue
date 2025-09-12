<script setup lang="ts">
  import { computed, defineAsyncComponent } from 'vue';
  import type { RouteLocationRaw } from 'vue-router';

  const props = defineProps<{
    title: string;
    icon: string;
    to?: RouteLocationRaw;
  }>();

  const iconComponent = computed(() =>
    defineAsyncComponent(() => import(`@/assets/icons/menu/${props.icon}.svg`)),
  );
</script>

<template>
  <RouterLink
    v-if="to"
    :to="to"
    class="menu-item"
    exact-active-class="active"
  >
    <component
      :is="iconComponent"
      class="menu-item__icon"
    />
    {{ title }}
  </RouterLink>

  <div
    v-else
    class="menu-item"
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
    text-decoration: none;

    color: var(--color-primary);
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
