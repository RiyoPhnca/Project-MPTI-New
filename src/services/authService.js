import apiClient from './apiClient'; // Impor klien API kita

/**
 * Layanan untuk semua hal terkait autentikasi pengguna.
 */
export const authService = {

    /**
     * Mengirim data login ke backend.
     * @param {object} credentials - { email, password }
     * @returns {Promise<object>} Data respons (misal: { user, token })
     */
    login(credentials) {
        console.log('Mengirim data login:', credentials);
        // apiClient akan otomatis menggunakan baseURL
        // jadi ini akan memanggil: POST http://localhost:3000/api/v1/auth/login
        return apiClient.post('/auth/login', credentials)
            .then(response => response.data); // Kembalikan hanya datanya
    },

    /**
     * Mengirim data registrasi ke backend.
     * @param {object} userData - { name, email, password, phone }
     * @returns {Promise<object>} Data respons (misal: { message })
     */
    register(userData) {
        console.log('Mengirim data registrasi:', userData);
        // Memanggil: POST /auth/register
        return apiClient.post('/auth/register', userData)
            .then(response => response.data);
    },

    /**
     * (Opsional) Fungsi untuk mengambil data user saat ini
     * jika token masih valid (misal: saat refresh halaman).
     * @returns {Promise<object>} Data user
     */
    getCurrentUser() {
        // Memanggil: GET /auth/me
        // Header 'Authorization' akan otomatis ditambahkan oleh interceptor
        return apiClient.get('/auth/me')
            .then(response => response.data);
    }

    // Fungsi logout biasanya ditangani di sisi klien
    // (hapus token dari state/localStorage)
};
