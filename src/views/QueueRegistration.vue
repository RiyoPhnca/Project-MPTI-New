<template>
  <div class="page-container">
    <div class="content-card">
      <h1 class="page-title">Pendaftaran Antrean Online</h1>
      <p class="page-subtitle">
        Silakan pilih Poli yang ingin Anda tuju untuk mendapatkan nomor antrean.
      </p>
      
      <!-- Alert Error/Success -->
      <div v-if="errorMessage" class="error-alert">{{ errorMessage }}</div>
      
      <!-- 1. Pilihan Poli -->
      <div class="form-section">
        <label class="form-label">Pilih Poli Tujuan:</label>
        <!-- Menggunakan komponen PoliSelector -->
        <PoliSelector 
          v-model="selectedPoli"
          :poli-list="queueStore.poliList"
          :is-loading="queueStore.isLoading"
        />
      </div>

      <!-- 2. Tombol Aksi -->
      <div class="action-section">
        <PrimaryButton 
          @click="handleRegisterQueue" 
          :disabled="!selectedPoli || isLoading"
          size="large"
        >
          {{ isLoading ? 'Memproses...' : 'Dapatkan Nomor Antrean' }}
        </PrimaryButton>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useQueueStore } from '@/store/queue.store';
import PoliSelector from '@/components/queue/PoliSelector.vue';
import PrimaryButton from '@/components/common/PrimaryButton.vue';

const router = useRouter();
const queueStore = useQueueStore();

const selectedPoli = ref('');
const isLoading = ref(false);
const errorMessage = ref('');

// Ambil daftar poli saat halaman dimuat
onMounted(() => {
  queueStore.fetchPoliList();
});

const handleRegisterQueue = async () => {
  if (!selectedPoli.value) {
    errorMessage.value = 'Silakan pilih poli terlebih dahulu.';
    return;
  }
  
  isLoading.value = true;
  errorMessage.value = '';
  
  try {
    // Panggil action di store untuk mendaftar antrean
    await queueStore.registerForQueue(selectedPoli.value);
    
    // Jika berhasil, arahkan ke halaman "Antrean Saya"
    router.push({ name: 'MyQueue' });

  } catch (error) {
    errorMessage.value = error.response?.data?.message || 'Gagal mendaftar antrean. Coba lagi.';
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
.page-container {
  max-width: 800px;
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

.form-section {
  margin-bottom: 2rem;
}
.form-label {
  display: block;
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.action-section {
  text-align: center;
  margin-top: 2rem;
}

.error-alert {
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  text-align: left;
}
</style>

