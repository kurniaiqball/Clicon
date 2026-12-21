
<script setup>
import { computed, ref } from 'vue'

const route = useRoute()

const activeTab = computed(() => {
  return route.path === '/sign-up' ? 'signup' : 'signin'
})

const showSignInPassword = ref(false)
const showSignUpPassword = ref(false)
const showConfirmPassword = ref(false)

const agreeTerms = ref(true)
</script>

<template>
  <div class="signin-page">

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

        <span class="current">
          {{ activeTab === 'signin' ? 'Sign In' : 'Sign Up' }}
        </span>
      </div>
    </div>

    <!-- MAIN CONTENT -->
    <main class="main-content">

      <div class="signin-card">

        <!-- TABS -->
        <div class="signin-tabs">
          <NuxtLink
            to="/sign-in"
            :class="{ active: activeTab === 'signin' }"
          >
            Sign In
          </NuxtLink>

          <NuxtLink
            to="/sign-up"
            :class="{ active: activeTab === 'signup' }"
          >
            Sign Up
          </NuxtLink>
        </div>

        <!-- SIGN IN -->
        <div v-if="activeTab === 'signin'" class="form-content">

          <div class="form-group">
            <label>Email Address</label>
            <input type="email">
          </div>

          <div class="form-group password-group">
            <div class="label-row">
              <label>Password</label>

              <NuxtLink to="/forgot-password">
                Forget Password
              </NuxtLink>
            </div>

            <div class="password-input">
              <input
                :type="showSignInPassword ? 'text' : 'password'"
              >

              <button
                type="button"
                @click="showSignInPassword = !showSignInPassword"
              >
                <i
                  :class="showSignInPassword
                    ? 'fa-regular fa-eye-slash'
                    : 'fa-regular fa-eye'"
                ></i>
              </button>
            </div>
          </div>

          <button type="button" class="submit-button">
            SIGN IN
            <i class="fa-solid fa-arrow-right"></i>
          </button>

          <!-- DIVIDER -->
          <div class="divider">
            <span></span>
            <p>or</p>
            <span></span>
          </div>

          <!-- SOCIAL LOGIN -->
          <button type="button" class="social-button">
            <span class="google-icon">G</span>
            Login with Google
          </button>

          <button type="button" class="social-button">
            <i class="fa-brands fa-apple apple-icon"></i>
            Login with Apple
          </button>

        </div>

        <!-- SIGN UP -->
        <div v-else class="form-content">

          <div class="form-group">
            <label>Name</label>
            <input type="text">
          </div>

          <div class="form-group">
            <label>Email Address</label>
            <input type="email">
          </div>

          <!-- PASSWORD -->
          <div class="form-group">
            <label>Password</label>

            <div class="password-input">
              <input
                :type="showSignUpPassword ? 'text' : 'password'"
                placeholder="8+ characters"
              >

              <button
                type="button"
                @click="showSignUpPassword = !showSignUpPassword"
              >
                <i
                  :class="showSignUpPassword
                    ? 'fa-regular fa-eye-slash'
                    : 'fa-regular fa-eye'"
                ></i>
              </button>
            </div>
          </div>

          <!-- CONFIRM PASSWORD -->
          <div class="form-group confirm-group">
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
          <label class="terms">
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
          <NuxtLink
            to="/email-verification"
            class="submit-button"
          >
            SIGN UP
            <i class="fa-solid fa-arrow-right"></i>
          </NuxtLink>

          <!-- DIVIDER -->
          <div class="divider">
            <span></span>
            <p>or</p>
            <span></span>
          </div>

          <!-- SOCIAL SIGN UP -->
          <button type="button" class="social-button">
            <span class="google-icon">G</span>
            Sign up with Google
          </button>

          <button type="button" class="social-button">
            <i class="fa-brands fa-apple apple-icon"></i>
            Sign up with Apple
          </button>

        </div>

      </div>

    </main>

  </div>
</template>

<style scoped>

/* GENERAL */
.signin-page,
.signin-page *,
.signin-page *::before,
.signin-page *::after {
  box-sizing: border-box;
}

.signin-page {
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
  min-height: 516px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 55px 20px;
}

/* SIGN IN CARD */
.signin-card {
  width: 100%;
  max-width: 310px;
  margin: 0 auto;
  background: #ffffff;
  border: 1px solid #e4e7e9;
  border-radius: 3px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

/* TABS */
.signin-tabs {
  width: 100%;
  height: 43px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-bottom: 1px solid #e4e7e9;
}

.signin-tabs a {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0;
  background: #ffffff;
  color: #778087;
  text-decoration: none;
  font-family: Arial, sans-serif;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.signin-tabs a.active {
  color: #191c1f;
}

.signin-tabs a.active::after {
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
  padding: 19px 22px 22px;
}

.form-group {
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-bottom: 14px;
}

.form-group label {
  font-size: 10px;
  font-weight: 500;
  color: #191c1f;
}

.form-group input {
  display: block;
  width: 100%;
  min-width: 0;
  height: 33px;
  padding: 0 10px;
  border: 1px solid #e4e7e9;
  border-radius: 2px;
  outline: none;
  background: #ffffff;
  font-family: Arial, sans-serif;
  font-size: 10px;
  color: #191c1f;
}

.form-group input:focus {
  border-color: #2da5e7;
}

.form-group input::placeholder {
  color: #929fa5;
}

/* PASSWORD */
.password-group {
  margin-bottom: 17px;
}

.label-row {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.label-row a {
  color: #2da5e7;
  text-decoration: none;
  font-size: 10px;
  white-space: nowrap;
}

.password-input {
  position: relative;
  width: 100%;
  min-width: 0;
}

.password-input input {
  width: 100%;
  padding-right: 35px;
}

.password-input button {
  position: absolute;
  right: 9px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  background: transparent;
  color: #191c1f;
  font-size: 13px;
  cursor: pointer;
}

/* CONFIRM PASSWORD */
.confirm-group {
  margin-bottom: 12px;
}

/* TERMS */
.terms {
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: 7px;
  margin: 2px 0 20px;
  color: #5f6c72;
  font-size: 9px;
  line-height: 1.5;
  cursor: pointer;
}

.terms input {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
  margin: 0;
  accent-color: #fa8232;
  cursor: pointer;
}

.terms a {
  color: #2da5e7;
  text-decoration: none;
}

/* SUBMIT BUTTON */
.submit-button {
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

.submit-button:hover {
  background: #e87527;
}

/* DIVIDER */
.divider {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 19px 0 10px;
}

.divider span {
  height: 1px;
  flex: 1;
  background: #e4e7e9;
}

.divider p {
  margin: 0;
  font-size: 10px;
  color: #5f6c72;
}

/* SOCIAL BUTTON */
.social-button {
  position: relative;
  width: 100%;
  height: 33px;
  margin-bottom: 8px;
  padding: 0 30px;
  border: 1px solid #e4e7e9;
  border-radius: 2px;
  background: #ffffff;
  color: #42494d;
  font-family: Arial, sans-serif;
  font-size: 10px;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.social-button:last-child {
  margin-bottom: 0;
}

.social-button:hover {
  border-color: #fa8232;
}

.google-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 14px;
  font-weight: 700;
  color: #4285f4;
}

.apple-icon {
  position: absolute;
  left: 13px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 15px;
  color: #000000;
}

/* RESPONSIVE */
@media (max-width: 480px) {
  .main-content {
    min-height: 480px;
    padding: 40px 15px;
  }

  .signin-card {
    max-width: 340px;
  }

  .form-content {
    padding: 19px 18px 22px;
  }
}

</style>
