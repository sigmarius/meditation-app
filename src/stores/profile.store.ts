import { API_ROUTES, client } from '@/api';
import { STORE_PROFILE } from '@/constants';
import type { Profile, ProfileApiResponse } from '@/interfaces/profile.interface';
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useProfileStore = defineStore(STORE_PROFILE, () => {
  const profile = ref<Profile>();

  async function fetchProfile() {
    const { data } = await client().get<ProfileApiResponse>(API_ROUTES.profile);

    profile.value = data.data.user;
  }

  function setProfileFromLoginData(authUserProfile: Profile) {
    profile.value = authUserProfile;
  }

  function clearProfile() {
    profile.value = undefined;
  }

  function getProfile() {
    if (!profile.value) {
      fetchProfile();
    }

    return profile;
  }

  return { profile, getProfile, fetchProfile, setProfileFromLoginData, clearProfile };
});
