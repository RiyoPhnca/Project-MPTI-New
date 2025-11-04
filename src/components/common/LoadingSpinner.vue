<template>
  <div class="spinner-container">
    <div class="spinner"></div>
    <p v-if="text">{{ text }}</p>
  </div>
</template>

<script setup>
// Opsional, kita bisa tambahkan teks di bawah spinner
defineProps({
  text: {
    type: String,
    default: 'Memuat...'
  }
})
</script>

<style scoped>
.spinner-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  gap: 1rem;
  color: #555;
  font-weight: 600;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3; /* Lingkaran abu-abu muda */
  border-top: 4px solid #007bff; /* Biru primer */
  border-radius: 50%;
  animation: spin 1s linear infinite; /* Animasi putar */
}

/* Animasi keyframes untuk berputar */
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>
