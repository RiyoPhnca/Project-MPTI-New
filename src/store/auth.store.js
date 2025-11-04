import { defineStore } from 'pinia';
import router from '@/router';

const storedUser = JSON.parse(localStorage.getItem('riha.user'));
const storedToken = localStorage.getItem('riha.token');

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: storedUser || null,
        token: storedToken || null,
        error: null,
        isLoading: false,
    }),

    getters: {
        isAuthenticated: (state) => !!state.token && !!state.user,
        isAdmin: (state) => state.user?.role === 'admin',
    },

    actions: {
        async login(credentials) {
            this.isLoading = true;
            this.error = null;

            await new Promise(resolve => setTimeout(resolve, 500));

            try {
                let responseData;

                if (credentials.email === 'admin@riha.com') {
                    responseData = {
                        user: {
                            name: 'Admin RiHa',
                            email: 'admin@riha.com',
                            role: 'admin'
                        },
                        token: 'mock-admin-token-12345'
                    };
                } else {
                    // BARU: Tambahkan data profil dummy untuk pengguna biasa
                    responseData = {
                        user: {
                            name: 'Alex Johnson', // Nama sesuai gambar
                            email: credentials.email,
                            role: 'user',
                            sex: 'Male',
                            age: 28,
                            bloodType: 'A+',
                            lastCheckin: 2,
                            department: 'General',
                            patientNr: 'RSK823D4F2',
                            // Anda bisa menambahkan lebih banyak data di sini
                        },
                        token: 'mock-user-token-67890'
                    };
                }

                this.user = responseData.user;
                this.token = responseData.token;

                localStorage.setItem('riha.user', JSON.stringify(responseData.user));
                localStorage.setItem('riha.token', responseData.token);

                if (this.isAdmin) {
                    router.push('/admin');
                } else {
                    router.push('/profile'); // BARU: Redirect ke halaman profil setelah login user
                }

            } catch (err) {
                console.error('Mock Login failed:', err);
                this.error = 'Email atau password salah (mock).';
                throw new Error(this.error);
            } finally {
                this.isLoading = false;
            }
        },

        async register(userData) {
            this.isLoading = true;
            this.error = null;

            await new Promise(resolve => setTimeout(resolve, 1000));

            try {
                console.log('Registrasi mock berhasil untuk:', userData.email);
                router.push('/login');
            } catch (err) {
                console.error('Mock Registration failed:', err);
                this.error = 'Registrasi gagal (mock).';
                throw new Error(this.error);
            } finally {
                this.isLoading = false;
            }
        },

        logout() {
            this.user = null;
            this.token = null;

            localStorage.removeItem('riha.user');
            localStorage.removeItem('riha.token');

            router.push('/login');
        },
    },
});
