
<script setup>
import { ref } from 'vue'

const account = ref({
  displayName: 'Kevin',
  username: 'Display name',
  fullName: 'Kevin Gilbert',
  email: 'Kevin.gilbert@gmail.com',
  secondaryEmail: 'kevin12345@gmail.com',
  phone: '+1-202-555-0118',
  country: 'Bangladesh',
  state: 'Dhaka',
  zipCode: '1207'
})

const countries = [
  'Bangladesh',
  'Indonesia',
  'United States',
  'United Kingdom'
]

const states = [
  'Dhaka',
  'Chittagong',
  'Khulna',
  'Rajshahi'
]

const saveChanges = () => {
  console.log('Account Settings:', account.value)
}
</script>

<template>
  <section class="setting-account">

    <div class="section-header">
      <h2>ACCOUNT SETTING</h2>
    </div>

    <div class="account-body">

      <!-- PROFILE IMAGE -->
      <div class="profile-image">
        <img
          src="/images/Avatar.png"
          alt="Profile"
        >
      </div>

      <!-- ACCOUNT FORM -->
      <form class="account-form" @submit.prevent="saveChanges">

        <div class="form-grid">

          <div class="form-group">
            <label>Display name</label>
            <input
              v-model="account.displayName"
              type="text"
            >
          </div>

          <div class="form-group">
            <label>Username</label>
            <input
              v-model="account.username"
              type="text"
            >
          </div>

          <div class="form-group">
            <label>Full Name</label>
            <input
              v-model="account.fullName"
              type="text"
            >
          </div>

          <div class="form-group">
            <label>Email</label>
            <input
              v-model="account.email"
              type="email"
            >
          </div>

          <div class="form-group">
            <label>Secondary Email</label>
            <input
              v-model="account.secondaryEmail"
              type="email"
            >
          </div>

          <div class="form-group">
            <label>Phone Number</label>
            <input
              v-model="account.phone"
              type="text"
            >
          </div>

          <div class="form-group">
            <label>Country/Region</label>
            <select v-model="account.country">
              <option
                v-for="country in countries"
                :key="country"
                :value="country"
              >
                {{ country }}
              </option>
            </select>
          </div>

          <div class="location-fields">

            <div class="form-group">
              <label>States</label>
              <select v-model="account.state">
                <option
                  v-for="state in states"
                  :key="state"
                  :value="state"
                >
                  {{ state }}
                </option>
              </select>
            </div>

            <div class="form-group">
              <label>Zip Code</label>
              <input
                v-model="account.zipCode"
                type="text"
              >
            </div>

          </div>

        </div>

        <button type="submit" class="save-button">
          SAVE CHANGES
        </button>

      </form>

    </div>

  </section>
</template>

<style scoped>
.setting-account {
  width: 100%;
  border: 1px solid #e4e7e9;
  background: #ffffff;
  box-sizing: border-box;
}

.section-header {
  height: 37px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #e4e7e9;
}

.section-header h2 {
  margin: 0;
  color: #191c1f;
  font-size: 11px;
  font-weight: 500;
}

.account-body {
  padding: 14px;
  display: grid;
  grid-template-columns: 95px minmax(0, 1fr);
  gap: 12px;
}

.profile-image {
  width: 95px;
  height: 95px;
  overflow: hidden;
  border-radius: 50%;
  background: #2da5e7;
}

.profile-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.account-form {
  min-width: 0;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 12px;
}

.form-group {
  min-width: 0;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: #191c1f;
  font-size: 10px;
}

.form-group input,
.form-group select {
  width: 100%;
  height: 25px;
  padding: 0 8px;
  border: 1px solid #e4e7e9;
  border-radius: 0;
  outline: none;
  background: #ffffff;
  color: #5f6c72;
  font-family: inherit;
  font-size: 9px;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group select:focus {
  border-color: #2da5e7;
}

.location-fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
}

.save-button {
  height: 30px;
  padding: 0 14px;
  margin-top: 12px;
  border: none;
  border-radius: 1px;
  background: #fa8232;
  color: #ffffff;
  font-family: inherit;
  font-size: 9px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}

.save-button:hover {
  background: #e9782d;
}

@media (max-width: 600px) {
  .account-body {
    grid-template-columns: 1fr;
  }

  .profile-image {
    margin: 0 auto 10px;
  }
}

@media (max-width: 420px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}
</style>
