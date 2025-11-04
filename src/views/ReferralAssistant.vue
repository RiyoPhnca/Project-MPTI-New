<template>
  <div class="page-container-wide">
    <div class="content-card">
      <h1 class="page-title">Asisten Rujukan Cerdas</h1>
      <p class="page-subtitle">
        Berikut adalah rekomendasi rumah sakit rujukan terdekat berdasarkan lokasi Anda.
      </p>

      <!-- Tampilkan Loading -->
      <div v-if="referralStore.isLoading" class="loading-container">
        <LoadingSpinner />
        <p>Mencari rekomendasi...</p>
      </div>

      <!-- Tampilkan Daftar RS -->
      <div v-else-if="referralStore.recommendations.length > 0" class="hospital-list">
        <!-- Loop data rekomendasi -->
        <HospitalCard 
          v-for="hospital in referralStore.recommendations"
          :key="hospital.id"
          :hospital-data="hospital"
          @view-details="showDoctorSchedule"
        />
      </div>
      
      <!-- Tampilkan jika tidak ada data -->
      <div v-else class="no-data">
        <p>Gagal memuat data rekomendasi atau data tidak ditemukan.</p>
      </div>

      <!-- Modal Jadwal Dokter -->
      <div v-if="selectedHospital" class="modal-overlay" @click.self="selectedHospital = null">
        <div class="modal-content">
          <button @click="selectedHospital = null" class="close-button">&times;</button>
          <h2>Jadwal Dokter di {{ selectedHospital.name }}</h2>
          <DoctorSchedule :schedule="selectedHospital.doctorSchedules" />
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useReferralStore } from '@/store/referral.store';
import HospitalCard from '@/components/referral/HospitalCard.vue';
import DoctorSchedule from '@/components/referral/DoctorSchedule.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';

const referralStore = useReferralStore();
const selectedHospital = ref(null); // Untuk menampilkan modal

// Ambil data saat halaman dimuat
onMounted(() => {
  referralStore.fetchReferralRecommendations();
});

// Fungsi ini dipanggil oleh event 'view-details' dari HospitalCard
const showDoctorSchedule = (hospitalData) => {
  selectedHospital.value = hospitalData;
};
</script>

<style scoped>
.page-container-wide {
  max-width: 1000px;
  margin: 2rem auto;
  padding: 2rem;
}
.content-card {
  background: #ffffff;
  padding: 2.5rem;
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  text-align: center;
}
.page-subtitle {
  font-size: 1.1rem;
  color: #666;
  text-align: center;
  margin-top: -1rem;
  margin-bottom: 3rem;
}

.loading-container, .no-data {
  text-align: center;
  padding: 3rem;
  color: #666;
  font-size: 1.1rem;
}

.hospital-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* Modal Styling */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
.modal-content {
  background: white;
  padding: 2.5rem;
  border-radius: 12px;
  width: 90%;
  max-width: 700px;
  max-height: 80vh;
  overflow-y: auto;
  position: relative;
}
.close-button {
  position: absolute;
  top: 1rem;
  right: 1.5rem;
  font-size: 2rem;
  background: none;
  border: none;
  cursor: pointer;
  color: #888;
}
</style>

