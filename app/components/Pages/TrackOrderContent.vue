
<template>
  <main class="track-order-page">

    <!-- BREADCRUMB -->
    <section class="breadcrumb">
      <div class="container breadcrumb-content">

        <NuxtLink to="/" class="breadcrumb-home">
          <i class="fa-solid fa-house"></i>
          <span>Home</span>
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span>Pages</span>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current-page">Track Order</span>

      </div>
    </section>

    <!-- TRACK ORDER CONTENT -->
    <section class="container track-content">

      <h1>Track Order</h1>

      <p class="description">
        To track your order please enter your order ID in the input field below and press the “Track Order”
        <br class="desktop-break">
        button. this was given to you on your receipt and in the confirmation email you should have received.
      </p>

      <!-- FORM -->
      <div class="track-form">

        <div class="form-group">
          <label for="order-id">Order ID</label>

          <input
            id="order-id"
            type="text"
            placeholder="ID..."
          >
        </div>

        <div class="form-group">
          <label for="billing-email">Billing Email</label>

          <input
            id="billing-email"
            type="email"
            placeholder="Email address"
          >
        </div>

      </div>

     <!-- INFORMATION -->
<div class="order-info">
  <i class="fa-solid fa-circle-info"></i>
  <span>
    Order ID that we sent to you in your email address.
  </span>
</div>

      <!-- TRACK BUTTON -->
      <button type="button" class="track-button">
        TRACK ORDER
        <i class="fa-solid fa-arrow-right"></i>
      </button>

    </section>

  </main>
</template>

<style scoped>

/* =========================
   MAIN PAGE
========================= */

.track-order-page {
  width: 100%;
  min-height: 390px;
  background: #ffffff;
  box-sizing: border-box;
}

.container {
  width: 100%;
  max-width: 1070px;
  margin: 0 auto;
  padding-left: 15px;
  padding-right: 15px;
  box-sizing: border-box;
}

/* =========================
   BREADCRUMB
========================= */

.breadcrumb {
  width: 100%;
  min-height: 58px;

  display: flex;
  align-items: center;

  background: #f2f4f5;
}

.breadcrumb-content {
  display: flex;
  align-items: center;
  gap: 11px;

  color: #5f6c72;
  font-size: 12px;
}

.breadcrumb-home {
  display: flex;
  align-items: center;
  gap: 8px;

  color: #5f6c72;
  text-decoration: none;
}

.breadcrumb-home:hover {
  color: #fa8232;
}

.separator {
  color: #929fa5;
  font-size: 9px;
}

.current-page {
  color: #2da5e7;
}

/* =========================
   TRACK CONTENT
========================= */

.track-content {
  padding-top: 38px;
  padding-bottom: 95px;
}

.track-content h1 {
  margin: 0 0 12px;

  color: #191c1f;
  font-size: 25px;
  font-weight: 600;
}

.description {
  margin: 0 0 20px;

  color: #5f6c72;
  font-size: 13px;
  line-height: 1.6;
}

/* =========================
   FORM
========================= */

.track-form {
  width: 684px;
  max-width: 100%;

  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 19px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  color: #191c1f;
  font-size: 12px;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  height: 35px;

  padding: 0 12px;

  box-sizing: border-box;

  border: 1px solid #e5e7eb;
  border-radius: 0;
  outline: none;

  background: #ffffff;

  color: #191c1f;
  font-family: inherit;
  font-size: 12px;

  transition: border-color 0.2s ease;
}

.form-group input::placeholder {
  color: #929fa5;
}

.form-group input:focus {
  border-color: #fa8232;
}

/* =========================
   ORDER INFORMATION
========================= */

.order-info {
  display: flex;
  align-items: center;
  gap: 7px;

  margin-top: 14px;

  color: #5f6c72;
  font-size: 12px;
}

.order-info i {
  color: #5f6c72;
  font-size: 16px;
}

/* =========================
   TRACK BUTTON
========================= */

.track-button {
  width: 170px;
  height: 45px;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;

  margin-top: 27px;

  border: none;
  border-radius: 2px;

  background: #fa8232;
  color: #ffffff;

  font-family: inherit;
  font-size: 12px;
  font-weight: 600;

  cursor: pointer;
  transition: background 0.2s ease;
}

.track-button:hover {
  background: #e87527;
}

.track-button i {
  font-size: 14px;
}

/* =========================
   RESPONSIVE
========================= */

@media (max-width: 768px) {

  .track-content {
    padding-top: 30px;
    padding-bottom: 65px;
  }

  .track-content h1 {
    font-size: 23px;
  }

  .desktop-break {
    display: none;
  }

}

@media (max-width: 550px) {

  .track-form {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .track-content {
    padding-top: 25px;
    padding-bottom: 50px;
  }

  .description {
    font-size: 12px;
  }

  .track-button {
    width: 100%;
  }

}

</style>
