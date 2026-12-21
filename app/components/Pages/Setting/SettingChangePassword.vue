
<script setup>
import { ref } from 'vue'

const currentPassword = ref('')
const newPassword = ref('')
const confirmPassword = ref('')

const showCurrentPassword = ref(false)
const showNewPassword = ref(false)
const showConfirmPassword = ref(false)

const changePassword = () => {
  if (newPassword.value !== confirmPassword.value) {
    alert('Password confirmation does not match.')
    return
  }

  console.log('Change password form submitted')
}
</script>

<template>
  <section class="change-password-section">

    <!-- HEADER -->
    <div class="section-header">
      <h2>CHANGE PASSWORD</h2>
    </div>

    <!-- FORM -->
    <form
      class="password-form"
      @submit.prevent="changePassword"
    >

      <!-- CURRENT PASSWORD -->
      <div class="form-group">
        <label>Current Password</label>

        <div class="password-input">
          <input
            v-model="currentPassword"
            :type="showCurrentPassword ? 'text' : 'password'"
          >

          <button
            type="button"
            @click="showCurrentPassword = !showCurrentPassword"
          >
            <i
              :class="showCurrentPassword
                ? 'fa-regular fa-eye-slash'
                : 'fa-regular fa-eye'"
            ></i>
          </button>
        </div>
      </div>

      <!-- NEW PASSWORD -->
      <div class="form-group">
        <label>New Password</label>

        <div class="password-input">
          <input
            v-model="newPassword"
            :type="showNewPassword ? 'text' : 'password'"
            placeholder="8+ characters"
          >

          <button
            type="button"
            @click="showNewPassword = !showNewPassword"
          >
            <i
              :class="showNewPassword
                ? 'fa-regular fa-eye-slash'
                : 'fa-regular fa-eye'"
            ></i>
          </button>
        </div>
      </div>

      <!-- CONFIRM PASSWORD -->
      <div class="form-group">
        <label>Confirm Password</label>

        <div class="password-input">
          <input
            v-model="confirmPassword"
            :type="showConfirmPassword ? 'text' : 'password'"
          >

          <button
            type="button"
            @click="showConfirmPassword = !showConfirmPassword"
          >
            <i
              :class="showConfirmPassword
                ? 'fa-regular fa-eye-slash'
                : 'fa-regular fa-eye'"
            ></i>
          </button>
        </div>
      </div>

      <!-- BUTTON -->
      <button type="submit" class="change-password-button">
        CHANGE PASSWORD
      </button>

    </form>

  </section>
</template>

<style scoped>
.change-password-section {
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
  box-sizing: border-box;
}

.section-header h2 {
  margin: 0;
  color: #191c1f;
  font-size: 11px;
  font-weight: 500;
}

.password-form {
  padding: 13px 12px;
}

.form-group {
  width: 100%;
  margin-bottom: 11px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: #191c1f;
  font-size: 10px;
}

.password-input {
  width: 100%;
  height: 25px;
  display: flex;
  align-items: center;
  border: 1px solid #e4e7e9;
  box-sizing: border-box;
}

.password-input:focus-within {
  border-color: #2da5e7;
}

.password-input input {
  width: 100%;
  height: 100%;
  padding: 0 8px;
  border: none;
  outline: none;
  background: transparent;
  color: #5f6c72;
  font-family: inherit;
  font-size: 9px;
  box-sizing: border-box;
}

.password-input input::placeholder {
  color: #929fa5;
}

.password-input button {
  width: 30px;
  height: 100%;
  flex-shrink: 0;
  padding: 0;
  border: none;
  background: transparent;
  color: #191c1f;
  font-size: 11px;
  cursor: pointer;
}

.change-password-button {
  height: 30px;
  padding: 0 14px;
  margin-top: 2px;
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

.change-password-button:hover {
  background: #e9782d;
}

@media (max-width: 480px) {
  .password-form {
    padding: 12px 10px;
  }
}
</style>
