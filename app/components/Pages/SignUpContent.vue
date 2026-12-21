
<script setup>
import { ref } from 'vue'

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const agreeTerms = ref(true)
</script>

<template>
  <div class="signup-page">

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

        <span class="current">Sign Up</span>
      </div>
    </div>

    <!-- MAIN CONTENT -->
    <main class="main-content">

      <section class="signup-card">

        <!-- TABS -->
        <div class="signup-tabs">
          <NuxtLink to="/sign-in">
            Sign In
          </NuxtLink>

          <button class="active" type="button">
            Sign Up
          </button>
        </div>

        <!-- FORM -->
        <div class="form-content">

          <!-- NAME -->
          <div class="form-group">
            <label>Name</label>
            <input type="text">
          </div>

          <!-- EMAIL -->
          <div class="form-group">
            <label>Email Address</label>
            <input type="email">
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
              >
                <i
                  :class="showConfirmPassword
                    ? 'fa-regular fa-eye-slash'
                    : 'fa-regular fa-eye'"
                ></i>
              </button>
            </div>
          </div>

          <!-- TERMS -->
          <label class="terms-checkbox">
            <input
              v-model="agreeTerms"
              type="checkbox"
            >

            <span>
              Are you agree to Clicon
              <a href="#" @click.prevent>Terms of Condition</a>
              and
              <a href="#" @click.prevent>Privacy Policy</a>.
            </span>
          </label>

         <!-- SIGN UP BUTTON -->
<NuxtLink to="/email-verification" class="signup-button">
  SIGN UP
  <i class="fa-solid fa-arrow-right"></i>
</NuxtLink>

          <!-- DIVIDER -->
          <div class="divider">
            <span></span>
            <p>or</p>
            <span></span>
          </div>

          <!-- GOOGLE -->
          <button type="button" class="social-button">
            <span class="google-icon">G</span>
            Sign up with Google
          </button>

          <!-- APPLE -->
          <button type="button" class="social-button">
            <i class="fa-brands fa-apple apple-icon"></i>
            Sign up with Apple
          </button>

        </div>

      </section>

    </main>

  </div>
</template>

<style scoped>

/* GENERAL */
.signup-page {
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
  height: 49px;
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
  display: flex;
  align-items: center;
  gap: 7px;
  color: #5f6c72;
  text-decoration: none;
}

.breadcrumb-content a:hover {
  color: #fa8232;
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
  min-height: 637px;
  padding: 45px 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* SIGNUP CARD */
.signup-card {
  width: 100%;
  max-width: 286px;
  background: #ffffff;
  border: 1px solid #e4e7e9;
  border-radius: 3px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  box-sizing: border-box;
}

/* TABS */
.signup-tabs {
  width: 100%;
  height: 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-bottom: 1px solid #e4e7e9;
}

.signup-tabs a,
.signup-tabs button {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: #ffffff;
  color: #778087;
  text-decoration: none;
  font-family: Arial, sans-serif;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.signup-tabs .active {
  color: #191c1f;
}

.signup-tabs .active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 2px;
  background: #fa8232;
}

/* FORM CONTENT */
.form-content {
  width: 100%;
  padding: 17px 20px 20px;
  box-sizing: border-box;
}

/* FORM GROUP */
.form-group {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;
}

.form-group label {
  font-size: 10px;
  font-weight: 500;
  color: #191c1f;
}

.form-group input {
  display: block;
  width: 100%;
  height: 30px;
  padding: 0 10px;
  box-sizing: border-box;
  border: 1px solid #e4e7e9;
  border-radius: 1px;
  outline: none;
  background: #ffffff;
  color: #191c1f;
  font-family: Arial, sans-serif;
  font-size: 10px;
}

.form-group input:focus {
  border-color: #2da5e7;
}

/* PASSWORD */
.password-input {
  position: relative;
  width: 100%;
}

.password-input input {
  padding-right: 35px;
}

.password-input input::placeholder {
  color: #929fa5;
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
  font-size: 12px;
  cursor: pointer;
}

/* TERMS */
.terms-checkbox {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin: 2px 0 20px;
  color: #5f6c72;
  font-size: 9px;
  line-height: 1.5;
  cursor: pointer;
}

.terms-checkbox input {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
  margin: 0;
  accent-color: #fa8232;
}

.terms-checkbox a {
  color: #2da5e7;
  text-decoration: none;
}

/* SIGNUP BUTTON */
.signup-button {
  width: 100%;
  height: 35px;
  padding: 0 10px;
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
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s ease;
}

.signup-button:hover {
  background: #e87527;
}

.signup-button:hover {
  background: #e87527;
}

/* DIVIDER */
.divider {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 17px 0 9px;
}

.divider span {
  height: 1px;
  flex: 1;
  background: #e4e7e9;
}

.divider p {
  margin: 0;
  color: #5f6c72;
  font-size: 9px;
}

/* SOCIAL BUTTON */
.social-button {
  position: relative;
  width: 100%;
  height: 30px;
  margin-bottom: 8px;
  border: 1px solid #e4e7e9;
  border-radius: 1px;
  background: #ffffff;
  color: #42494d;
  font-family: Arial, sans-serif;
  font-size: 9px;
  cursor: pointer;
}

.social-button:hover {
  border-color: #fa8232;
}

.google-icon {
  position: absolute;
  left: 11px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 13px;
  font-weight: 700;
  color: #4285f4;
}

.apple-icon {
  position: absolute;
  left: 11px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 14px;
  color: #000000;
}

/* RESPONSIVE */
@media (max-width: 480px) {
  .main-content {
    min-height: 580px;
    padding: 35px 15px;
  }

  .signup-card {
    max-width: 340px;
  }
}

</style>
