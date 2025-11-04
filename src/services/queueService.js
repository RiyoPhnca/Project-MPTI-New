import apiClient from './apiClient';

/**
 * Layanan untuk semua hal terkait antrean.
 * Semua fungsi di sini memerlukan login (token).
 */
export const queueService = {

    /**
     * Mengambil daftar Poli yang tersedia hari ini.
     * @returns {Promise<Array<object>>} Array dari objek Poli
     */
    getPoliList() {
        // Memanggil: GET /queue/poli
        // Header 'Authorization' akan otomatis ditambahkan
        return apiClient.get('/queue/poli')
            .then(response => response.data);
    },

    /**
     * Mendaftarkan pengguna ke antrean poli tertentu.
     * @param {string} poliId - ID dari poli yang dipilih
     * @returns {Promise<object>} Data antrean baru (misal: { queueNumber, ... })
     */
    registerForQueue(poliId) {
        // Memanggil: POST /queue/register
        return apiClient.post('/queue/register', { poliId })
            .then(response => response.data);
    },

    /**
     * Mengambil status antrean pengguna saat ini.
     * @returns {Promise<object>} Data antrean aktif pengguna
     */
    getMyCurrentQueue() {
        // Memanggil: GET /queue/my-status
        return apiClient.get('/queue/my-status')
            .then(response => response.data);
    },

    /**
     * Membatalkan antrean pengguna yang sedang aktif.
     * @returns {Promise<object>} Pesan konfirmasi
     */
    cancelMyQueue() {
        // Memanggil: POST /queue/cancel
        return apiClient.post('/queue/cancel')
            .then(response => response.data);
    }
};
