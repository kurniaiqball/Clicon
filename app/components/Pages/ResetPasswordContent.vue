
<script setup>
import { ref } from 'vue'

const showPassword = ref(false)
const showConfirmPassword = ref(false)
</script>

<template>
  <div class="reset-password-page">

    <!-- BREADCRUMB -->
    <div class="breadcrumb">
      <div class="container breadcrumb-content">
        <NuxtLink to="/">
          <i class="fa-solid fa-house"></i>
          Home
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span>User Account</span>

        <i class="fa-solid fa-chevron-right separator"></i>

        <NuxtLink to="/sign-in">Sign In</NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <NuxtLink to="/forgot-password">Forget Password</NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current">Reset Password</span>
      </div>
    </div>

    <!-- MAIN CONTENT -->
    <main class="main-content">

      <section class="reset-card">

        <div class="card-heading">
          <h2>Reset Password</h2>

          <p>
            Duis sagittis molestie tellus, at eleifend sapien
            pellque quis. Fusce lorem nunc, fringilla sit amet nunc.
          </p>
        </div>

        <!-- PASSWORD -->
        <div class="form-group">
          <label>Password</label>

          <div class="password-input">
            <input
              :type="showPassword ? 'text' : 'password'"
              placeholder="8+ characters"
            >

            <button
              type="button"
              @click="showPassword = !showPassword"
              aria-label="Toggle password visibility"
            >
              <i
                :class="showPassword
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
              :type="showConfirmPassword ? 'text' : 'password'"
            >

            <button
              type="button"
              @click="showConfirmPassword = !showConfirmPassword"
              aria-label="Toggle confirm password visibility"
            >
              <i
                :class="showConfirmPassword
                  ? 'fa-regular fa-eye-slash'
                  : 'fa-regular fa-eye'"
              ></i>
            </button>
          </div>
        </div>

        <!-- RESET BUTTON -->
        <button type="button" class="reset-button">
          RESET PASSWORD
          <i class="fa-solid fa-arrow-right"></i>
        </button>

      </section>

    </main>

  </div>
</template>

<style scoped>

/* GENERAL */
.reset-password-page {
  width: 100%;
  background: #ffffff;
  color: #191c1f;
  font-family: Arial, sans-serif;
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* BREADCRUMB */
.breadcrumb {
  width: 100%;
  height: 54px;
  background: #f2f4f5;
}

.breadcrumb-content {
  height: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 10px;
  color: #5f6c72;
}

.breadcrumb-content a {
  color: #5f6c72;
  text-decoration: none;
}

.breadcrumb-content a:hover {
  color: #fa8232;
}

.breadcrumb-content a:first-child {
  display: flex;
  align-items: center;
  gap: 7px;
}

.separator {
  font-size: 8px;
  color: #929fa5;
}

.current {
  color: #2da5e7;
}

/* MAIN CONTENT */
.main-content {
  width: 100%;
  min-height: 460px;
  padding: 50px 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* RESET CARD */
.reset-card {
  width: 100%;
  max-width: 326px;
  padding: 25px 24px 23px;
  background: #ffffff;
  border: 1px solid #e4e7e9;
  border-radius: 3px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
}

/* HEADING */
.card-heading {
  text-align: center;
  margin-bottom: 19px;
}

.card-heading h2 {
  margin: 0 0 10px;
  font-size: 15px;
  font-weight: 600;
  color: #191c1f;
}

.card-heading p {
  margin: 0;
  font-size: 10px;
  line-height: 1.5;
  color: #5f6c72;
}

/* FORM */
.form-group {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-bottom: 13px;
}

.form-group label {
  font-size: 10px;
  font-weight: 500;
  color: #191c1f;
}

/* PASSWORD INPUT */
.password-input {
  position: relative;
  width: 100%;
}

.password-input input {
  display: block;
  width: 100%;
  height: 34px;
  padding: 0 38px 0 11px;
  border: 1px solid #e4e7e9;
  border-radius: 1px;
  outline: none;
  background: #ffffff;
  color: #191c1f;
  font-family: Arial, sans-serif;
  font-size: 10px;
  box-sizing: border-box;
}

.password-input input::placeholder {
  color: #929fa5;
}

.password-input input:focus {
  border-color: #2da5e7;
}

.password-input button {
  position: absolute;
  top: 50%;
  right: 10px;
  transform: translateY(-50%);
  padding: 0;
  border: none;
  background: transparent;
  color: #191c1f;
  font-size: 13px;
  cursor: pointer;
}

/* RESET BUTTON */
.reset-button {
  width: 100%;
  height: 37px;
  margin-top: 5px;
  border: none;
  border-radius: 1px;
  background: #fa8232;
  color: #ffffff;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  font-family: Arial, sans-serif;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
}

.reset-button:hover {
  background: #e87527;
}

/* RESPONSIVE */
@media (max-width: 480px) {
  .main-content {
    min-height: 430px;
    padding: 40px 15px;
  }

  .reset-card {
    max-width: 360px;
    padding: 23px 20px;
  }

  .breadcrumb-content {
    gap: 7px;
    font-size: 9px;
    overflow-x: auto;
    white-space: nowrap;
  }
}

</style>
