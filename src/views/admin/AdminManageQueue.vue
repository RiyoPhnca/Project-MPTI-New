<template>
  <div class="admin-manage-queue">
    <h1>Manajemen Antrean</h1>
    <p class="subtitle">Pilih poli untuk melihat dan mengelola antrean pasien.</p>
    
    <!-- Filter Poli -->
    <div class="filter-section">
      <label for="poli-select">Pilih Poli:</label>
      <select id="poli-select" v-model="selectedPoli" @change="fetchQueueForPoli">
        <option disabled value="">-- Pilih Poli --</option>
        <option v-for="poli in queueStore.poliList" :key="poli.id" :value="poli.id">
          {{ poli.name }}
        </option>
      </select>
    </div>

    <!-- Tampilan Antrean -->
    <div class="queue-display" v-if="selectedPoli && !isLoading">
      <div class="current-call">
        <h3>Sedang Dipanggil</h3>
        <p class="current-number">{{ currentPatient ? currentPatient.queueNumber : '---' }}</p>
        <p class="current-name">{{ currentPatient ? currentPatient.patientName : 'Belum ada pasien' }}</p>
        <button @click="callNextPatient" :disabled="upcomingPatients.length === 0">
          Panggil Berikutnya
        </button>
      </div>

      <div class="upcoming-list">
        <h3>Antrean Berikutnya</h3>
        <ul v-if="upcomingPatients.length > 0">
          <li v-for="patient in upcomingPatients" :key="patient.id">
            <span class="upcoming-number">{{ patient.queueNumber }}</span>
            <span class="upcoming-name">{{ patient.patientName }}</span>
          </li>
        </ul>
        <p v-else>Tidak ada antrean berikutnya.</p>
      </div>
    </div>
    <div v-if="isLoading">
      <p>Loading...</p> <!-- Ganti dengan LoadingSpinner -->
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useQueueStore } from '@/store/queue.store';
// import { adminQueueService } from '@/services/adminQueueService'; // Perlu service baru

const queueStore = useQueueStore();
const selectedPoli = ref('');
const isLoading = ref(false);
const activeQueue = ref([]); // Antrean untuk poli yang dipilih

// Ambil daftar poli saat komponen dimuat
onMounted(() => {
  queueStore.fetchPoliList();
});

// Ambil data antrean saat poli dipilih
const fetchQueueForPoli = async () => {
  if (!selectedPoli.value) return;
  isLoading.value = true;
  try {
    // const data = await adminQueueService.getQueueByPoli(selectedPoli.value);
    // activeQueue.value = data;
    
    // Simulasi data
    activeQueue.value = [
      { id: 'p1', queueNumber: 'A-001', patientName: 'Budi Santoso', status: 'WAITING' },
      { id: 'p2', queueNumber: 'A-002', patientName: 'Citra Lestari', status: 'WAITING' },
      { id: 'p3', queueNumber: 'A-003', patientName: 'David S.', status: 'WAITING' },
    ];
    // Set 'currentPatient' jika ada yang sedang 'CALLED'
    
  } catch (error) {
    console.error("Gagal mengambil antrean:", error);
  } finally {
    isLoading.value = false;
  }
};

// Pasien yang sedang dipanggil (dummy)
const currentPatient = computed(() => 
  activeQueue.value.find(p => p.status === 'CALLED') || null
);

// Pasien yang menunggu
const upcomingPatients = computed(() => 
  activeQueue.value.filter(p => p.status === 'WAITING')
);

// Panggil pasien berikutnya
const callNextPatient = async () => {
  if (upcomingPatients.value.length === 0) return;
  
  const nextPatientId = upcomingPatients.value[0].id;
  try {
    // await adminQueueService.callPatient(nextPatientId);
    // Refresh data antrean
    fetchQueueForPoli();
    console.log("Memanggil pasien:", nextPatientId);
  } catch (error) {
    console.error("Gagal memanggil pasien:", error);
  }
};
</script>

<style scoped>
.filter-section {
  margin-bottom: 2rem;
  background: #fff;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}
.filter-section label {
  margin-right: 1rem;
  font-weight: 600;
}
.filter-section select {
  padding: 0.5rem 1rem;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 1rem;
}

.queue-display {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.current-call {
  background: #007bff;
  color: white;
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
}
.current-call h3 {
  margin-top: 0;
  opacity: 0.8;
}
.current-number {
  font-size: 4rem;
  font-weight: 700;
  margin: 1rem 0;
}
.current-name {
  font-size: 1.5rem;
  font-weight: 500;
  margin-bottom: 2rem;
}
.current-call button {
  padding: 0.8rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  background: #ffffff;
  color: #007bff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
.current-call button:disabled {
  background: #eee;
  color: #999;
  cursor: not-allowed;
}

.upcoming-list {
  background: #fff;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}
.upcoming-list h3 {
  margin-top: 0;
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 1rem;
}
.upcoming-list ul {
  list-style: none;
  padding: 0;
  margin: 0;
  max-height: 300px;
  overflow-y: auto;
}
.upcoming-list li {
  display: flex;
  padding: 1rem 0;
  border-bottom: 1px solid #f0f0f0;
}
.upcoming-number {
  font-size: 1.25rem;
  font-weight: 700;
  color: #007bff;
  width: 80px;
}
.upcoming-name {
  font-size: 1.1rem;
  font-weight: 500;
}
</style>
