/**
 * main.js
 *
 * Ini adalah file JavaScript utama yang pertama kali dijalankan.
 * Tugasnya adalah mengimpor Vue, komponen App.vue utama,
 * router (untuk navigasi), dan state management (Pinia).
 * Kemudian, ia me-mount (memasang) aplikasi ke 'index.html'.
 */

import { createApp } from 'vue'
import { createPinia } from 'pinia' // Menggunakan Pinia untuk state management

// Impor App.vue dari 'src/App.vue' (lokasi yang benar)
import App from './App.vue'
// Impor router dari 'src/router/index.js' (lokasi yang benar)
import router from './router'

// Mengimpor file CSS global (jika Anda punya)
// import './assets/styles/main.css'

// 1. Buat instance aplikasi Vue
const app = createApp(App)

// 2. Buat instance Pinia (state management)
const pinia = createPinia()

// 3. Beri tahu Vue untuk menggunakan plugin
app.use(pinia)  // Gunakan Pinia
app.use(router) // Gunakan Router

// 4. Mount (pasang) aplikasi ke elemen #app di public/index.html
app.mount('#app')
