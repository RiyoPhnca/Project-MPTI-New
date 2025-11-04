<template>
  <header class="app-header">
    <nav class="nav-container">
      <!-- Logo Aplikasi -->
      <RouterLink to="/" class="logo-link">
        <!-- Pastikan path ke logo-RiHa.jpg benar -->
        <img src="@/assets/images/logo-RiHa.jpg" alt="Logo RiHa" class="logo-img" />
      </RouterLink>

      <!-- Menu Navigasi -->
      <ul class="nav-menu">
        <li><RouterLink to="/">Home</RouterLink></li>
        <li><RouterLink to="/daftar-antrean">Daftar Antrean</RouterLink></li>
        <li><RouterLink to="/asisten-rujukan">Asisten Rujukan</RouterLink></li>
        <li><RouterLink to="/antrean-saya">Antrean Saya</RouterLink></li>
      </ul>

      <!-- Aksi Pengguna (Login/Logout) -->
      <div class="user-actions">
        <!-- Tampilkan tombol Logout jika user sudah login -->
        <div v-if="auth.isLoggedIn">
          <span class="welcome-user">Hi, {{ auth.userName }}</span>
          <button @click="handleLogout" class="logout-button">Logout</button>
        </div>
        <!-- Tampilkan tombol Login jika belum login -->
        <div v-else>
          <RouterLink to="/login" class="login-button">Login</RouterLink>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { RouterLink, useRouter } from 'vue-router'
// Kita akan menggunakan state management (seperti Pinia) untuk data auth
// import { useAuthStore } from '@/store/auth.store'

// Baris di bawah ini adalah PENGGANTI sementara untuk store
// Hapus ini saat Anda sudah mengimplementasikan Pinia
const auth = {
  isLoggedIn: false, // Ganti jadi 'true' untuk melihat tampilan "Logout"
  userName: 'Pasien'
}
const router = useRouter()
// -----------------------------------------------------

// const auth = useAuthStore() // Gunakan ini saat Pinia sudah siap
// const router = useRouter()

function handleLogout() {
  // auth.logout() // Panggil fungsi logout dari store
  console.log('User logout');
  router.push('/login')
}
</script>

<style scoped>
.app-header {
  background-color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  padding: 0 2rem;
  border-bottom: 1px solid #e0e0e0;
}

.nav-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1200px;
  margin: 0 auto;
  height: 64px; /* Tinggi header standar */
}

.logo-link {
  display: flex;
  align-items: center;
}

.logo-img {
  height: 40px; /* Sesuaikan ukuran logo */
  width: auto;
}

.nav-menu {
  display: flex;
  list-style: none;
  padding: 0;
  margin: 0;
  gap: 1.5rem; /* Jarak antar menu */
}

.nav-menu a {
  text-decoration: none;
  color: #333;
  font-weight: 600;
  transition: color 0.3s ease;
}

.nav-menu a:hover,
.nav-menu a.router-link-exact-active {
  color: #007bff; /* Biru primer */
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.welcome-user {
  font-weight: 600;
  color: #555;
  font-size: 0.9rem;
}

.login-button,
.logout-button {
  text-decoration: none;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}

.login-button {
  background-color: #007bff;
  color: white;
}
.login-button:hover {
  background-color: #0056b3;
}

.logout-button {
  background-color: #f44336; /* Merah */
  color: white;
}
.logout-button:hover {
  background-color: #d32f2f;
}
</style>
