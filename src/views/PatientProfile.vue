<template>
  <div class="patient-profile-page">
    <div class="page-header">
      <h1 class="page-title">Patient Profile</h1>
      <span class="patient-name-header">Patient: Alex Johnson</span>
    </div>

    <div class="profile-cards-grid">
      
      <div class="card patient-info-card">
        <div class="patient-avatar">
          <img src="@/assets/images/placeholder-avatar.jpg" alt="Patient Avatar" class="avatar-img" />
        </div>
        <div class="patient-details">
          <h3>Patient Alex Johnson</h3>
          <p>Sex: Male</p>
          <p>Age: 28</p>
          <p>Blood: A+</p>
        </div>
        <div class="patient-extra-details">
          <p>Last check-in: 2</p>
          <p>Dept: General</p>
          <p>Patient nr: RSK823D4F2</p>
        </div>
      </div>

      <div class="card appointment-history-card">
        <h3>Appointment history</h3>
        <div class="history-item">
          <i>🗓️</i>
          <span>Routine check-up</span>
          <span class="doctor-name">Dr. Emily Wang</span>
          <i class="arrow-right">❯</i>
        </div>
        <div class="history-item">
          <i>💉</i>
          <span>Vaccination record</span>
          <span class="doctor-name">Dr. John Dee</span>
          <i class="arrow-right">❯</i>
        </div>
      </div>

      <div class="card body-info-card">
        <h3>Body info</h3>
        <div class="info-group">
          <i>👨‍⚕️</i>
          <span>No allergies noted</span>
        </div>
        <div class="info-group">
          <i>❤️</i>
          <span>Heart rate: 72 bpm</span>
        </div>
        <div class="info-group">
          <i>🧪</i>
          <span>Cholesterol: normal</span>
        </div>
      </div>

      <div class="card health-metric-card">
        <i>😴</i>
        <span>Sleep</span>
        <strong>avg. 00:43 min</strong>
      </div>
      <div class="card health-metric-card">
        <i>🚶‍♂️</i>
        <span>Steps</span>
        <strong>avg. 1IEZEG</strong>
      </div>
      <div class="card health-metric-card">
        <i>⚖️</i>
        <span>Weight</span>
        <strong>70 kg</strong>
      </div>
      <div class="card health-metric-card">
        <i>🔥</i>
        <span>Burn</span>
        <strong>avg. 2,900 kcal</strong>
      </div>
      <div class="card health-metric-card">
        <i>🌸</i>
        <span>Cycle</span>
        <strong>occasional</strong>
      </div>

      <div class="card prescription-history-card">
        <h3>Prescription history</h3>
        <div class="history-item">
          <i>💊</i>
          <span>Atorvastatin 20mg</span>
          <span class="doctor-name">Prescribed bi-weekly</span>
          <i class="arrow-right">❯</i>
        </div>
        <div class="history-item">
          <i>🩹</i>
          <span>Ibuprofen</span>
          <span class="doctor-name">As needed</span>
          <i class="arrow-right">❯</i>
        </div>
      </div>

      <div class="card heart-rate-chart-card">
        <h3>Heart rate</h3>
        <div class="chart-placeholder">
          <img src="@/assets/images/heart-rate-chart.png" alt="Heart Rate Chart" class="chart-img"/>
        </div>
      </div>
      
    </div>
  </div>
</template>

<script setup>
// Anda bisa menambahkan script untuk mengambil data profil nyata di sini
// Contoh:
// import { ref, onMounted } from 'vue';
// import { useAuthStore } from '@/store/auth.store';
// const authStore = useAuthStore();
// const patientData = ref(null);
// onMounted(() => {
//   patientData.value = authStore.user; // Misalnya ambil dari user di store
// });
</script>

<style scoped>
.patient-profile-page {
  padding: 2rem;
  background-color: #eef1f5; /* Latar belakang abu-abu muda */
  min-height: calc(100vh - 65px - 64px); /* Menyesuaikan dengan header dan footer */
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.page-title {
  font-size: 1.8rem;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.patient-name-header {
  font-size: 1.2rem;
  font-weight: 600;
  color: #555;
}

.profile-cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

/* Styling Kartu Umum */
.card {
  background-color: #ffffff;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
}

/* Specific Card Layouts */
.patient-info-card {
  grid-column: span 2; /* Mencakup 2 kolom di layout grid */
  display: grid;
  grid-template-columns: auto 1fr auto; /* Avatar | Details | Extra Details */
  gap: 1.5rem;
  align-items: flex-start;
  padding: 1.5rem;
}

.patient-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid #0d6efd;
  flex-shrink: 0;
}
.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.patient-details h3 {
  margin-top: 0;
  margin-bottom: 0.75rem;
  font-size: 1.5rem;
  font-weight: 700;
  color: #333;
}
.patient-details p, .patient-extra-details p {
  margin: 0.25rem 0;
  font-size: 0.95rem;
  color: #555;
}

.patient-extra-details {
  text-align: right;
}

/* History Cards */
.appointment-history-card, .prescription-history-card {
  grid-column: span 2; /* Mencakup 2 kolom */
}
.history-item {
  display: flex;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid #eee;
}
.history-item:last-child {
  border-bottom: none;
}
.history-item i {
  font-size: 1.2rem;
  margin-right: 0.75rem;
  color: #0d6efd;
  font-style: normal;
}
.history-item span {
  flex-grow: 1;
  font-weight: 500;
  color: #333;
}
.history-item .doctor-name {
  flex-grow: 0;
  font-size: 0.85rem;
  color: #777;
  margin-right: 1rem;
}
.arrow-right {
  font-weight: 700;
  color: #ccc;
  font-size: 0.9rem;
}

/* Body Info Card */
.body-info-card {
  grid-column: span 1;
}
.info-group {
  display: flex;
  align-items: center;
  margin-bottom: 0.75rem;
}
.info-group i {
  font-size: 1.5rem;
  margin-right: 0.75rem;
  color: #0d6efd;
  font-style: normal;
}
.info-group span {
  font-weight: 500;
  color: #333;
}


/* Health Metric Cards (Small) */
.health-metric-card {
  text-align: center;
  padding: 1rem;
  gap: 0.5rem;
}
.health-metric-card i {
  font-size: 2rem;
  color: #0d6efd;
  margin-bottom: 0.5rem;
  font-style: normal;
}
.health-metric-card span {
  font-size: 0.9rem;
  color: #555;
}
.health-metric-card strong {
  font-size: 1.2rem;
  color: #333;
  margin-top: 0.25rem;
}

/* Heart Rate Chart Card */
.heart-rate-chart-card {
  grid-column: span 2; /* Mencakup 2 kolom */
}
.chart-placeholder {
  min-height: 150px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.chart-img {
  max-width: 100%;
  height: auto;
}

/* Responsif */
@media (max-width: 768px) {
  .profile-cards-grid {
    grid-template-columns: 1fr;
  }
  .patient-info-card, .appointment-history-card, 
  .prescription-history-card, .heart-rate-chart-card {
    grid-column: span 1;
    grid-template-columns: 1fr; /* Stack on small screens */
    text-align: center;
  }
  .patient-details, .patient-extra-details {
    text-align: center;
  }
  .patient-avatar {
    margin: 0 auto 1rem auto;
  }
}
</style>
