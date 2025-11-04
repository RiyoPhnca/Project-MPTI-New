import { defineStore } from 'pinia';
// PERBAIKAN: Hapus tanda kurung {} di sekitar 'router'
// Ini adalah 'default import', bukan 'named import'
import router from '@/router';
import { authService } from '@/services/authService';

// Ambil data user & token dari localStorage jika ada (untuk persistence)
const storedUser = JSON.parse(localStorage.getItem('riha.user'));
const storedToken = localStorage.getItem('riha.token');

/**
 * Mendefinisikan Auth Store menggunakan Pinia
 */
export const useAuthStore = defineStore('auth', {
    /**
     * State: Data reaktif yang disimpan
     */
    state: () => ({
        user: storedUser || null,
        token: storedToken || null,
        error: null,
        isLoading: false,
    }),

    /**
     * Getters: Computed properties dari state
     */
    getters: {
        /**
         * Cek apakah user sudah terautentikasi (login)
         * @returns {boolean}
         */
        isAuthenticated: (state) => !!state.token && !!state.user,

        /**
         * Cek apakah user adalah admin
         * @returns {boolean}
         */
        isAdmin: (state) => state.user?.role === 'admin',
    },

    /**
     * Actions: Method untuk mengubah state
     */
    actions: {
        /**
         * Aksi untuk login
         * @param {object} credentials - { email, password }
         */
        async login(credentials) {
            this.isLoading = true;
            this.error = null;
            try {
                // 1. Panggil service API
                const responseData = await authService.login(credentials);

                // 2. Simpan data ke state
                this.user = responseData.user;
                this.token = responseData.token;

                // 3. Simpan ke localStorage untuk persistence
                localStorage.setItem('riha.user', JSON.stringify(responseData.user));
                localStorage.setItem('riha.token', responseData.token);

                // 4. Arahkan (redirect) ke halaman yang sesuai
                if (this.isAdmin) {
                    router.push('/admin');
                } else {
                    router.push('/antrean-saya'); // atau '/'
                }

            } catch (err) {
                console.error('Login failed:', err);
                // Simpan pesan error ke state
                this.error = err.response?.data?.message || 'Email atau password salah.';
                // Lempar error lagi agar komponen Login bisa menangkapnya
                throw new Error(this.error);
            } finally {
                this.isLoading = false;
            }
        },

        /**
         * Aksi untuk register
         * @param {object} userData - { name, email, password, phone }
         */
        async register(userData) {
            this.isLoading = true;
            this.error = null;
            try {
                await authService.register(userData);
                // Setelah sukses register, arahkan ke halaman login
                router.push('/login');
            } catch (err) {
                console.error('Registration failed:', err);
                this.error = err.response?.data?.message || 'Registrasi gagal.';
                throw new Error(this.error);
            } finally {
                this.isLoading = false;
            }
        },

        /**
         * Aksi untuk logout
         */
        logout() {
            // 1. Hapus state
            this.user = null;
            this.token = null;

            // 2. Hapus dari localStorage
            localStorage.removeItem('riha.user');
            localStorage.removeItem('riha.token');

            // 3. Arahkan ke halaman login
            router.push('/login');
        },
    },
});

