<template>
  <div class="page-container">
    <div class="content-card">
      <h1 class="page-title">Antrean Saya</h1>
      
      <!-- Tampilkan Loading Spinner -->
      <div v-if="queueStore.isLoading" class="loading-container">
        <LoadingSpinner />
        <p>Memuat data antrean Anda...</p>
      </div>

      <!-- Tampilkan Kartu Antrean jika ada -->
      <div v-else-if="queueStore.myQueue" class="queue-card-wrapper">
        <p class="page-subtitle">Ini adalah status antrean Anda saat ini.</p>
        <QueueCard :queue-data="queueStore.myQueue" />
      </div>

      <!-- Tampilkan pesan jika tidak ada antrean -->
      <div v-else class="no-queue-found">
        <p class="page-subtitle">Anda tidak memiliki nomor antrean aktif saat ini.</p>
        <PrimaryButton @click="goToRegistration" size="large">
          Daftar Antrean Baru
        </PrimaryButton>
      </div>

    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useQueueStore } from '@/store/queue.store';
import QueueCard from '@/components/queue/QueueCard.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import PrimaryButton from '@/components/common/PrimaryButton.vue';

const router = useRouter();
const queueStore = useQueueStore();

// Ambil data antrean saat halaman dimuat
onMounted(() => {
  queueStore.fetchMyCurrentQueue();
});

const goToRegistration = () => {
  router.push({ name: 'QueueRegistration' });
};
</script>

<style scoped>
.page-container {
  max-width: 600px; /* Lebih kecil untuk fokus ke kartu */
  margin: 2rem auto;
  padding: 2rem;
}
.content-card {
  background: #ffffff;
  padding: 2.5rem;
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  text-align: center;
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1rem;
}
.page-subtitle {
  font-size: 1.1rem;
  color: #666;
  margin-top: -0.5rem;
  margin-bottom: 2rem;
}

.loading-container {
  padding: 2rem;
  text-align: center;
  color: #555;
}
.loading-container p {
  margin-top: 1rem;
  font-size: 1.1rem;
}

.queue-card-wrapper {
  width: 100%;
}

.no-queue-found {
  padding: 1rem;
}
</style>

