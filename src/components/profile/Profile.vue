<script setup lang="ts">
  import ProfileAvatar from './ProfileAvatar.vue';
  import ProfileConditionCards from './ProfileConditionCards.vue';
</script>

<template>
  <div class="profile-avatar">
    <ProfileAvatar />
  </div>
  <div class="profile-cards">
    <ProfileConditionCards />
  </div>
</template>

<style scoped>
  .profile-avatar {
    margin-bottom: 40px;
  }
</style>
