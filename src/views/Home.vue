<template>
  <div class="home-page">
    <section class="welcome-section">
      <h1 class="welcome-title">Welcome to RiHa</h1>
      <p class="welcome-subtitle">
        Your gateway to efficient and smart healthcare services.
      </p>
    </section>

    <section class="features-section">
      <div class="features-grid">
        
        <div class="feature-card">
          <h3>Online Queue Registration</h3>
          <p>Register for appointments and avoid long waiting times with our streamlined queue registration.</p>
          <RouterLink to="/daftar-antrean" class="feature-button">
            Register Now
          </RouterLink>
        </div>
        
        <div class="feature-card">
          <h3>Real-time Patient Tracking</h3>
          <p>Track your healthcare journey in real-time with our advanced tracking system.</p>
          <RouterLink to="/antrean-saya" class="feature-button">
            Track Now
          </RouterLink>
        </div>
        
        <div class="feature-card">
          <h3>Smart Hospital Referrals</h3>
          <p>Receive tailored referrals to the best specialists and hospitals based on your needs.</p>
          <RouterLink to="/asisten-rujukan" class="feature-button">
            Refer Now
          </RouterLink>
        </div>

      </div>
    </section>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
// Tidak perlu logic auth di sini, router guard (router/index.js) akan menanganinya
</script>

<style scoped>
.home-page {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  background-color: #ffffff;
  flex-grow: 1; /* Memastikan mengisi ruang ke footer */
}

/* Welcome Section */
.welcome-section {
  text-align: left;
  padding: 2rem 0;
  margin-bottom: 2rem;
}

.welcome-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #333;
}

.welcome-subtitle {
  font-size: 1.15rem;
  color: #555;
  margin-top: 0.5rem;
}

/* Features Section */
.features-section {
  width: 100%;
}

.features-grid {
  display: grid;
  grid-template-columns: 1fr; /* 1 kolom di mobile */
  gap: 1.5rem;
}

/* 3 kolom di layar lebih besar */
@media (min-width: 768px) {
  .features-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.feature-card {
  background: #f8f9fa; /* Latar abu-abu muda */
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #e0e0e0;
  display: flex;
  flex-direction: column;
}

.feature-card h3 {
  font-size: 1.4rem;
  font-weight: 600;
  margin-top: 0;
  margin-bottom: 1rem;
  color: #222;
}
.feature-card p {
  font-size: 1rem;
  color: #666;
  line-height: 1.5;
  flex-grow: 1; /* Mendorong tombol ke bawah */
  margin-bottom: 1.5rem;
}

.feature-button {
  display: inline-block;
  text-align: center;
  text-decoration: none;
  padding: 0.75rem 1.5rem;
  font-weight: 600;
  color: #ffffff;
  background-color: #0d6efd;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  align-self: flex-start; /* Tombol rata kiri */
}
.feature-button:hover {
  background-color: #0b5ed7;
}
</style>
