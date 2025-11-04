<template>
  <div class="not-found-page">
    <div class="content">
      <h1 class="error-code">404</h1>
      <h2 class="error-title">Halaman Tidak Ditemukan</h2>
      <p class="error-message">
        Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan.
      </p>
      <PrimaryButton @click="goHome" size="large">
        Kembali ke Halaman Utama
      </PrimaryButton>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
// Asumsi PrimaryButton ada di components/common
import PrimaryButton from '@/components/common/PrimaryButton.vue'; 

const router = useRouter();

const goHome = () => {
  // Mengarahkan pengguna kembali ke halaman Home
  router.push({ name: 'Home' });
};
</script>

<style scoped>
.not-found-page {
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  min-height: 100vh;
  /* Halaman 404 tidak menggunakan background ilustrasi,
     tapi background polos agar fokus ke pesan error */
  background-color: #f8f9fa;
  padding: 2rem;
  width: 100%;
  box-sizing: border-box;
}

.content {
  max-width: 500px;
}

.error-code {
  font-size: 8rem;
  font-weight: 700;
  color: #007bff; /* Warna biru primer */
  margin: 0;
  line-height: 1;
}

.error-title {
  font-size: 2.5rem;
  font-weight: 600;
  color: #333;
  margin: 1rem 0;
}

.error-message {
  font-size: 1.15rem;
  color: #666;
  margin-bottom: 2.5rem;
}
</style>

