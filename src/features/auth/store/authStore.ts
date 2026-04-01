import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { User } from '../types';

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null);
  const isAuthenticated = ref(false);
  
  function setSession(newUser: User, token: string) {
    user.value = newUser;
    isAuthenticated.value = true;
    localStorage.setItem('token', token);
  }
  
  function clearSession() {
    user.value = null;
    isAuthenticated.value = false;
    localStorage.removeItem('token');
  }

  return { 
    user, 
    isAuthenticated,
    setSession, 
    clearSession 
  };
});
