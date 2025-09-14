<script setup lang="ts">
  import AuthLayout from '@/layouts/AuthLayout.vue';
  import TextButton from '@/components/buttons/TextButton.vue';
  import InputString from '@/components/inputs/InputString.vue';
  import { ref } from 'vue';
  import { useRouter } from 'vue-router';
  import { useAuthStore } from '@/stores/auth.store';

  const router = useRouter();
  const authStore = useAuthStore();

  const form = ref<{ email?: string; username?: string; password?: string }>({});

  async function handleRegister() {
    if (!form.value.email || !form.value.username || !form.value.password) {
      return;
    }

    const result = await authStore.registerUser(
      form.value.email,
      form.value.username,
      form.value.password,
    );

    if (result.success) {
      console.log('message:', result.data?.message);

      router.push({ name: 'Login' });
    } else {
      console.log('Register error:', result?.error);
    }

    form.value = {};
  }
</script>

<template>
  <AuthLayout>
    <form
      class="register-form"
      @submit.prevent="handleRegister"
    >
      <div class="register-form__content">
        <InputString
          v-model="form.email"
          type="email"
          placeholder="Электронная почта"
        />
        <InputString
          v-model="form.username"
          placeholder="Имя"
        />
        <InputString
          v-model="form.password"
          type="password"
          placeholder="Пароль"
        />
      </div>

      <TextButton type="submit">Создать аккаунт</TextButton>
    </form>
  </AuthLayout>
</template>

<style scoped>
  .register-form {
    margin-top: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 60px;
  }

  .register-form__content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
  }
</style>
