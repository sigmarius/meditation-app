import { API_ROUTES, client } from '@/api';
import { STORE_AUTH, TOKEN_LOCAL_STORAGE_KEY } from '@/constants';
import type { UserLoginApiResponse, UserRegisterApiResponse } from '@/interfaces/profile.interface';
import axios from 'axios';
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { useProfileStore } from './profile.store';

export const useAuthStore = defineStore(STORE_AUTH, () => {
  const profileStore = useProfileStore();

  const token = ref<string>();

  const initialValue = localStorage.getItem(TOKEN_LOCAL_STORAGE_KEY);

  if (initialValue) {
    token.value = initialValue;
  }

  function setToken(newToken: string) {
    token.value = newToken;

    localStorage.setItem(TOKEN_LOCAL_STORAGE_KEY, newToken);
  }

  function logout() {
    token.value = undefined;

    localStorage.removeItem(TOKEN_LOCAL_STORAGE_KEY);

    profileStore.clearProfile();
  }

  const getToken = computed(() => token.value);

  async function loginUser(username: string, password: string) {
    try {
      const response = await client(false).post<UserLoginApiResponse>(API_ROUTES.auth.login, {
        username,
        password,
      });

      setToken(response.data.data.token);

      profileStore.setProfileFromLoginData(response.data.data.user);

      return { success: true, data: response.data.data.user };
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        return {
          success: false,
          error: error.response?.data?.message ?? 'Authorization error: invalid credentials',
        };
      }

      return { success: false, error: { message: 'Something went wrong' } };
    }
  }

  async function registerUser(email: string, username: string, password: string) {
    try {
      const response = await client(false).post<UserRegisterApiResponse>(API_ROUTES.auth.register, {
        username,
        email,
        password,
      });

      return { success: true, data: response.data };
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        return {
          success: false,
          error:
            error.response?.data?.message ??
            'Registration error: the user already exists or the data is incorrect',
        };
      }

      return { success: false, error: { message: 'Something went wrong' } };
    }
  }

  return { getToken, registerUser, loginUser, logout };
});
