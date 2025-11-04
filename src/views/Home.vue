<template>
  <div class="home-page">
    <!-- 1. Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">
          Antrean Sehat, Cepat, dan Mudah dengan <span class="brand-name">RiHa</span>
        </h1>
        <p class="hero-subtitle">
          Daftar antrean puskesmas atau rumah sakit dari mana saja.
          Dapatkan estimasi waktu dan pantau sisa antrean secara real-time.
        </p>
        <div class="hero-actions">
          <!-- Tombol ini akan dicek oleh logic -->
          <PrimaryButton @click="handleQueueClick" size="large">
            Daftar Antrean Sekarang
          </PrimaryButton>
          <RouterLink to="/asisten-rujukan" class="secondary-button">
            Cek Asisten Rujukan
          </RouterLink>
        </div>
      </div>
      <div class="hero-image">
        <!-- Menggunakan ilustrasi yang Anda berikan -->
        <img src="@/assets/images/illustration-RiHa.png" alt="Ilustrasi Dokter dan Pasien" />
      </div>
    </section>

    <!-- 2. Fitur Section -->
    <section class="features-section">
      <h2 class="section-title">Fitur Unggulan Kami</h2>
      <div class="features-grid">
        <div class="feature-card">
          <i class="feature-icon">📱</i> <!-- Ganti dengan ikon SVG -->
          <h3>Antrean Online</h3>
          <p>Ambil nomor antrean poli kapan saja dan di mana saja lewat ponsel Anda.</p>
        </div>
        <div class="feature-card">
          <i class="feature-icon">⏱️</i>
          <h3>Estimasi Real-time</h3>
          <p>Pantau sisa antrean dan dapatkan estimasi waktu tunggu yang akurat.</p>
        </div>
        <div class="feature-card">
          <i class="feature-icon">🏥</i>
          <h3>Asisten Rujukan</h3>
          <p>Dapatkan rekomendasi rumah sakit rujukan terdekat lengkap dengan jadwal dokter.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/store/auth.store';
import PrimaryButton from '@/components/common/PrimaryButton.vue';

const router = useRouter();
const authStore = useAuthStore();

const handleQueueClick = () => {
  if (authStore.isAuthenticated) {
    // Jika sudah login, arahkan ke pendaftaran antrean
    router.push({ name: 'QueueRegistration' });
  } else {
    // Jika belum login, arahkan ke halaman Login
    router.push({ name: 'Login' });
  }
};
</script>

<style scoped>
.home-page {
  width: 100%;
}

/* Hero Section */
.hero-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4rem 2rem;
  background-color: #f8f9fa; /* Latar belakang hero yang lembut */
  max-width: 1200px;
  margin: 2rem auto;
  border-radius: 16px;
}

.hero-content {
  flex: 1;
  padding-right: 2rem;
}

.hero-title {
  font-size: 2.8rem;
  font-weight: 700;
  color: #333;
  line-height: 1.3;
}
.brand-name {
  color: #007bff; /* Biru primer */
}

.hero-subtitle {
  font-size: 1.15rem;
  color: #555;
  margin: 1.5rem 0;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.secondary-button {
  padding: 0.8rem 1.5rem;
  font-weight: 600;
  color: #007bff;
  background-color: transparent;
  border: 2px solid #007bff;
  border-radius: 8px;
  text-decoration: none;
  transition: all 0.3s ease;
}
.secondary-button:hover {
  background-color: #e6f2ff;
}

.hero-image {
  flex: 1;
  max-width: 500px;
}
.hero-image img {
  width: 100%;
  border-radius: 16px;
}

/* Features Section */
.features-section {
  max-width: 1200px;
  margin: 4rem auto;
  padding: 2rem;
  text-align: center;
}

.section-title {
  font-size: 2.2rem;
  font-weight: 700;
  margin-bottom: 3rem;
  color: #333;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.feature-card {
  background: #ffffff;
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.07);
}
.feature-icon {
  font-size: 2.5rem;
}
.feature-card h3 {
  font-size: 1.4rem;
  font-weight: 600;
  margin: 1rem 0;
}
.feature-card p {
  font-size: 1rem;
  color: #666;
}

/* Responsive */
@media (max-width: 992px) {
  .hero-section {
    flex-direction: column-reverse;
    text-align: center;
  }
  .hero-content {
    padding-right: 0;
  }
  .hero-actions {
    justify-content: center;
  }
  .features-grid {
    grid-template-columns: 1fr;
  }
}
</style>

