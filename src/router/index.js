import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/store/auth.store'; // Impor store auth

// Impor komponen halaman
import Home from '@/views/Home.vue';
import Login from '@/views/Login.vue';
import Register from '@/views/Register.vue';
import QueueRegistration from '@/views/QueueRegistration.vue';
import PatientProfile from '@/views/PatientProfile.vue'; // <-- BARU: Halaman Profil Pasien
import NotFound from '@/views/NotFound.vue'; // Halaman 404

// Admin Components
import AdminLayout from '@/views/admin/AdminLayout.vue';
import AdminDashboard from '@/views/admin/AdminDashboard.vue';
// Impor halaman admin lainnya
import AdminManageQueue from '@/views/admin/AdminManageQueue.vue';
import AdminManageReferral from '@/views/admin/AdminManageReferral.vue';

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home,
        meta: { requiresAuth: false } // Tidak memerlukan autentikasi
    },
    {
        path: '/login',
        name: 'Login',
        component: Login,
        meta: { requiresAuth: false, hideLayout: true } // Sembunyikan header/footer
    },
    {
        path: '/register',
        name: 'Register',
        component: Register,
        meta: { requiresAuth: false, hideLayout: true } // Sembunyikan header/footer
    },
    {
        path: '/daftar-antrean',
        name: 'QueueRegistration',
        component: QueueRegistration,
        meta: { requiresAuth: true } // Memerlukan autentikasi
    },
    {
        path: '/profile', // <-- BARU: Rute untuk profil pasien
        name: 'PatientProfile',
        component: PatientProfile,
        meta: { requiresAuth: true, requiresRole: 'user' } // Memerlukan autentikasi dan peran 'user'
    },
    {
        path: '/admin',
        component: AdminLayout, // Menggunakan layout admin
        meta: { requiresAuth: true, requiresRole: 'admin', isAdmin: true },
        children: [
            {
                path: '', // Default child route untuk /admin
                name: 'AdminDashboard',
                component: AdminDashboard,
            },
            {
                path: 'antrean', // Sesuai dengan to="/admin/antrean"
                name: 'AdminManageQueue',
                component: AdminManageQueue,
            },
            {
                path: 'rujukan', // Sesuai dengan to="/admin/rujukan"
                name: 'AdminManageReferral',
                component: AdminManageReferral,
            }
            // Tambahkan rute admin lainnya di sini
            // {
            //   path: 'antrean',
            //   name: 'AdminQueues',
            //   component: () => import('@/views/admin/AdminQueues.vue'),
            // },
            // {
            //   path: 'rujukan',
            //   name: 'AdminReferrals',
            //   component: () => import('@/views/admin/AdminReferrals.vue'),
            // },
        ],
    },
    {
        path: '/:pathMatch(.*)*', // Catch-all route untuk 404
        name: 'NotFound',
        component: NotFound
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

// Navigation Guards
router.beforeEach((to, from, next) => {
    const authStore = useAuthStore();
    const requiresAuth = to.meta.requiresAuth;
    const requiresRole = to.meta.requiresRole;

    if (requiresAuth && !authStore.isAuthenticated) {
        // Jika perlu auth tapi belum login, redirect ke login
        next('/login');
    } else if (requiresAuth && requiresRole && authStore.user?.role !== requiresRole) {
        // Jika perlu role tertentu tapi tidak cocok, redirect ke home atau halaman 403
        alert('Anda tidak memiliki akses ke halaman ini.'); // Atau tampilkan halaman khusus akses ditolak
        next('/');
    } else if ((to.name === 'Login' || to.name === 'Register') && authStore.isAuthenticated) {
        // Jika sudah login tapi mencoba akses login/register, redirect ke home
        next('/');
    } else if (to.meta.isAdmin && !authStore.isAdmin) {
        // Jika mencoba akses rute admin tapi bukan admin, redirect ke home
        alert('Anda tidak memiliki akses admin.');
        next('/');
    }
    else {
        next(); // Lanjutkan navigasi
    }
});

export default router;
