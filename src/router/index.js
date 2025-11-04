import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/store/auth.store'; // Impor Pinia auth store

// --- 1. Impor Halaman (Views) ---

// Impor halaman publik dan autentikasi secara langsung
import Home from '@/views/Home.vue'
import Login from '@/views/Login.vue'
import Register from '@/views/Register.vue'
import NotFound from '@/views/NotFound.vue'

// Impor halaman terproteksi menggunakan "lazy loading"
// (Kode halaman ini hanya akan diunduh saat dibutuhkan)
const QueueRegistration = () => import('@/views/QueueRegistration.vue')
const MyQueue = () => import('@/views/MyQueue.vue')
const ReferralAssistant = () => import('@/views/ReferralAssistant.vue')

// Halaman Admin (juga lazy-loaded)
const AdminLayout = () => import('@/views/admin/AdminLayout.vue')
const AdminDashboard = () => import('@/views/admin/AdminDashboard.vue')
const AdminManageQueue = () => import('@/views/admin/AdminManageQueue.vue')
const AdminManageReferral = () => import('@/views/admin/AdminManageReferral.vue')


// --- 2. Definisi Rute (const routes) ---
// Ini harus ada di level atas (top-level)
const routes = [
    // Rute Publik (dengan layout header/footer)
    {
        path: '/',
        name: 'Home',
        component: Home
    },

    // Rute Autentikasi (TANPA layout header/footer)
    {
        path: '/login',
        name: 'Login',
        component: Login,
        meta: {
            hideLayout: true // Sembunyikan header/footer
        }
    },
    {
        path: '/register',
        name: 'Register',
        component: Register,
        meta: {
            hideLayout: true // Sembunyikan header/footer
        }
    },

    // Rute Terproteksi Pasien (memerlukan login)
    {
        path: '/daftar-antrean',
        name: 'QueueRegistration',
        component: QueueRegistration,
        meta: {
            requiresAuth: true // Memerlukan login
        }
    },
    {
        path: '/antrean-saya',
        name: 'MyQueue',
        component: MyQueue,
        meta: {
            requiresAuth: true // Memerlukan login
        }
    },
    {
        path: '/asisten-rujukan',
        name: 'ReferralAssistant',
        component: ReferralAssistant,
        meta: {
            requiresAuth: true // Memerlukan login
        }
    },

    // Rute Admin (Terproteksi dan bersarang/nested)
    {
        path: '/admin',
        component: AdminLayout, // Layout khusus admin
        meta: {
            requiresAuth: true, // Memerlukan login
            isAdmin: true       // Flag tambahan untuk role admin
        },
        children: [
            {
                path: '',
                name: 'AdminDashboard',
                component: AdminDashboard
            },
            {
                path: 'antrean',
                name: 'AdminManageQueue',
                component: AdminManageQueue
            },
            {
                path: 'rujukan',
                name: 'AdminManageReferral',
                component: AdminManageReferral
            }
        ]
    },

    // Rute 404 Not Found (harus paling terakhir)
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: NotFound,
        meta: {
            hideLayout: true
        }
    }
]

// --- 3. Buat Instance Router ---
// Ini juga harus ada di level atas
const router = createRouter({
    history: createWebHistory(),
    routes, // Gunakan definisi rute di atas

    scrollBehavior(to, from, savedPosition) {
        return savedPosition ? savedPosition : { top: 0 }
    },
})

// --- 4. Pasang "Satpam" (Navigation Guard) ---
// Ini harus dipasang SETELAH router dibuat
router.beforeEach((to, from, next) => {
    // PENTING: Panggil useAuthStore DI DALAM guard
    // agar Pinia sudah ter-install
    const authStore = useAuthStore();

    const requiresAuth = to.meta.requiresAuth;
    const isAdminRoute = to.meta.isAdmin;

    // KASUS 1: Rute butuh login, TAPI user belum login
    if (requiresAuth && !authStore.isAuthenticated) {
        console.warn(`Akses ditolak: Rute ${to.path} memerlukan login.`);
        next({ name: 'Login' }); // Arahkan ke halaman Login

        // KASUS 2: Rute butuh status admin, TAPI user bukan admin
    } else if (isAdminRoute && !authStore.isAdmin) {
        console.warn(`Akses ditolak: Rute ${to.path} memerlukan hak admin.`);
        next({ name: 'Home' }); // Arahkan ke Halaman Utama

        // KASUS 3 (Opsional): User sudah login TAPI mencoba akses /login atau /register
    } else if ((to.name === 'Login' || to.name === 'Register') && authStore.isAuthenticated) {
        next({ name: 'Home' }); // Arahkan ke Halaman Utama

        // KASUS 4: Semua kondisi aman
    } else {
        next(); // Izinkan navigasi
    }
});


// --- 5. Ekspor Router ---
export default router

