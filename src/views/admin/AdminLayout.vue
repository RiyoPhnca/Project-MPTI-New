<template>
  <div class="admin-layout">
    <aside class="admin-sidebar">
      <div class="sidebar-header">
        <span class="admin-title">RiHa Healthcare</span>
      </div>
      
      <nav class="admin-nav">
        <RouterLink to="/admin" class="nav-item" active-class="active" exact>
          <i>🏠</i> 
          <span>Main Dashboard</span>
        </RouterLink>
        <RouterLink to="/admin/antrean" class="nav-item" active-class="active">
          <i>📊</i>
          <span>Queue Reports</span>
        </RouterLink>
        <RouterLink to="/admin/rujukan" class="nav-item" active-class="active">
          <i>🏥</i>
          <span>Referral Plans</span>
        </RouterLink>
         <RouterLink to="/admin" class="nav-item">
          <i>🔔</i>
          <span>Alerts</span>
        </RouterLink>
      </nav>

      <div class="sidebar-footer">
        <button class="register-now-btn">Register Now</button>
        <a class="nav-item footer-link">
          <i>⚙️</i>
          <span>App Settings</span>
        </a>
        <a @click="handleLogout" class="nav-item footer-link logout-button">
          <i>🚪</i>
          <span>Sign Out</span>
        </a>
      </div>
    </aside>

    <div class="admin-main-content">
      <header class="admin-header">
        <div class="header-left">
           <span class="breadcrumb">Home / Dashboard</span>
        </div>
        <div class="header-right">
          <div class="icon-placeholder bell"></div>
          <div class="profile-pic-placeholder"></div>
          <span class="admin-name">Dr. {{ adminName }}</span>
        </div>
      </header>
      
      <main class="admin-page-content">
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
const router = useRouter(); 

const adminName = computed(() => {
  return authStore.user ? authStore.user.name.split(' ')[0] : 'Admin';
});

const handleLogout = () => {
  authStore.logout();
  router.push('/login'); 
};
</script>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
  background-color: #eef1f5; /* Latar belakang abu-abu muda */
}

/* --- Sidebar (Biru Tua) --- */
.admin-sidebar {
  width: 260px;
  background-color: #0d47a1; /* Biru Tua dari desain */
  color: #ffffff;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.sidebar-header {
  padding: 1.5rem;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #1976d2; /* Biru lebih muda */
}
.admin-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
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
  color: #e0e0e0; /* Teks abu-abu muda */
  text-decoration: none;
  border-radius: 8px;
  font-weight: 500;
  transition: background-color 0.2s ease, color 0.2s ease;
}
.nav-item i {
  margin-right: 12px;
  font-size: 1.1rem; 
  font-style: normal;
}
.nav-item:hover {
  background-color: #1565c0; /* Biru sedang */
  color: #ffffff;
}
/* Link Aktif (Sesuai Home.png) */
.nav-item.active {
  background-color: #1976d2; /* Biru lebih cerah */
  color: white;
  font-weight: 600;
}

.sidebar-footer {
  padding: 1.5rem;
  border-top: 1px solid #1976d2;
}
.register-now-btn {
  width: 100%;
  padding: 0.8rem;
  background-color: #1976d2;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
  margin-bottom: 1rem;
  transition: background-color 0.2s ease;
}
.register-now-btn:hover {
  background-color: #1565c0;
}

.footer-link {
  padding: 0.6rem 1.5rem;
  color: #bbdefb; /* Biru sangat muda */
}
.logout-button {
  cursor: pointer;
  color: #ffcdd2; /* Merah muda */
}
.logout-button:hover {
  background-color: #c62828; /* Merah tua */
  color: white;
}


/* --- Konten Utama (Kanan) --- */
.admin-main-content {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.admin-header {
  padding: 1rem 2rem;
  background-color: #ffffff;
  border-bottom: 1px solid #e0e0e0;
  box-shadow: 0 2px 4px rgba(0,0,0,0.02);
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 65px;
}
.header-left .breadcrumb {
  font-size: 1.1rem;
  font-weight: 600;
  color: #555;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}
.admin-name {
  font-weight: 600;
  color: #333;
}
.bell {
  width: 24px;
  height: 24px;
  background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%23555" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>') center no-repeat;
}
.profile-pic-placeholder {
  width: 40px;
  height: 40px;
  background: #e0e0e0;
  border-radius: 50%;
  background-image: url('https://i.imgur.com/gBqjS3H.png'); /* Placeholder image */
  background-size: cover;
}

.admin-page-content {
  padding: 2rem;
  flex-grow: 1;
  overflow-y: auto;
}
</style>
