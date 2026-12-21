
<script setup>
import SiteHeader from '~/components/Header/SiteHeader.vue'
import SiteNavbar from '~/components/Navbar/SiteNavbar.vue'
import SiteFooter from '~/components/Footer/SiteFooter.vue'

const props = defineProps({
  error: {
    type: Object,
    default: () => ({
      statusCode: 404,
      statusMessage: 'Page Not Found'
    })
  }
})

const goBack = () => {
  if (import.meta.client && window.history.length > 1) {
    window.history.back()
  } else {
    goHome()
  }
}

const goHome = () => {
  clearError({
    redirect: '/'
  })
}
</script>

<template>
  <div class="error-page">

    <!-- HEADER -->
    <SiteHeader />

    <!-- NAVBAR -->
    <SiteNavbar />

    <!-- ERROR CONTENT -->
    <main class="error-content">

      <div class="error-container">

        <!-- ILLUSTRATION -->
        <div class="error-image">
          <img
            src="/images/error.png"
            alt="404 Error Illustration"
          >
        </div>

        <!-- ERROR TEXT -->
        <div class="error-text">

          <span class="error-label">
            ERROR {{ error?.statusCode || 404 }}
          </span>

          <h1>
            {{ error?.statusCode || 404 }}, Page Not Found
          </h1>

          <p>
            Something went wrong. It looks like the page you requested
            could not be found.
            <br>
            The link may be broken or the page may have been removed.
          </p>

        </div>

        <!-- ACTION BUTTONS -->
        <div class="error-actions">

          <button
            type="button"
            class="back-button"
            @click="goBack"
          >
            <i class="fa-solid fa-arrow-left"></i>
            GO BACK
          </button>

          <button
            type="button"
            class="home-button"
            @click="goHome"
          >
            <i class="fa-solid fa-house"></i>
            GO TO HOME
          </button>

        </div>

      </div>

    </main>

    <!-- FOOTER -->
    <SiteFooter />

  </div>
</template>

<style scoped>

/* ========================================
   GENERAL
======================================== */

.error-page,
.error-page * {
  box-sizing: border-box;
}

.error-page {
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
  color: #191c1f;
  font-family: Arial, sans-serif;
}

/* ========================================
   ERROR CONTENT
======================================== */

.error-content {
  width: 100%;
  min-height: 590px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 55px 20px 65px;
}

.error-container {
  width: 100%;
  max-width: 650px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

/* ========================================
   ILLUSTRATION
======================================== */

.error-image {
  width: 100%;
  max-width: 330px;
  height: 270px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 15px;
}

.error-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* ========================================
   ERROR TEXT
======================================== */

.error-text {
  width: 100%;
}

.error-label {
  display: inline-block;
  margin-bottom: 12px;
  padding: 7px 13px;
  border-radius: 3px;
  background: #fff1e8;
  color: #fa8232;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
}

.error-text h1 {
  margin: 0 0 15px;
  color: #191c1f;
  font-size: 27px;
  line-height: 1.35;
  font-weight: 600;
}

.error-text p {
  margin: 0;
  color: #5f6c72;
  font-size: 13px;
  line-height: 1.8;
  font-weight: 400;
}

/* ========================================
   ACTION BUTTONS
======================================== */

.error-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 25px;
}

.back-button,
.home-button {
  min-width: 145px;
  height: 42px;
  padding: 0 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  border-radius: 2px;
  font-family: Arial, sans-serif;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.25s ease;
}

/* BACK BUTTON */

.back-button {
  border: 1px solid #fa8232;
  background: #fa8232;
  color: #ffffff;
}

.back-button:hover {
  background: #e87527;
  border-color: #e87527;
}

/* HOME BUTTON */

.home-button {
  border: 1px solid #fa8232;
  background: #ffffff;
  color: #fa8232;
}

.home-button:hover {
  background: #fa8232;
  color: #ffffff;
}

/* ========================================
   RESPONSIVE
======================================== */

@media (max-width: 768px) {

  .error-content {
    min-height: 520px;
    padding: 45px 20px;
  }

  .error-image {
    max-width: 290px;
    height: 240px;
  }

  .error-text h1 {
    font-size: 24px;
  }

  .error-text p {
    font-size: 12px;
  }

}

@media (max-width: 480px) {

  .error-content {
    min-height: 480px;
    padding: 35px 18px;
  }

  .error-image {
    max-width: 250px;
    height: 210px;
  }

  .error-text h1 {
    font-size: 21px;
  }

  .error-text p {
    font-size: 11px;
  }

  .error-actions {
    width: 100%;
    gap: 9px;
  }

  .back-button,
  .home-button {
    min-width: 0;
    flex: 1;
    height: 40px;
    padding: 0 10px;
    font-size: 10px;
  }

}

@media (max-width: 350px) {

  .error-actions {
    flex-direction: column;
  }

  .back-button,
  .home-button {
    width: 170px;
    flex: none;
  }

}

</style>
