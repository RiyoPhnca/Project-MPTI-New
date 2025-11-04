<template>
  <div class="schedule-container">
    <h3 class="schedule-title">Jadwal Dokter</h3>
    
    <!-- Tampilkan pesan jika list kosong -->
    <div v-if="!scheduleList || scheduleList.length === 0" class="empty-state">
      <p>Jadwal dokter untuk rumah sakit ini belum tersedia.</p>
    </div>

    <!-- Tampilkan list jika ada data -->
    <ul v-else class="doctor-list">
      <li 
        v-for="doctor in scheduleList" 
        :key="doctor.id" 
        class="doctor-item"
      >
        <div class="doctor-avatar">
          <!-- Ganti dengan <img> jika ada foto dokter -->
          <span class="avatar-emoji">{{ doctor.gender === 'female' ? '👩‍⚕️' : '👨‍⚕️' }}</span>
        </div>
        
        <div class="doctor-info">
          <span class="doctor-name">{{ doctor.name }}</span>
          <span class="doctor-specialty">{{ doctor.specialty }}</span>
        </div>

        <div class="schedule-details">
          <!-- Loop melalui jadwal harian dokter -->
          <span 
            v-for="schedule in doctor.schedules" 
            :key="schedule.day" 
            class="schedule-time"
          >
            <strong>{{ schedule.day }}:</strong> {{ schedule.time }}
          </span>
        </div>
        
        <button class="action-button">
          Chat Sekarang
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup>
// Komponen ini menerima daftar jadwal dokter
defineProps({
  scheduleList: {
    type: Array,
    required: true,
    // Contoh isi scheduleList:
    // [
    //   { 
    //     id: 'd1', 
    //     name: 'Dr. Renata', 
    //     specialty: 'Spesialis Paru-paru', 
    //     gender: 'female',
    //     schedules: [
    //       { day: 'Senin', time: '08:00 - 12:00' },
    //       { day: 'Rabu', time: '13:00 - 16:00' }
    //     ]
    //   },
    //   { 
    //     id: 'd2', 
    //     name: 'Dr. Reza', 
    //     specialty: 'Spesialis Jantung', 
    //     gender: 'male',
    //     schedules: [
    //       { day: 'Selasa', time: '09:00 - 11:00' },
    //       { day: 'Kamis', time: '10:00 - 14:00' }
    //     ]
    //   }
    // ]
  }
})

// Definisikan event (jika diperlukan)
// defineEmits(['chat-doctor'])
</script>

<style scoped>
.schedule-container {
  width: 100%;
  background: #f9f9f9;
  border-radius: 12px;
  border: 1px solid #e0e0e0;
  padding: 1.5rem;
}

.schedule-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #333;
  margin-top: 0;
  margin-bottom: 1.5rem;
  border-bottom: 2px solid #007bff;
  padding-bottom: 0.5rem;
  display: inline-block;
}

.empty-state {
  text-align: center;
  color: #666;
  padding: 2rem 0;
}

.doctor-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.doctor-item {
  display: flex;
  flex-direction: column; /* Tampilan mobile */
  align-items: center;
  text-align: center;
  background: #ffffff;
  border-radius: 10px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  gap: 1rem;
}

.doctor-avatar {
  font-size: 3rem;
  line-height: 1;
}

.doctor-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.doctor-name {
  font-size: 1.15rem;
  font-weight: 700;
  color: #222;
}

.doctor-specialty {
  font-size: 0.95rem;
  color: #007bff;
  font-weight: 500;
}

.schedule-details {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  color: #555;
  font-size: 0.9rem;
}

.schedule-time strong {
  color: #333;
}

.action-button {
  width: 100%;
  padding: 0.65rem 1rem;
  border: none;
  border-radius: 8px;
  background-color: #28a745; /* Hijau (Chat) */
  color: white;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.action-button:hover {
  background-color: #218838;
}

/* Tampilan Desktop */
@media (min-width: 768px) {
  .doctor-item {
    flex-direction: row; /* Tampilan menyamping */
    text-align: left;
    align-items: center;
    gap: 1.5rem;
  }
  
  .doctor-info {
    flex: 1; /* Ambil sisa ruang */
  }

  .schedule-details {
    flex-basis: 180px; /* Lebar area jadwal */
    align-items: flex-start;
  }

  .action-button {
    width: auto; /* Lebar tombol secukupnya */
    flex-basis: 140px; /* Lebar area tombol */
  }
}
</style>
