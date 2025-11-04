<template>
  <div class="page-container">
    <h1 class="page-title">Queue Registration</h1>
    
    <div class="content-wrapper">
      <div class="form-container">
        <form v-if="!isSubmitted" @submit.prevent="handleRegisterQueue" class="registration-form">
          
          <div class="form-group">
            <label for="full-name">Full Name</label>
            <input type="text" id="full-name" v-model="formData.name" placeholder="Enter your full name" required />
          </div>
          
          <div class="form-group">
            <label for="email">Email Address</label>
            <input type="email" id="email" v-model="formData.email" placeholder="Enter your email address" required />
          </div>
          
          <div class="form-group">
            <label for="reason">Reason for Visit</label>
            <input type="text" id="reason" v-model="formData.reason" placeholder="Reason for your visit" required />
          </div>
          
          <div class="form-group">
            <label>Select Hospital</label>
            <div class="radio-group">
              <label>
                <input type="radio" name="hospital" value="A" v-model="formData.hospital" required />
                Hospital A
              </label>
              <label>
                <input type="radio" name="hospital" value="B" v-model="formData.hospital" />
                Hospital B
              </label>
            </div>
          </div>
          
          <button type="submit" class="submit-button" :disabled="isLoading">
            {{ isLoading ? 'Processing...' : 'Submit' }}
          </button>
        </form>
        
        <div v-if="isSubmitted" class="success-message">
          <p>Thank you for registering. Your estimated wait time is approximately 30 minutes.</p>
        </div>
      </div>
      
      <aside class="additional-info">
        <h3>Additional Information</h3>
        <ul>
          <li><a href="#">Latest News and Updates</a></li>
          <li><a href="#">Health Tips</a></li>
          <li><a href="#">Upcoming Events</a></li>
        </ul>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const formData = ref({
  name: '',
  email: '',
  reason: '',
  hospital: ''
});

const isLoading = ref(false);
const isSubmitted = ref(false);
const errorMessage = ref('');

const handleRegisterQueue = async () => {
  isLoading.value = true;
  errorMessage.value = '';
  
  // Simulasi pemrosesan API
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Di dunia nyata, Anda akan memanggil store/service di sini
  try {
    // await queueStore.registerNewQueue(formData.value);
    isSubmitted.value = true; // Tampilkan pesan sukses
  } catch (error) {
    errorMessage.value = 'Registration failed. Please try again.';
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
.page-container {
  max-width: 1200px;
  margin: 0 auto; /* Hapus margin atas/bawah agar menempel ke header */
  padding: 2rem;
  background-color: #ffffff;
  flex-grow: 1;
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  margin-top: 0;
  margin-bottom: 2rem;
}

.content-wrapper {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 992px) {
  .content-wrapper {
    grid-template-columns: 2fr 1fr;
  }
}

.form-container {
  background: #f0f4ff; /* Latar biru sangat muda */
  padding: 2rem;
  border-radius: 12px;
}

.registration-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}
.form-group label {
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
}
.form-group input[type="text"],
.form-group input[type="email"] {
  padding: 0.85rem 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 1rem;
}
.form-group input:focus {
  border-color: #0d6efd;
  outline: none;
  box-shadow: 0 0 0 3px rgba(13, 110, 253, 0.25);
}

.radio-group {
  display: flex;
  gap: 1rem;
}
.radio-group label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
}

.submit-button {
  padding: 0.85rem;
  border: none;
  border-radius: 8px;
  background-color: #0d6efd; /* Biru primer */
  color: white;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
}
.submit-button:hover {
  background-color: #0b5ed7;
}
.submit-button:disabled {
  background-color: #c0c0c0;
  cursor: not-allowed;
}

.success-message {
  background-color: #e0e0e0;
  color: #333;
  padding: 1.5rem;
  border-radius: 8px;
  font-weight: 500;
}

.additional-info {
  /* Styling untuk sidebar info */
}
.additional-info h3 {
  font-size: 1.25rem;
  font-weight: 700;
  border-bottom: 1px solid #e0e0e0;
  padding-bottom: 0.5rem;
}
.additional-info ul {
  list-style: none;
  padding: 0;
  margin-top: 1rem;
}
.additional-info li {
  margin-bottom: 0.75rem;
}
.additional-info a {
  text-decoration: none;
  color: #0d6efd;
  font-weight: 500;
}
.additional-info a:hover {
  text-decoration: underline;
}
</style>
