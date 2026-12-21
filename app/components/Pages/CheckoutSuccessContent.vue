
<template>
  <div class="success-page">

    <!-- BREADCRUMB -->
    <div class="breadcrumb">
      <div class="container breadcrumb-content">
        <NuxtLink to="/">
          <i class="fa-solid fa-house"></i>
          Home
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <NuxtLink to="/shopping-cart">
          Shopping Card
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current">Checkout</span>
      </div>
    </div>

    <!-- SUCCESS CONTENT -->
    <main class="success-content">

      <!-- SUCCESS ICON -->
      <div class="success-icon">
        <i class="fa-solid fa-check"></i>
      </div>

      <!-- TITLE -->
      <h1>Your order is successfully place</h1>

      <!-- DESCRIPTION -->
      <p>
        Pellentesque sed lectus nec tortor tristique accumsan quis
        dictum risus. Donec volutpat mollis nulla non facilisis.
      </p>

      <!-- ACTION BUTTONS -->
      <div class="success-actions">

        <NuxtLink
          to="/"
          class="dashboard-button"
        >
          <i class="fa-solid fa-layer-group"></i>
          GO TO DASHBOARD
        </NuxtLink>

        <NuxtLink
          to="/track-order/details"
          class="view-order-button"
        >
          VIEW ORDER
          <i class="fa-solid fa-arrow-right"></i>
        </NuxtLink>

      </div>

    </main>

  </div>
</template>

<style scoped>

/* GENERAL */
* {
  box-sizing: border-box;
}

.success-page {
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
  height: 45px;
  background: #f2f4f5;
}

.breadcrumb-content {
  height: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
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

.separator {
  font-size: 8px;
  color: #929fa5;
}

.current {
  color: #2da5e7;
}

/* SUCCESS CONTENT */
.success-content {
  width: 100%;
  min-height: 410px;
  padding: 104px 20px 90px;

  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

/* SUCCESS ICON */
.success-icon {
  width: 55px;
  height: 55px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: 3px solid #2db224;
  border-radius: 50%;

  background: #e8f8e7;
  color: #2db224;

  font-size: 27px;
  margin-bottom: 27px;
}

/* TITLE */
.success-content h1 {
  margin: 0 0 10px;
  font-size: 18px;
  font-weight: 600;
  color: #191c1f;
}

/* DESCRIPTION */
.success-content p {
  max-width: 330px;
  margin: 0;

  font-size: 11px;
  line-height: 1.5;
  color: #5f6c72;
}

/* ACTION BUTTONS */
.success-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 25px;
}

.dashboard-button,
.view-order-button {
  height: 37px;
  padding: 0 18px;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;

  font-size: 10px;
  font-weight: 600;
  text-decoration: none;

  transition: background 0.2s ease;
}

/* DASHBOARD BUTTON */
.dashboard-button {
  border: 1px solid #fa8232;
  background: #ffffff;
  color: #fa8232;
}

.dashboard-button:hover {
  background: #fff3eb;
}

/* VIEW ORDER BUTTON */
.view-order-button {
  border: 1px solid #fa8232;
  background: #fa8232;
  color: #ffffff;
}

.view-order-button:hover {
  background: #e87527;
}

/* RESPONSIVE */
@media (max-width: 550px) {
  .success-content {
    min-height: 380px;
    padding: 90px 15px 70px;
  }

  .success-content h1 {
    font-size: 16px;
  }

  .success-content p {
    font-size: 10px;
  }

  .success-actions {
    flex-direction: column;
    width: 100%;
  }

  .dashboard-button,
  .view-order-button {
    width: 190px;
  }
}

</style>
