<template>
  <div class="login-page">
    <div class="login-card">
      <img src="@/assets/images/logo-RiHa.jpg" alt="Logo RiHa" class="logo-img" />

      <h2 class="title">Selamat Datang Kembali !</h2>
      <p class="subtitle">
        Silahkan masukkan nomor telfon atau alamat email yang sudah terdaftar
      </p>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="email">Enter Email / Phone Number</label>
          <input 
            type="text" 
            id="email" 
            placeholder="Email atau nomor telepon" 
            v-model="email" 
          />
        </div>
        
        <button type="submit" class="login-button">Log In</button>
      </form>

      <div class="footer-links">
        <a href="#">Belum punya akun SIRANAP? Daftar Disini</a>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "LoginView",
  data() {
    return {
      email: "",
    };
  },
  methods: {
    handleLogin() {
      // Logika untuk login
      console.log("Mencoba login dengan:", this.email);
      // Di sini Anda akan memanggil authService.js
    },
  },
};
</script>

<style scoped>
/* * CSS ini hanya berlaku untuk komponen ini.
 * Ini menggunakan illustration-RiHa.jpg sebagai latar belakang.
 */
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  width: 100%;
  
  /* 2. Latar Belakang Ilustrasi */
  background-image: url('@/assets/images/illustration-RiHa.jpg');
  background-size: cover;
  background-position: center;
}

.login-card {
  background: #ffffff;
  padding: 2.5rem 3rem;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 450px;
  text-align: center;
}

.logo-img {
  width: 150px;
  margin-bottom: 1rem;
}

.title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 0.5rem;
}

.subtitle {
  font-size: 0.95rem;
  color: #666;
  margin-bottom: 2rem;
}

.form-group {
  text-align: left;
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #555;
}

.form-group input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-sizing: border-box; /* Untuk padding yang benar */
}

.login-button {
  width: 100%;
  padding: 0.85rem;
  border: none;
  border-radius: 8px;
  background-color: #007bff; /* Biru primer */
  color: white;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.login-button:hover {
  background-color: #0056b3;
}

.footer-links {
  margin-top: 1.5rem;
}

.footer-links a {
  color: #007bff;
  text-decoration: none;
  font-size: 0.9rem;
}

.footer-links a:hover {
  text-decoration: underline;
}
</style>