<template>
  <div class="dashboard-layout">
    
    <div class="main-column">
      
      <div class="welcome-banner card">
        <i>👋</i>
        <div class="banner-text">
          <h2>Welcome to RiHa!</h2>
          <p>Today is Monday, January 12. You have 3 appointments scheduled, 2 referrals pending, and 1 alert to address.</p>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card card">
          <i>👥</i>
          <div class="stat-info">
            <span>Registered Patients</span>
            <span class="stat-number">1,320</span>
          </div>
        </div>
        <div class="stat-card card">
          <i>🟢</i>
          <div class="stat-info">
            <span>Current Status</span>
            <span class="stat-number">Active</span>
          </div>
        </div>
        <div class="stat-card card">
          <i>⏱️</i>
          <div class="stat-info">
            <span>Wait Time</span>
            <span class="stat-number">15 mins</span>
          </div>
        </div>
      </div>

      <div class="card">
        <h3>Next Appointment</h3>
        <div class="appointment-slots">
          <span class="slot">1</span>
          <span class="slot">2</span>
          <span class="slot active">3</span>
          <span class="slot">4</span>
          <span class="slot">5</span>
          <span class="slot">6</span>
          <span class="slot">7</span>
          <span class="slot">8</span>
        </div>
      </div>
      
      <div class="card">
        <h3>Total Appointments</h3>
        <div class="progress-bar-group">
          <div class="progress-item">
            <label>Appointments</label>
            <div class="progress-bar">
              <div class="progress-fill" style="width: 87.5%;"></div>
            </div>
            <span class="progress-label">1,050</span>
          </div>
          <div class="progress-item">
            <label>New Registrations</label>
            <div class="progress-bar">
              <div class="progress-fill" style="width: 71.4%;"></div>
            </div>
            <span class="progress-label">500</span>
          </div>
          <div class="progress-item">
            <label>Cancelled</label>
            <div class="progress-bar">
              <div class="progress-fill" style="width: 62.5%; background-color: #dc3545;"></div>
            </div>
            <span class="progress-label">50</span>
          </div>
        </div>
      </div>

    </div>

    <div class="right-sidebar">
      
      <div class="card admin-card">
        <div class="admin-profile-pic"></div>
        <h3>Admin Dashboard</h3>
        <p>Manage queues and referrals</p>
        <div class="admin-stats">
          <div><span>Total</span><strong>150</strong></div>
          <div><span>Active</span><strong>20</strong></div>
          <div><span>Pending</span><strong>5</strong></div>
        </div>
      </div>

      <div class="card">
        <h3>Upcoming Tasks</h3>
        <ul class="task-list">
          <li><i>📅</i> Weekly Summary</li>
          <li><i>✔️</i> Daily Alerts</li>
          <li><i>📈</i> Performance Metrics</li>
        </ul>
        <button class="view-details-btn">View Details</button>
      </div>

    </div>

  </div>
</template>

<script setup>
// Tidak perlu script khusus untuk tampilan statis ini
</script>

<style scoped>
/* Gunakan grid untuk tata letak 2 kolom */
.dashboard-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

/* Di layar besar, buat 2 kolom (Kiri 2/3, Kanan 1/3) */
@media (min-width: 1024px) {
  .dashboard-layout {
    grid-template-columns: 2fr 1fr;
  }
}

.main-column, .right-sidebar {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* Styling Kartu Umum */
.card {
  background-color: #ffffff;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}
.card h3 {
  margin-top: 0;
  margin-bottom: 1rem;
  font-size: 1.15rem;
  font-weight: 700;
}

/* Banner Selamat Datang */
.welcome-banner {
  background-color: #0d47a1;
  color: white;
  display: flex;
  align-items: center;
  gap: 1rem;
}
.welcome-banner i {
  font-size: 2rem;
  font-style: normal;
}
.welcome-banner h2 {
  margin-top: 0;
  margin-bottom: 0.25rem;
  font-size: 1.5rem;
}
.welcome-banner p {
  margin: 0;
  color: #e0e0e0;
  font-size: 0.9rem;
}

/* Kartu Statistik */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1.5rem;
}
.stat-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  background-color: #f8f9fa; /* Latar abu-abu */
  border: 1px solid #e0e0e0;
}
.stat-card i {
  font-size: 1.5rem;
  font-style: normal;
}
.stat-info {
  display: flex;
  flex-direction: column;
}
.stat-info span {
  font-size: 0.9rem;
  color: #555;
  font-weight: 600;
}
.stat-info .stat-number {
  font-size: 1.75rem;
  font-weight: 700;
  color: #333;
}

/* Janji Temu Berikutnya */
.appointment-slots {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
.slot {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background-color: #0d47a1;
  color: white;
  font-weight: 700;
}
.slot.active {
  background-color: #1976d2;
  transform: scale(1.1);
}

/* Total Janji Temu */
.progress-bar-group {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.progress-item {
  display: grid;
  grid-template-columns: 100px 1fr 50px;
  align-items: center;
  gap: 1rem;
  font-size: 0.9rem;
}
.progress-item label {
  font-weight: 600;
  color: #555;
}
.progress-bar {
  width: 100%;
  height: 10px;
  background-color: #e0e0e0;
  border-radius: 5px;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  background-color: #1976d2;
  border-radius: 5px;
}
.progress-label {
  font-weight: 700;
  text-align: right;
}

/* Sidebar Kanan - Kartu Admin */
.admin-card {
  text-align: center;
  background-color: #0d47a1;
  color: white;
}
.admin-profile-pic {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: #e0e0e0;
  margin: 0 auto 1rem auto;
  border: 4px solid #1976d2;
  /* Placeholder image */
  background-image: url('https://i.imgur.com/gBqjS3H.png');
  background-size: cover;
}
.admin-card h3 {
  color: white;
  font-size: 1.25rem;
  margin-bottom: 0.25rem;
}
.admin-card p {
  color: #e0e0e0;
  font-size: 0.9rem;
  margin-top: 0;
  margin-bottom: 1.5rem;
}
.admin-stats {
  display: flex;
  justify-content: space-around;
  text-align: center;
  background: #0b3d8c;
  padding: 1rem;
  border-radius: 8px;
}
.admin-stats span {
  display: block;
  font-size: 0.8rem;
  color: #bbdefb;
}
.admin-stats strong {
  display: block;
  font-size: 1.25rem;
}

/* Sidebar Kanan - Tugas */
.task-list {
  list-style: none;
  padding: 0;
  margin: 0 0 1.5rem 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.task-list li {
  display: flex;
  align-items: center;
  font-weight: 600;
  color: #333;
}
.task-list i {
  font-style: normal;
  font-size: 1.25rem;
  margin-right: 0.75rem;
}
.view-details-btn {
  width: 100%;
  padding: 0.8rem;
  background-color: #0d6efd;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease;
}
.view-details-btn:hover {
  background-color: #0b5ed7;
}
</style>
