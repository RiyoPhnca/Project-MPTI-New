<template>
  <div class="queue-card">
    <div class="card-header">
      <h3 class="poli-name">{{ queueData.poliName }}</h3>
      <span class="doctor-name">{{ queueData.doctorName }}</span>
    </div>

    <div class="status-grid">
      <!-- Nomor Antrean Anda -->
      <div class="status-box your-number">
        <span class="status-label">Nomor Anda</span>
        <span class="status-value">{{ queueData.yourNumber }}</span>
      </div>

      <!-- Nomor Antrean Saat Ini -->
      <div class="status-box current-number">
        <span class="status-label">Sedang Dilayani</span>
        <span class="status-value">{{ queueData.currentNumber }}</span>
      </div>
    </div>

    <div class="card-footer">
      <div class="estimation">
        <span class="footer-label">Sisa Antrean</span>
        <span class="footer-value">{{ queueDifference }} Orang</span>
      </div>
      <div class="estimation">
        <span class="footer-label">Estimasi Waktu</span>
        <span class="footer-value">{{ queueData.estimatedTime }}</span>
      </div>
    </div>

    <!-- Tombol untuk membatalkan antrean -->
    <button @click="$emit('cancel', queueData.id)" class="cancel-button">
      Batalkan Antrean
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

// Komponen ini menerima satu prop 'queueData'
// yang berisi semua info tentang antrean
const props = defineProps({
  queueData: {
    type: Object,
    required: true,
    // Contoh isi queueData:
    // {
    //   id: 'q123',
    //   poliName: 'Poli Gigi',
    //   doctorName: 'Dr. Siti Aminah',
    //   yourNumber: 20,
    //   currentNumber: 15,
    //   estimatedTime: '15 Menit Lagi'
    // }
  }
})

// Mendefinisikan event 'cancel'
defineEmits(['cancel'])

// Menghitung sisa antrean secara dinamis
const queueDifference = computed(() => {
  const diff = props.queueData.yourNumber - props.queueData.currentNumber
  return diff > 0 ? diff : 0
})
</script>

<style scoped>
.queue-card {
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.07);
  overflow: hidden; /* Agar border-radius rapi */
  border: 1px solid #e0e0e0;
}

.card-header {
  background-color: #007bff; /* Biru primer */
  color: white;
  padding: 1.5rem;
  text-align: center;
}

.poli-name {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
}

.doctor-name {
  font-size: 1rem;
  opacity: 0.9;
}

.status-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  text-align: center;
  padding: 1.5rem;
  gap: 1rem;
  border-bottom: 1px solid #f0f0f0;
}

.status-label {
  display: block;
  font-size: 1rem;
  color: #555;
  margin-bottom: 0.5rem;
}

.status-value {
  display: block;
  font-size: 3rem;
  font-weight: 700;
  line-height: 1;
}

.your-number .status-value {
  color: #007bff; /* Biru primer */
}

.current-number .status-value {
  color: #28a745; /* Hijau */
}

.card-footer {
  display: flex;
  justify-content: space-around;
  padding: 1rem 1.5rem;
  background-color: #f9f9f9;
}

.estimation {
  text-align: center;
}

.footer-label {
  display: block;
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 0.25rem;
}

.footer-value {
  display: block;
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
}

.cancel-button {
  display: block;
  width: calc(100% - 3rem); /* Full width dengan padding */
  margin: 0 1.5rem 1.5rem 1.5rem;
  padding: 0.75rem;
  border: 1px solid #f44336; /* Merah */
  background-color: #fff;
  color: #f44336;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cancel-button:hover {
  background-color: #f44336;
  color: white;
}
</style>
