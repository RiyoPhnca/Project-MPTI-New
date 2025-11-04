import { defineStore } from 'pinia';
import { queueService } from '@/services/queueService';

/**
 * Mendefinisikan Queue Store
 */
export const useQueueStore = defineStore('queue', {
    state: () => ({
        poliList: [],
        myQueueTicket: null,
        isLoading: false,
        error: null,
    }),

    getters: {
        /**
         * Cek apakah user punya antrean aktif
         * @returns {boolean}
         */
        hasActiveQueue: (state) => state.myQueueTicket && state.myQueueTicket.status !== 'selesai',
    },

    actions: {
        /**
         * Mengambil daftar Poli yang tersedia
         */
        async fetchPoliList() {
            this.isLoading = true;
            this.error = null;
            try {
                const data = await queueService.getPoliList();
                this.poliList = data;
            } catch (err) {
                console.error('Failed to fetch poli list:', err);
                this.error = 'Gagal memuat daftar poli.';
            } finally {
                this.isLoading = false;
            }
        },

        /**
         * Mengambil status antrean user saat ini
         */
        async fetchMyCurrentQueue() {
            this.isLoading = true;
            this.error = null;
            try {
                const data = await queueService.getMyCurrentQueue();
                this.myQueueTicket = data;
            } catch (err) {
                // Jika tidak ada antrean (404), itu bukan error, tapi state kosong
                if (err.response && err.response.status === 404) {
                    this.myQueueTicket = null;
                } else {
                    console.error('Failed to fetch my queue:', err);
                    this.error = 'Gagal memuat status antrean.';
                }
            } finally {
                this.isLoading = false;
            }
        },

        /**
         * Mendaftar antrean baru
         * @param {string} poliId 
         */
        async registerForQueue(poliId) {
            this.isLoading = true;
            this.error = null;
            try {
                const data = await queueService.registerForQueue(poliId);
                this.myQueueTicket = data;
                // Bisa tambahkan redirect ke 'antrean-saya' di sini jika mau
            } catch (err) {
                console.error('Failed to register queue:', err);
                this.error = err.response?.data?.message || 'Gagal mendaftar antrean.';
            } finally {
                this.isLoading = false;
            }
        }
    },
});
