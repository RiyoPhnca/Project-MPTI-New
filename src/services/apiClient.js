import axios from 'axios';
import { useAuthStore } from '../store/auth.store';

// --- Konfigurasi Dasar ---
const API_BASE_URL = 'http://localhost:3000/api/v1'; // Pastikan ini benar

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// --- Interceptor (Middleware untuk API) ---

// Interceptor ini berjalan SEBELUM setiap request dikirim
apiClient.interceptors.request.use(
    (config) => {
        // Panggil store DI DALAM interceptor
        const authStore = useAuthStore();
        const token = authStore.token; // Ambil token asli dari Pinia

        // Hapus simulasi "const token = null;"

        if (token) {
            // Jika ada token, tambahkan ke header
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        // Lakukan sesuatu jika ada error konfigurasi request
        return Promise.reject(error);
    }
);

// Interceptor ini berjalan SETELAH setiap response diterima
apiClient.interceptors.response.use(
    (response) => {
        // Jika response sukses (status 2xx), langsung kembalikan datanya
        return response;
    },
    (error) => {
        // Tangani error di sini
        if (error.response && error.response.status === 401) {
            // KASUS: Error 401 (Unauthorized)
            // Token tidak valid atau kadaluarsa.

            // Panggil store DI DALAM interceptor
            const authStore = useAuthStore();
            authStore.logout(); // Panggil aksi logout dari Pinia

            // Redirect ke halaman login
            // (window.location.href lebih 'keras' daripada router.push
            // dan cocok untuk kasus 401)
            window.location.href = '/login';
            console.error('Unauthorized (401)! Logging out...');
        }

        // Kembalikan error agar bisa ditangani juga oleh komponen yang memanggil
        return Promise.reject(error);
    }
);

// Ekspor instance apiClient yang sudah dikonfigurasi
export default apiClient;

