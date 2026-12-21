
<template>
  <div class="forgot-password-page">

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

        <NuxtLink to="/sign-in">
          Sign In
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current">Forget Password</span>

      </div>
    </div>

    <!-- MAIN CONTENT -->
    <main class="main-content">

      <div class="forgot-card">

        <h2 class="card-title">Forget Password</h2>

        <p class="card-description">
          Enter the email address or mobile phone number
          associated with your Clicon account.
        </p>

        <!-- EMAIL FORM -->
        <div class="forgot-form">

          <div class="form-group">
            <label>Email Address</label>

            <input
              type="email"
              placeholder=""
            >
          </div>

          <NuxtLink to="/reset-password" class="send-code-button">
  SEND CODE
  <i class="fa-solid fa-arrow-right"></i>
</NuxtLink>
        </div>

        <!-- ACCOUNT LINKS -->
        <div class="account-links">

          <p>
            Already have account?
            <NuxtLink to="/sign-in">Sign In</NuxtLink>
          </p>

          <p>
            Don't have account?
            <NuxtLink to="/sign-up">Sign Up</NuxtLink>
          </p>

        </div>

        <!-- CUSTOMER SERVICE -->
        <div class="customer-service">
          <p>
            You may contact
            <a href="#" @click.prevent>Customer Service</a>
            for help restoring access to your account.
          </p>
        </div>

      </div>

    </main>

  </div>
</template>

<style scoped>

/* =================================
   GENERAL
================================= */

.forgot-password-page,
.forgot-password-page *,
.forgot-password-page *::before,
.forgot-password-page *::after {
  box-sizing: border-box;
}

.forgot-password-page {
  width: 100%;
  background: #ffffff;
  color: #191c1f;
  font-family: Arial, sans-serif;
}

/* =================================
   CONTAINER
================================= */

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* =================================
   BREADCRUMB
================================= */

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

/* =================================
   MAIN CONTENT
================================= */

.main-content {
  width: 100%;
  min-height: 494px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 45px 20px;
}

/* =================================
   FORGOT PASSWORD CARD
================================= */

.forgot-card {
  width: 100%;
  max-width: 311px;
  padding: 24px 22px 23px;
  background: #ffffff;
  border: 1px solid #e4e7e9;
  border-radius: 3px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
}

/* TITLE */

.card-title {
  margin: 0 0 10px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  color: #191c1f;
}

/* DESCRIPTION */

.card-description {
  margin: 0 0 19px;
  text-align: center;
  font-size: 10px;
  line-height: 1.5;
  color: #5f6c72;
}

/* =================================
   FORM
================================= */

.forgot-form {
  width: 100%;
}

.form-group {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-bottom: 17px;
}

.form-group label {
  font-size: 10px;
  font-weight: 500;
  color: #191c1f;
}

.form-group input {
  display: block;
  width: 100%;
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

/* SEND BUTTON */

.send-button {
  width: 100%;
  height: 36px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border: none;
  border-radius: 1px;
  background: #fa8232;
  color: #ffffff;
  font-family: Arial, sans-serif;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;
}

.send-button:hover {
  background: #e87527;
}

/* =================================
   ACCOUNT LINKS
================================= */

.account-links {
  margin-top: 17px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.account-links p {
  margin: 0;
  font-size: 10px;
  color: #5f6c72;
}

.account-links a {
  color: #2da5e7;
  text-decoration: none;
}

.account-links a:hover {
  color: #fa8232;
}

/* =================================
   CUSTOMER SERVICE
================================= */

.customer-service {
  margin-top: 19px;
  padding-top: 17px;
  border-top: 1px solid #e4e7e9;
}

.customer-service p {
  margin: 0;
  font-size: 10px;
  line-height: 1.5;
  color: #5f6c72;
}

.customer-service a {
  color: #fa8232;
  text-decoration: none;
}

.customer-service a:hover {
  text-decoration: underline;
}

.send-code-button {
  width: 100%;
  height: 37px;
  border: none;
  background: #fa8232;
  color: #ffffff;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
}

.send-code-button:hover {
  background: #e87527;
}


/* =================================
   RESPONSIVE
================================= */

@media (max-width: 480px) {
  .main-content {
    min-height: 460px;
    padding: 40px 15px;
  }

  .forgot-card {
    max-width: 340px;
    padding: 24px 20px;
  }
}

</style>
