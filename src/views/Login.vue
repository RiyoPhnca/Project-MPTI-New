<template>
  <div class="login-page">
    <div class="login-card">
      <img src="@/assets/images/logo-RiHa.jpg" alt="Logo RiHa" class="logo-img" />

      <h2 class="title">Selamat Datang Kembali !</h2>
      <p class="subtitle">
        Silahkan masukkan nomor telfon atau alamat email yang sudah terdaftar
      </p>

      <div v-if="errorMessage" class="error-alert">
        {{ errorMessage }}
      </div>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="email">Enter Email / Phone Number</label>
          <input 
            type="text" 
            id="email" 
            placeholder="Email atau nomor telepon" 
            v-model="email" 
            required
          />
        </div>
        
        <div class="form-group">
          <label for="password">Password</label>
          <input 
            type="password" 
            id="password" 
            placeholder="Password" 
            v-model="password" 
            required
          />
        </div>
        
        <button type="submit" class="login-button" :disabled="isLoading">
          {{ isLoading ? 'Loading...' : 'Log In' }}
        </button>
      </form>

      <div class="footer-links">
        <RouterLink to="/register">
          Belum punya akun? Daftar Disini
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
// MENGGUNAKAN SCRIPT SETUP AGAR KONSISTEN DENGAN REGISTER.VUE
import { ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { useAuthStore } from '@/store/auth.store';

const email = ref('');
const password = ref(''); // Diperlukan untuk form, meskipun mock-nya diabaikan
const isLoading = ref(false);
const errorMessage = ref('');

const authStore = useAuthStore();
const router = useRouter(); // Tidak terpakai di sini, karena store menangani redirect

// LOGIKA LOGIN YANG DIPERBARUI
const handleLogin = async () => {
  isLoading.value = true;
  errorMessage.value = '';

  try {
    // Panggil aksi login dari auth.store.js
    await authStore.login({
      email: email.value,
      password: password.value 
    });
    
    // Redirect sudah ditangani DI DALAM auth.store.js
    
  } catch (error) {
    // Tangkap error jika login gagal (misal, jika logic mock melempar error)
    errorMessage.value = error.message || 'Login gagal. Coba lagi.';
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
/* (Style tetap sama) */

.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  width: 100%;
  background-image: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('@/assets/images/illustration-RiHa.png');
  background-size: cover;
  background-position: center;
}

.login-card {
  background: #ffffff;
  padding: 2.5rem 3rem;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 450px;
  text-align: center;
}

.logo-img {
  width: 150px;
  margin-bottom: 1rem;
}

.title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 0.5rem;
}

.subtitle {
  font-size: 0.95rem;
  color: #666;
  margin-bottom: 2rem;
}

.error-alert { 
  background-color: #f8d7da; 
  color: #721c24; 
  border: 1px solid #f5c6cb; 
  padding: 0.75rem 1rem; 
  border-radius: 8px; 
  margin-bottom: 1.5rem; 
  text-align: left; 
}

.form-group {
  text-align: left;
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #555;
}

.form-group input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-sizing: border-box; /* Untuk padding yang benar */
}

.login-button {
  width: 100%;
  padding: 0.85rem;
  border: none;
  border-radius: 8px;
  background-color: #0d6efd; /* Biru primer */
  color: white;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.login-button:disabled {
  background-color: #c0c0c0;
}
.login-button:hover:not(:disabled) {
  background-color: #0b5ed7;
}

.footer-links {
  margin-top: 1.5rem;
}

.footer-links a {
  color: #0d6efd;
  text-decoration: none;
  font-size: 0.9rem;
}

.footer-links a:hover {
  text-decoration: underline;
}
</style>
