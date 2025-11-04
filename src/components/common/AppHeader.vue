<template>
  <header class="app-header">
    <nav class="nav-container">
      <RouterLink to="/" class="logo-link">
        <img src="@/assets/images/logo-RiHa.jpg" alt="Logo RiHa" class="logo-img" />
      </RouterLink>

      <ul class="nav-menu">
        <li><RouterLink to="/">Home</RouterLink></li>
        <li><RouterLink to="/daftar-antrean">Queue Registration</RouterLink></li>
        
        <li v-if="authStore.isAuthenticated && !authStore.isAdmin">
          <RouterLink to="/profile">My Profile</RouterLink>
        </li>

        <li v-if="authStore.isAdmin">
          <RouterLink to="/admin">Admin Dashboard</RouterLink>
        </li>
      </ul>

      <div class="user-actions">
        <div v-if="authStore.isAuthenticated">
          <span class="welcome-user">Hi, {{ authStore.user.name }}</span>
          <button @click="handleLogout" class="logout-button">Logout</button>
        </div>
        <div v-else>
          <RouterLink to="/login" class="login-button">Login</RouterLink>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth.store'

const authStore = useAuthStore()
const router = useRouter()

function handleLogout() {
  authStore.logout()
}
</script>

<style scoped>
/* (Style tetap sama) */
.app-header {
  background-color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  padding: 0 2rem;
  border-bottom: 1px solid #e0e0e0;
  z-index: 10;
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

.nav-menu li {
  display: inline-block;
}

.nav-menu a {
  text-decoration: none;
  color: #333;
  font-weight: 600;
  transition: color 0.3s ease;
  padding: 0.5rem 0;
  display: block;
}

.nav-menu a:hover,
.nav-menu a.router-link-exact-active {
  color: #0d6efd; /* Biru primer */
  border-bottom: 2px solid #0d6efd;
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
  margin-right: 0.5rem;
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
  font-size: 0.9rem;
}

.login-button {
  background-color: #0d6efd;
  color: white;
}
.login-button:hover {
  background-color: #0b5ed7;
}

.logout-button {
  background-color: #dc3545; /* Merah */
  color: white;
}
.logout-button:hover {
  background-color: #bb2d3b;
}
</style>
