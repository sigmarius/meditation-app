<script setup lang="ts">
  import AuthLayout from '@/layouts/AuthLayout.vue';
  import TextButton from '@/components/buttons/ButtonText.vue';
  import InputString from '@/components/inputs/InputString.vue';
  import { ref } from 'vue';
  import { useRouter } from 'vue-router';
  import { useAuthStore } from '@/stores/auth.store';

  const router = useRouter();
  const authStore = useAuthStore();

  const form = ref<{ username?: string; password?: string }>({});

  async function handleLogin() {
    if (!form.value.username || !form.value.password) {
      return;
    }

    const result = await authStore.loginUser(form.value.username, form.value.password);

    if (result.success) {
      router.push({ name: 'Dashboard' });
    } else {
      console.log('Login error:', result?.error);
    }

    form.value = {};
  }
</script>

<template>
  <AuthLayout>
    <form
      class="login-form"
      @submit.prevent="handleLogin"
    >
      <div class="login-form__content">
        <InputString
          v-model="form.username"
          placeholder="Имя пользователя"
        />
        <InputString
          v-model="form.password"
          type="password"
          placeholder="Пароль"
        />
      </div>

      <TextButton type="submit">Войти в приложение</TextButton>
    </form>
  </AuthLayout>
</template>

<style scoped>
  .login-form {
    margin-top: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 60px;
  }

  .login-form__content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
  }
</style>
