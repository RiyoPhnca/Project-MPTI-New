<template>
  <div class="hospital-card">
    <!-- Bagian Kiri: Ikon atau Gambar RS -->
    <div class="card-icon">
      <!-- Ganti dengan <img> jika Anda punya gambar RS -->
      <span class="icon-emoji">🏥</span>
    </div>

    <!-- Bagian Tengah: Info Utama -->
    <div class="card-content">
      <h3 class="hospital-name">{{ hospitalData.name }}</h3>
      <p class="hospital-address">{{ hospitalData.address }}</p>
      
      <!-- Tag untuk ketersediaan (dari PDF) -->
      <div class="availability-tag" :class="availabilityClass">
        {{ hospitalData.availabilityInfo }}
      </div>
    </div>

    <!-- Bagian Kanan: Tombol Aksi -->
    <div class="card-actions">
      <a :href="telLink" class="action-button phone-button">
        Telepon
      </a>
      <a :href="mapLink" target="_blank" rel="noopener noreferrer" class="action-button map-button">
        Peta
      </a>
      <!-- Tombol ini akan mem-emit event ke parent view -->
      <button @click="$emit('view-schedule', hospitalData.id)" class="action-button schedule-button">
        Lihat Jadwal
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

// Komponen ini menerima data RS sebagai prop
const props = defineProps({
  hospitalData: {
    type: Object,
    required: true,
    // Contoh isi hospitalData:
    // {
    //   id: 'rs01',
    //   name: 'Primaya Hospital Sukabumi',
    //   address: 'Jl. R.A. Kosasih No.45, Sukaraja...',
    //   phone: '02666250905',
    //   availabilityInfo: 'Tersedia 7 bed kosong IGD',
    //   bedCount: 7 
    // }
  }
})

// Mendefinisikan event yang akan di-emit
defineEmits(['view-schedule'])

// Membuat link telepon yang valid
const telLink = computed(() => {
  // Asumsi nomor disimpan sebagai '0266...'
  // Ubah ke format internasional '+62'
  if (!props.hospitalData.phone) return '#'
  const phone = props.hospitalData.phone
  if (phone.startsWith('0')) {
    return `tel:+62${phone.substring(1)}`
  }
  return `tel:${phone}`
})

// Membuat link Google Maps
const mapLink = computed(() => {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(props.hospitalData.name + ', ' + props.hospitalData.address)}`
})

// Memberi style pada tag ketersediaan
const availabilityClass = computed(() => {
  // 'bedCount' adalah properti opsional untuk styling
  if (props.hospitalData.bedCount > 5) return 'high'
  if (props.hospitalData.bedCount > 0) return 'low'
  return 'none'
})
</script>

<style scoped>
.hospital-card {
  display: flex;
  flex-direction: column; /* Tampilan mobile dulu */
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.07);
  border: 1px solid #e0e0e0;
  padding: 1.5rem;
  gap: 1.5rem;
  transition: all 0.3s ease;
}

.hospital-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
}

.card-icon {
  display: none; /* Sembunyikan di mobile */
}

.card-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.hospital-name {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #222;
}

.hospital-address {
  margin: 0;
  font-size: 0.95rem;
  color: #555;
  line-height: 1.4;
}

.availability-tag {
  align-self: flex-start; /* Agar tidak full-width */
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.3rem 0.75rem;
  border-radius: 20px;
  margin-top: 0.5rem;
}

/* Warna tag ketersediaan */
.availability-tag.high {
  background-color: #e6f7ec; /* Latar Hijau muda */
  color: #0d6b33;
}
.availability-tag.low {
  background-color: #fff8e6; /* Latar Kuning muda */
  color: #b37400;
}
.availability-tag.none {
  background-color: #fdebee; /* Latar Merah muda */
  color: #c93035;
}

.card-actions {
  display: flex;
  flex-direction: column; /* Tombol menumpuk di mobile */
  gap: 0.75rem;
}

.action-button {
  text-decoration: none;
  display: block;
  text-align: center;
  padding: 0.65rem 1rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid #ccc;
}

.phone-button {
  background-color: #e6f7ec;
  color: #0d6b33;
  border-color: #a3e9be;
}
.phone-button:hover {
  background-color: #d1f0dd;
}

.map-button {
  background-color: #f0f8ff;
  color: #0056b3;
  border-color: #b3d7ff;
}
.map-button:hover {
  background-color: #d6eaff;
}

.schedule-button {
  background-color: #007bff;
  color: white;
  border-color: #007bff;
}
.schedule-button:hover {
  background-color: #0056b3;
}

/* Tampilan Desktop */
@media (min-width: 768px) {
  .hospital-card {
    flex-direction: row; /* Tampilan menyamping */
    align-items: center;
  }
  
  .card-icon {
    display: block;
    font-size: 3rem;
  }

  .card-actions {
    flex-direction: column; /* Tetap menumpuk di kanan */
    flex-basis: 120px; /* Lebar area tombol */
  }
}
</style>
