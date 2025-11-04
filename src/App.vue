<template>
  <AppHeader v-if="!$route.meta.hideLayout && !$route.meta.isAdmin" />

  <main class="app-main-content">
    <RouterView />
  </main>

  <AppFooter v-if="!$route.meta.hideLayout && !$route.meta.isAdmin" />

</template>

<script>
// Impor RouterView untuk mengaktifkan routing
import { RouterView } from 'vue-router'

// Impor komponen layout umum
import AppHeader from '@/components/common/AppHeader.vue'
import AppFooter from '@/components/common/AppFooter.vue'

export default {
  name: 'App',
  components: {
    RouterView,
    AppHeader,
    AppFooter
  }
}
</script>

<style scoped>
/* * Style 'scoped' ini hanya berlaku untuk App.vue.
 * Style global ada di src/assets/styles/main.css
 */

/* Membuat layout aplikasi memenuhi seluruh layar */
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* Mengatur agar konten utama (main) mengisi sisa ruang */
.app-main-content {
  flex: 1; /* Ini penting agar footer menempel di bawah */
  display: flex;
  flex-direction: column;
  width: 100%;
}
</style>
