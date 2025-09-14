<script setup lang="ts">
  import { useProfileStore } from '@/stores/profile.store';
  import { onMounted } from 'vue';

  const profileStore = useProfileStore();

  onMounted(() => {
    profileStore.getProfile();
  });
</script>

<template>
  <div class="profile">
    <div class="profile__avatar">
      <img
        src="/avatar.png"
        alt="User Avatar"
        class="avatar"
      />
    </div>

    <div class="profile__text">
      <h2>Добро пожаловать, {{ profileStore.profile?.username }}!</h2>
      <p>Как вы сегодня себя чувствуете?</p>
    </div>
  </div>
</template>

<style scoped>
  .profile {
    min-width: 370px;
  }

  .profile__avatar {
    margin-bottom: 30px;
  }

  .profile__text h2 {
    font-size: 30px;
    font-weight: 500;
    line-height: 36px;
  }

  .profile__text p {
    font-size: 22px;
    font-weight: 500;
    opacity: 70%;
  }
</style>
