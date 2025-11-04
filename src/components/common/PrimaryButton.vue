<template>
  <button 
    class="primary-button" 
    :type="type" 
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <!-- Slot ini untuk teks di dalam tombol -->
    <slot></slot>
  </button>
</template>

<script setup>
// Kita definisikan props yang bisa diterima komponen ini
defineProps({
  type: {
    type: String,
    default: 'button', // Tipe default tombol
  },
  disabled: {
    type: Boolean,
    default: false, // Default tidak disabled
  }
})

// Kita definisikan event yang bisa di-emit
defineEmits(['click'])
</script>

<style scoped>
.primary-button {
  width: 100%;
  padding: 0.85rem;
  border: none;
  border-radius: 8px;
  background-color: #007bff; /* Biru primer */
  color: white;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.primary-button:hover {
  background-color: #0056b3; /* Biru lebih gelap saat hover */
}

.primary-button:active {
  transform: scale(0.98); /* Efek klik */
}

.primary-button:disabled {
  background-color: #c0c0c0; /* Abu-abu saat disabled */
  color: #666;
  cursor: not-allowed;
}

.primary-button:disabled:hover {
  background-color: #c0c0c0; /* Tetap abu-abu */
}
</style>
