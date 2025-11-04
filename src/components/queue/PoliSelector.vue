<template>
  <div class="poli-selector-container">
    <h3 class="selector-title">{{ title }}</h3>
    <div class="poli-grid">
      <!-- Loop melalui setiap poli yang ada -->
      <div
        v-for="poli in poliList"
        :key="poli.id"
        class="poli-card"
        :class="{ 'selected': poli.id === selectedPoliId }"
        @click="selectPoli(poli.id)"
      >
        <!-- Icon (bisa diganti dengan <img> atau component icon) -->
        <div class="poli-icon">{{ poli.icon }}</div>
        
        <div class="poli-info">
          <span class="poli-name">{{ poli.name }}</span>
          <span class="poli-doctor">{{ poli.doctor }}</span>
        </div>
        
        <div class="poli-queue-info">
          <span class="queue-label">Antrean</span>
          <span class="queue-count">{{ poli.currentQueue }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Komponen ini menerima props:
// title: Judul untuk selector, misal "Pilih Poli Tujuan"
// poliList: Array dari objek poli yang akan ditampilkan
defineProps({
  title: {
    type: String,
    default: 'Pilih Poli Tujuan'
  },
  poliList: {
    type: Array,
    required: true,
    // Contoh isi poliList:
    // [
    //   { id: 'p1', name: 'Poli Umum', doctor: 'Dr. Budi Santoso', currentQueue: 25, icon: '🩺' },
    //   { id: 'p2', name: 'Poli Gigi', doctor: 'Dr. Siti Aminah', currentQueue: 12, icon: '🦷' }
    // ]
  }
})

// Komponen ini akan meng-emit event 'select-poli' saat user memilih
const emit = defineEmits(['select-poli'])

// State lokal untuk melacak poli mana yang sedang dipilih
const selectedPoliId = ref(null)

function selectPoli(poliId) {
  selectedPoliId.value = poliId
  // Kirim ID poli yang dipilih ke komponen induk
  emit('select-poli', poliId)
}
</script>

<style scoped>
.poli-selector-container {
  width: 100%;
}

.selector-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 1rem;
}

.poli-grid {
  display: grid;
  grid-template-columns: 1fr; /* 1 kolom di mobile */
  gap: 1rem;
}

/* Tampilan 2 kolom di layar lebih besar */
@media (min-width: 768px) {
  .poli-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.poli-card {
  display: flex;
  align-items: center;
  background: #ffffff;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  padding: 1.25rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.poli-card:hover {
  border-color: #a0cfff; /* Biru muda saat hover */
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.poli-card.selected {
  border-color: #007bff; /* Biru primer saat dipilih */
  background-color: #f0f8ff; /* Latar biru sangat muda */
  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.1);
}

.poli-icon {
  font-size: 2.5rem; /* Ukuran icon emoji */
  margin-right: 1.25rem;
}

.poli-info {
  display: flex;
  flex-direction: column;
  flex: 1; /* Mengisi ruang yang tersedia */
  gap: 0.25rem;
}

.poli-name {
  font-size: 1.1rem;
  font-weight: 700;
  color: #222;
}

.poli-doctor {
  font-size: 0.9rem;
  color: #555;
}

.poli-queue-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #f4f7f6;
  border-radius: 8px;
  padding: 0.5rem 0.75rem;
}

.queue-label {
  font-size: 0.8rem;
  color: #666;
  font-weight: 500;
}

.queue-count {
  font-size: 1.25rem;
  font-weight: 700;
  color: #007bff;
}
</style>
