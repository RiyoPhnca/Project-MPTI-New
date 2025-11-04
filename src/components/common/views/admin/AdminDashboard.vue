<template>
  <div class="admin-dashboard">
    <h1>Dashboard Ringkasan</h1>
    <p class="subtitle">Ringkasan aktivitas sistem hari ini.</p>

    <!-- Stat Cards -->
    <div class="stats-grid">
      <div class="stat-card">
        <h3>Total Antrean Aktif</h3>
        <p class="stat-number">{{ stats.activeQueues }}</p>
      </div>
      <div class="stat-card">
        <h3>Pasien Selesai</h3>
        <p class="stat-number">{{ stats.completedPatients }}</p>
      </div>
      <div class="stat-card">
        <h3>Total RS Rujukan</h3>
        <p class="stat-number">{{ stats.totalHospitals }}</p>
      </div>
      <div class="stat-card">
        <h3>Pengguna Terdaftar</h3>
        <p class="stat-number">{{ stats.totalUsers }}</p>
      </div>
    </div>
    
    <!-- Placeholder untuk Chart -->
    <div class="chart-placeholder">
      <h3>Grafik Kunjungan Pasien (7 Hari Terakhir)</h3>
      <p>(Placeholder untuk grafik)</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
// import { adminService } from '@/services/adminService'; // (Buat service baru jika perlu)

// Data stats (dummy)
const stats = ref({
  activeQueues: 0,
  completedPatients: 0,
  totalHospitals: 0,
  totalUsers: 0
});

// Fungsi untuk mengambil data dashboard
const fetchDashboardData = async () => {
  try {
    // const response = await adminService.getDashboardStats();
    // stats.value = response.data;
    
    // Simulasi data
    stats.value = {
      activeQueues: 12,
      completedPatients: 45,
      totalHospitals: 8,
      totalUsers: 152
    };

  } catch (error) {
    console.error("Gagal mengambil data dashboard:", error);
  }
};

onMounted(() => {
  fetchDashboardData();
});
</script>

<style scoped>
.subtitle {
  font-size: 1.1rem;
  color: #666;
  margin-top: -10px;
  margin-bottom: 2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  background-color: #ffffff;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}
.stat-card h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1rem;
  color: #555;
  font-weight: 600;
}
.stat-number {
  margin: 0;
  font-size: 2.5rem;
  font-weight: 700;
  color: #007bff;
}

.chart-placeholder {
  background-color: #ffffff;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  text-align: center;
  color: #999;
  min-height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
</style>
