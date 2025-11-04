<template>
  <div class="auth-page">
    <div class="auth-card">
      <img src="@/assets/images/logo-RiHa.jpg" alt="Logo RiHa" class="logo-img" />

      <h2 class="title">Buat Akun Baru</h2>
      <p class="subtitle">
        Daftar untuk mulai menggunakan layanan RiHa.
      </p>

      <div v-if="errorMessage" class="error-alert">
        {{ errorMessage }}
      </div>
      
      <div v-if="successMessage" class="success-alert">
        {{ successMessage }}
      </div>

      <form @submit.prevent="handleRegister" class="auth-form">
        <div class="form-group">
          <label for="name">Nama Lengkap</label>
          <input type="text" id="name" placeholder="Nama Anda" v-model="formData.name" required />
        </div>
        <div class="form-group">
          <label for="email">Email</label>
          <input type="email" id="email" placeholder="email@anda.com" v-model="formData.email" required />
        </div>
         <div class="form-group">
          <label for="phone">Nomor Telepon (Opsional)</label>
          <input type="tel" id="phone" placeholder="08xxxxxxxx" v-model="formData.phone" />
        </div>
        <div class="form-group">
          <label for="password">Password</label>
          <input type="password" id="password" placeholder="Minimal 6 karakter" v-model="formData.password" required />
        </div>
        <div class="form-group">
          <label for="confirmPassword">Konfirmasi Password</label>
          <input type="password" id="confirmPassword" placeholder="Ulangi password" v-model="formData.confirmPassword" required />
        </div>
        
        <PrimaryButton type="submit" :disabled="isLoading">
          {{ isLoading ? 'Mendaftar...' : 'Register' }}
        </PrimaryButton>
      </form>

      <div class="footer-links">
        <RouterLink to="/login">
          Sudah punya akun? Login Disini
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
// (Script setup tetap sama)
import { ref } from 'vue';
import { useRouter, RouterLink } from 'vue-router';
import { useAuthStore } from '@/store/auth.store';
import PrimaryButton from '@/components/common/PrimaryButton.vue';

const router = useRouter();
const authStore = useAuthStore();

const formData = ref({
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: ''
});

const isLoading = ref(false);
const errorMessage = ref('');
const successMessage = ref('');

const handleRegister = async () => {
  // Reset pesan
  isLoading.value = true;
  errorMessage.value = '';
  successMessage.value = '';

  // 1. Validasi Password
  if (formData.value.password !== formData.value.confirmPassword) {
    errorMessage.value = 'Password dan Konfirmasi Password tidak cocok.';
    isLoading.value = false;
    return;
  }
  
  if (formData.value.password.length < 6) {
    errorMessage.value = 'Password minimal harus 6 karakter.';
    isLoading.value = false;
    return;
  }

  // 2. Panggil Store Action
  try {
    await authStore.register({
      name: formData.value.name,
      email: formData.value.email,
      phone: formData.value.phone,
      password: formData.value.password
    });
    
    // Tampilkan pesan sukses
    successMessage.value = 'Registrasi berhasil! Mengarahkan Anda ke halaman Login...';
    
    // Redirect ke Login setelah 3 detik
    setTimeout(() => {
      router.push({ name: 'Login' });
    }, 3000);

  } catch (error) {
    errorMessage.value = error.response?.data?.message || 'Registrasi gagal. Coba lagi nanti.';
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
/* Menggunakan style yang sama dengan Login.vue */
.auth-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  width: 100%;
  /* PERBAIKAN: Path ke illustration-RiHa.png */
  background-image: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('@/assets/images/illustration-RiHa.png');
  background-size: cover;
  background-position: center;
  padding: 2rem;
}

.auth-card {
  background: #ffffff;
  padding: 2.5rem 3rem;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 480px; /* Sedikit lebih lebar untuk form register */
  text-align: center;
}

/* Sisa style (logo, title, subtitle, form, dll) akan sama dengan Login.vue */
.logo-img { width: 150px; margin-bottom: 1rem; }
.title { font-size: 1.7rem; font-weight: 700; color: #333; margin-bottom: 0.5rem; }
.subtitle { font-size: 1rem; color: #666; margin-bottom: 2rem; }
.auth-form { display: flex; flex-direction: column; gap: 1rem; /* Gap lebih kecil */ }
.form-group { text-align: left; }
.form-group label { display: block; margin-bottom: 0.5rem; font-weight: 600; color: #555; }
.form-group input { width: 100%; padding: 0.85rem 1rem; border: 1px solid #ddd; border-radius: 8px; box-sizing: border-box; font-size: 1rem; }
.error-alert { background-color: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; padding: 0.75rem 1rem; border-radius: 8px; margin-bottom: 1.5rem; text-align: left; }
.success-alert { background-color: #d4edda; color: #155724; border: 1px solid #c3e6cb; padding: 0.75rem 1rem; border-radius: 8px; margin-bottom: 1.5rem; text-align: left; }
.footer-links { margin-top: 1.5rem; }
.footer-links a { color: #0d6efd; text-decoration: none; font-weight: 500; font-size: 0.9rem; }
.footer-links a:hover { text-decoration: underline; }
</style>
