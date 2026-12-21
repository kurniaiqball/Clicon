
<template>
  <div class="verification-page">

    <!-- BREADCRUMB -->
    <div class="breadcrumb">
      <div class="container breadcrumb-content">
        <NuxtLink to="/">
          <i class="fa-solid fa-house"></i>
          Home
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <NuxtLink to="/sign-up">
          Sign Up
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current">Email Verification</span>
      </div>
    </div>

    <!-- MAIN CONTENT -->
    <main class="main-content">

      <div class="verification-card">

        <!-- TITLE -->
        <div class="card-heading">
          <h2>Verify Your Email Address</h2>

          <p>
            Nam ultricies lectus a risus blandit elementum.
            <br>
            Quisque arcu arcu, tristique a eu in diam.
          </p>
        </div>

        <!-- VERIFICATION FORM -->
        <div class="form-group">

          <div class="label-row">
            <label>Verification Code</label>

            <a href="#" @click.prevent>
              Resend Code
            </a>
          </div>

          <input type="text">
        </div>

        <!-- VERIFY BUTTON -->
        <button type="button" class="verify-button">
          VERIFY ME
          <i class="fa-solid fa-arrow-right"></i>
        </button>

      </div>

    </main>

  </div>
</template>

<style scoped>

/* =================================
   GENERAL
================================= */

.verification-page,
.verification-page *,
.verification-page *::before,
.verification-page *::after {
  box-sizing: border-box;
}

.verification-page {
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

/* =================================
   BREADCRUMB
================================= */

.breadcrumb {
  width: 100%;
  height: 57px;
  background: #f2f4f5;
}

.breadcrumb-content {
  height: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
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
  font-size: 9px;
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
  min-height: 398px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 45px 20px;
}

/* =================================
   VERIFICATION CARD
================================= */

.verification-card {
  width: 100%;
  max-width: 330px;
  padding: 26px 24px 24px;
  background: #ffffff;
  border: 1px solid #e4e7e9;
  border-radius: 4px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
}

/* =================================
   CARD HEADING
================================= */

.card-heading {
  width: 100%;
  text-align: center;
  margin-bottom: 20px;
}

.card-heading h2 {
  margin: 0 0 11px;
  color: #191c1f;
  font-size: 15px;
  font-weight: 600;
}

.card-heading p {
  margin: 0;
  color: #5f6c72;
  font-size: 11px;
  line-height: 1.5;
}

/* =================================
   FORM
================================= */

.form-group {
  width: 100%;
  margin-bottom: 18px;
}

.label-row {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.label-row label {
  color: #191c1f;
  font-size: 11px;
  font-weight: 500;
}

.label-row a {
  color: #2da5e7;
  font-size: 11px;
  text-decoration: none;
  white-space: nowrap;
}

.label-row a:hover {
  color: #fa8232;
}

.form-group input {
  display: block;
  width: 100%;
  height: 35px;
  padding: 0 10px;
  border: 1px solid #e4e7e9;
  border-radius: 2px;
  outline: none;
  background: #ffffff;
  color: #191c1f;
  font-family: Arial, sans-serif;
  font-size: 12px;
}

.form-group input:focus {
  border-color: #2da5e7;
}

/* =================================
   VERIFY BUTTON
================================= */

.verify-button {
  width: 100%;
  height: 38px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  padding: 0 10px;
  border: none;
  border-radius: 1px;
  background: #fa8232;
  color: #ffffff;
  font-family: Arial, sans-serif;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;
}

.verify-button:hover {
  background: #e87527;
}

/* =================================
   RESPONSIVE
================================= */

@media (max-width: 480px) {
  .main-content {
    min-height: 380px;
    padding: 40px 15px;
  }

  .verification-card {
    max-width: 360px;
    padding: 24px 18px;
  }

  .breadcrumb-content {
    gap: 7px;
    font-size: 10px;
  }
}

</style>
