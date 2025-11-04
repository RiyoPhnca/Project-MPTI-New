<template>
  <footer class="app-footer">
    <div class="footer-container">
      <p class="copyright">
        &copy; {{ new Date().getFullYear() }} RiHa (AntRi SeHat). All rights reserved.
      </p>
      <nav class="footer-links">
        <a href="#">Kebijakan Privasi</a>
        <a href="#">Syarat & Ketentuan</a>
        <a href="#">Hubungi Kami</a>
      </nav>
    </div>
  </footer>
</template>

<script setup>
// Komponen ini tidak memiliki logic khusus
</script>

<style scoped>
.app-footer {
  /*
    Catatan: 'margin-top: auto;' akan mendorong footer ke bawah
    jika Anda menerapkannya di layout utama (App.vue).
    Di sini kita hanya mengatur style internalnya.
  */
  background-color: #333; /* Latar belakang gelap */
  color: #ccc;
  padding: 1.5rem 2rem;
  margin-top: 2rem; /* Beri jarak dari konten di atasnya */
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.copyright {
  margin: 0;
  font-size: 0.9rem;
  text-align: center;
}

.footer-links {
  display: flex;
  gap: 1.5rem;
}

.footer-links a {
  color: #ffffff;
  text-decoration: none;
  font-size: 0.9rem;
  transition: text-decoration 0.3s ease;
}

.footer-links a:hover {
  text-decoration: underline;
}

/* Tampilan mobile */
@media (min-width: 768px) {
  .footer-container {
    flex-direction: row;
    justify-content: space-between;
  }
}
</style>
