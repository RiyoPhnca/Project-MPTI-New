<template>
  <div class="admin-manage-referral">
    <h1>Manajemen Data Rujukan</h1>
    <p class="subtitle">Tambah, edit, atau hapus data rumah sakit dan dokter.</p>

    <!-- Form Tambah RS -->
    <form @submit.prevent="addNewHospital" class="add-form">
      <h3>Tambah Rumah Sakit Baru</h3>
      <div class="form-grid">
        <input v-model="newHospital.name" type="text" placeholder="Nama Rumah Sakit" required>
        <input v-model="newHospital.address" type="text" placeholder="Alamat" required>
        <input v-model="newHospital.phone" type="tel" placeholder="Nomor Telepon" required>
        <button type="submit">Tambah</button>
      </div>
    </form>

    <!-- Daftar RS -->
    <div class="hospital-list">
      <h3>Daftar Rumah Sakit</h3>
      <table>
        <thead>
          <tr>
            <th>Nama Rumah Sakit</th>
            <th>Alamat</th>
            <th>Telepon</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="referralStore.isLoading">
            <td colspan="4">Loading...</td>
          </tr>
          <tr v-for="hospital in referralStore.recommendations" :key="hospital.id">
            <td>{{ hospital.name }}</td>
            <td>{{ hospital.address }}</td>
            <td>{{ hospital.phone }}</td>
            <td class="actions">
              <button class="edit-btn">Edit</button>
              <button class="delete-btn" @click="deleteHospital(hospital.id)">Hapus</button>
              <button class="manage-doctors-btn">Kelola Dokter</button>
            </td>
          </tr>
          <tr v-if="!referralStore.isLoading && referralStore.recommendations.length === 0">
            <td colspan="4">Belum ada data rumah sakit.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useReferralStore } from '@/store/referral.store';
import { referralService } from '@/services/referralService'; // Asumsi service punya fungsi CUD

const referralStore = useReferralStore();

// Data untuk form tambah
const newHospital = ref({
  name: '',
  address: '',
  phone: ''
});

// Ambil data saat komponen dimuat
onMounted(() => {
  referralStore.fetchReferralRecommendations();
});

// Fungsi tambah RS
const addNewHospital = async () => {
  try {
    // Panggil service untuk POST data
    // await referralService.addHospital(newHospital.value);
    console.log("Menambahkan RS:", newHospital.value);
    
    // Reset form
    newHospital.value = { name: '', address: '', phone: '' };
    
    // Ambil ulang data
    await referralStore.fetchReferralRecommendations();

  } catch (error) {
    console.error("Gagal menambah RS:", error);
  }
};

// Fungsi hapus RS
const deleteHospital = async (id) => {
  // if (!confirm("Apakah Anda yakin ingin menghapus rumah sakit ini?")) {
  //   return;
  // }
  
  try {
    // Panggil service untuk DELETE
    // await referralService.deleteHospital(id);
    console.log("Menghapus RS ID:", id);
    
    // Ambil ulang data
    await referralStore.fetchReferralRecommendations();

  } catch (error) {
    console.error("Gagal menghapus RS:", error);
  }
};
</script>

<style scoped>
.add-form {
  background: #fff;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  margin-bottom: 2rem;
}
.add-form h3 {
  margin-top: 0;
}

.form-grid {
  display: grid;
  grid-template-columns: 2fr 3fr 1fr auto;
  gap: 1rem;
  align-items: center;
}

.form-grid input {
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 8px;
}

.form-grid button {
  padding: 0.75rem 1.5rem;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
}

.hospital-list {
  background: #fff;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.hospital-list h3 {
  margin-top: 0;
}

table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #f0f0f0;
}
th {
  background-color: #f9f9f9;
  font-weight: 600;
}
.actions button {
  margin-right: 0.5rem;
  padding: 0.4rem 0.8rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.edit-btn { background-color: #ffc107; color: #333; }
.delete-btn { background-color: #dc3545; color: white; }
.manage-doctors-btn { background-color: #17a2b8; color: white; }
</style>
