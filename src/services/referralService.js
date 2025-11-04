import apiClient from './apiClient';

/**
 * Layanan untuk fitur Asisten Rujukan Cerdas.
 * Semua fungsi di sini memerlukan login (token).
 */
export const referralService = {

    /**
     * Mengambil notifikasi/rekomendasi rujukan untuk user.
     * @returns {Promise<Array<object>>} Array dari RS yang direkomendasikan
     */
    getReferralRecommendations() {
        // Memanggil: GET /referral/recommendations
        return apiClient.get('/referral/recommendations')
            .then(response => response.data);
    },

    /**
     * Mengambil daftar jadwal dokter untuk RS tertentu.
     * @param {string} hospitalId - ID rumah sakit
     * @returns {Promise<Array<object>>} Array dari jadwal dokter
     */
    getDoctorSchedules(hospitalId) {
        // Memanggil: GET /referral/schedules/rs01
        return apiClient.get(`/referral/schedules/${hospitalId}`)
            .then(response => response.data);
    }
};
