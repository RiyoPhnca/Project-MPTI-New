<template>
  <footer class="app-footer">
    <div class="footer-container">
      <div class="footer-column">
        <h4>Contact Us</h4>
        <p>Phone: +123 456 7890</p>
        <p>Email: contact@riha.com</p>
      </div>
      
      <div class="footer-column links">
        <h4>Quick Links</h4>
        <nav class="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Help & Support</a>
        </nav>
      </div>
    </div>
    <div class="footer-bottom">
      <p class="copyright">
        &copy; {{ new Date().getFullYear() }} RiHa (AntRi SeHat). All rights reserved.
      </p>
    </div>
  </footer>
</template>

<script setup>
// Komponen ini tidak memiliki logic khusus
</script>

<style scoped>
.app-footer {
  background-color: #0d47a1; /* Biru tua */
  color: #ffffff;
  padding: 2.5rem 2rem 1.5rem 2rem;
  margin-top: 2rem; /* Beri jarak dari konten di atasnya */
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.footer-column h4 {
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 1rem;
  border-bottom: 2px solid #1976d2;
  padding-bottom: 0.5rem;
  display: inline-block;
}
.footer-column p {
  margin: 0.5rem 0;
  font-size: 0.95rem;
  color: #e0e0e0;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.footer-links a {
  color: #ffffff;
  text-decoration: none;
  font-size: 0.95rem;
  transition: all 0.3s ease;
}

.footer-links a:hover {
  text-decoration: underline;
  padding-left: 5px;
}

.footer-bottom {
  max-width: 1200px;
  margin: 2rem auto 0 auto;
  padding-top: 1.5rem;
  border-top: 1px solid #1976d2;
  text-align: center;
}

.copyright {
  margin: 0;
  font-size: 0.9rem;
  color: #e0e0e0;
}

/* Tampilan Desktop */
@media (min-width: 768px) {
  .footer-container {
    flex-direction: row;
    justify-content: space-between;
  }
  .footer-column.links {
    text-align: left; /* Teks rata kiri di desktop */
  }
}
</style>
