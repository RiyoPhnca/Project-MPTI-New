<template>
  <!-- 
    App.vue adalah komponen "induk" dari segalanya.
    Komponen <RouterView> adalah tempat di mana halaman Anda 
    (seperti Login.vue, Home.vue, dll.) akan ditampilkan.
  -->

  <!-- 
    Kita bisa menambahkan Header dan Footer di sini,
    dan menggunakan v-if untuk menyembunyikannya di halaman tertentu
    (seperti halaman login).
  -->
  
  <!-- <AppHeader v-if="!$route.meta.hideLayout" /> -->

  <main class="app-main-content">
    <!-- RouterView akan secara dinamis merender komponen
         yang sesuai dengan URL saat ini (misal: Login.vue) -->
    <RouterView />
  </main>

  <!-- <AppFooter v-if="!$route.meta.hideLayout" /> -->

</template>

<script>
// Impor RouterView untuk mengaktifkan routing
import { RouterView } from 'vue-router'

// Anda bisa mengimpor komponen layout umum di sini
// import AppHeader from '@/components/common/AppHeader.vue'
// import AppFooter from '@/components/common/AppFooter.vue'

export default {
  name: 'App',
  components: {
    RouterView,
    // AppHeader,
    // AppFooter
  }
}
</script>

<style>
/* Style di sini (tanpa 'scoped') berlaku secara global
  ke seluruh aplikasi Anda.
*/

/* Reset dasar untuk browser */
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: #f4f7f6; /* Latar belakang abu-abu muda */
}

/* Membuat layout aplikasi memenuhi seluruh layar */
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* Mengatur agar konten utama (main) mengisi sisa ruang */
.app-main-content {
  flex: 1; /* Ini penting agar footer (jika ada) menempel di bawah */
  display: flex;
  flex-direction: column;
}
</style>
