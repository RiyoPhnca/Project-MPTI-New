import { defineStore } from 'pinia';
import { referralService } from '@/services/referralService';

/**
 * Mendefinisikan Referral Store
 */
export const useReferralStore = defineStore('referral', {
    state: () => ({
        recommendations: [],       // Daftar RS rujukan
        selectedHospitalSchedules: [], // Jadwal dokter untuk 1 RS
        isLoading: false,
        error: null,
    }),

    actions: {
        /**
         * Mengambil daftar rekomendasi RS rujukan
         */
        async fetchReferralRecommendations() {
            this.isLoading = true;
            this.error = null;
            try {
                const data = await referralService.getReferralRecommendations();
                this.recommendations = data;
            } catch (err) {
                console.error('Failed to fetch recommendations:', err);
                this.error = 'Gagal memuat rekomendasi rujukan.';
            } finally {
                this.isLoading = false;
            }
        },

        /**
         * Mengambil jadwal dokter untuk RS tertentu
         * @param {string} hospitalId
         */
        async fetchDoctorSchedules(hospitalId) {
            this.isLoading = true;
            this.error = null;
            this.selectedHospitalSchedules = []; // Kosongkan dulu
            try {
                const data = await referralService.getDoctorSchedules(hospitalId);
                this.selectedHospitalSchedules = data;
            } catch (err) {
                console.error('Failed to fetch doctor schedules:', err);
                this.error = 'Gagal memuat jadwal dokter.';
            } finally {
                this.isLoading = false;
            }
        },
    },
});
