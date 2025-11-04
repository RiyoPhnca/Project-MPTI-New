import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path' // Impor modul 'path' dari Node.js

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        vue(),
    ],
    resolve: {
        alias: {
            // Baris ini SANGAT PENTING.
            // Ini memberitahu Vite bahwa '@/' adalah singkatan (alias)
            // untuk 'src/'. Tanpa ini, semua impor seperti
            // 'import Home from "@/views/Home.vue"' akan gagal.
            '@': path.resolve(__dirname, './src'),
        }
    },
    server: {
        // Opsional: Tentukan port yang akan digunakan
        // (default-nya 5173 jika 3000 terpakai)
        port: 5173,
        open: true // Otomatis buka browser saat 'npm run dev'
    }
})
