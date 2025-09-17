<script setup lang="ts">
  import TextButton from '@/components/buttons/ButtonText.vue';
  import AuthLayout from '@/layouts/AuthLayout.vue';

  import { useRouter } from 'vue-router';

  const router = useRouter();

  const redirectToLogin = () => {
    router.push({
      name: 'Login',
    });
  };

  const redirectToRegister = () => {
    router.push({
      name: 'Register',
    });
  };
</script>

<template>
  <AuthLayout>
    <div class="welcome">
      <div class="welcome__text">
        <h1>Добро пожаловать!</h1>
        <p>Медитируй и оставайся в фокусе, чтобы быть счастливым.</p>
      </div>
      <div class="welcome__buttons">
        <TextButton @click="redirectToLogin">Войти в приложение</TextButton>
        <TextButton @click="redirectToRegister">Создать аккаунт</TextButton>
      </div>
    </div>
  </AuthLayout>
</template>

<style scoped>
  .welcome {
    text-align: center;
  }

  .welcome__text {
    margin-bottom: 64px;
  }

  .welcome__text h1 {
    font-size: 34px;
    font-weight: 700;
  }

  .welcome__text p {
    font-size: 20px;
    font-weight: 500;
  }

  .welcome__buttons {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
  }
</style>
