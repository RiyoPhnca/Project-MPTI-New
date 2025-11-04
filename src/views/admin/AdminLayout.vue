<template>
  <div class="admin-layout">
    <!-- 1. Sidebar Navigasi Admin -->
    <aside class="admin-sidebar">
      <div class="sidebar-header">
        <img src="@/assets/images/logo-RiHa.jpg" alt="Logo RiHa" class="admin-logo" />
        <span class="admin-title">Admin RiHa</span>
      </div>
      <nav class="admin-nav">
        <!-- 
          Gunakan router-link untuk navigasi.
          'router-link-exact-active' akan otomatis mendapat class 'active'
          saat rute-nya cocok persis.
        -->
        <RouterLink to="/admin" class="nav-item" active-class="active" exact>
          <i class="icon-dashboard"></i> <!-- Ganti dengan ikon SVG/Font -->
          <span>Dashboard</span>
        </RouterLink>
        <RouterLink to="/admin/antrean" class="nav-item" active-class="active">
          <i class="icon-queue"></i>
          <span>Manajemen Antrean</span>
        </RouterLink>
        <RouterLink to="/admin/rujukan" class="nav-item" active-class="active">
          <i class="icon-referral"></i>
          <span>Manajemen Rujukan</span>
        </RouterLink>
      </nav>
      <div class="sidebar-footer">
        <a @click="handleLogout" class="nav-item logout-button">
          <i class="icon-logout"></i>
          <span>Logout</span>
        </a>
      </div>
    </aside>

    <!-- 2. Konten Utama -->
    <div class="admin-main-content">
      <header class="admin-header">
        <h2>Selamat Datang, {{ adminName }}</h2>
      </header>
      
      <main class="admin-page-content">
        <!-- 
          Ini adalah "placeholder" di mana Vue Router akan
          menampilkan komponen anak (Dashboard, ManageQueue, dll.)
        -->
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { RouterLink, RouterView, useRouter } from 'vue-router';
import { useAuthStore } from '@/store/auth.store';

const authStore = useAuthStore();
const router = useRouter(); // Digunakan untuk redirect

// Ambil nama admin dari store
const adminName = computed(() => {
  return authStore.user ? authStore.user.name : 'Admin';
});

// Fungsi untuk logout
const handleLogout = () => {
  authStore.logout();
  // Router sudah di-handle di dalam auth.store.js, 
  // tapi ini untuk memastikan
  router.push('/login'); 
};
</script>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
  background-color: #f4f7f6; /* Latar belakang konten */
}

/* --- Sidebar --- */
.admin-sidebar {
  width: 260px;
  background-color: #ffffff;
  border-right: 1px solid #e0e0e0;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.sidebar-header {
  padding: 1.5rem;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #e0e0e0;
}
.admin-logo {
  width: 40px;
  height: 40px;
  margin-right: 12px;
}
.admin-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #333;
}

.admin-nav {
  flex-grow: 1;
  padding: 1rem 0;
}
.nav-item {
  display: flex;
  align-items: center;
  padding: 0.9rem 1.5rem;
  margin: 0.25rem 1rem;
  color: #555;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 500;
  transition: background-color 0.2s ease, color 0.2s ease;
}
.nav-item i {
  margin-right: 12px;
  font-size: 1.1rem; /* Placeholder untuk ikon */
}
.nav-item:hover {
  background-color: #f0f4ff;
}
.nav-item.active { /* Styling untuk link yang aktif */
  background-color: #007bff;
  color: white;
  font-weight: 600;
}

.sidebar-footer {
  padding: 1.5rem;
  border-top: 1px solid #e0e0e0;
}
.logout-button {
  cursor: pointer;
  color: #d9534f;
}
.logout-button:hover {
  background-color: #fdf2f2;
}


/* --- Konten Utama --- */
.admin-main-content {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.admin-header {
  padding: 1.5rem 2rem;
  background-color: #ffffff;
  border-bottom: 1px solid #e0e0e0;
  box-shadow: 0 2px 4px rgba(0,0,0,0.02);
}
.admin-header h2 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
}

.admin-page-content {
  padding: 2rem;
  flex-grow: 1;
}
</style>
