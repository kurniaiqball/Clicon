
<template>
  <div class="track-details-page">

    <!-- BREADCRUMB -->
    <div class="breadcrumb">
      <div class="container breadcrumb-content">
        <NuxtLink to="/">
          <i class="fa-solid fa-house"></i>
          Home
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span>Pages</span>

        <i class="fa-solid fa-chevron-right separator"></i>

        <NuxtLink to="/track-order">Track Order</NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current">Details</span>
      </div>
    </div>

    <!-- ORDER DETAILS -->
    <main class="main-content">
      <div class="order-card">

        <!-- ORDER SUMMARY -->
        <section class="order-summary">
          <div class="order-info">
            <h2>#96459761</h2>

            <p>
              4 Products
              <span>·</span>
              Order Placed in 17 Jan, 2021 at 7:32 PM
            </p>
          </div>

          <div class="order-price">
            $1199.00
          </div>
        </section>

        <!-- ORDER PROGRESS -->
        <section class="order-progress">

          <p class="arrival-date">
            Order expected arrival
            <strong>23 Jan, 2021</strong>
          </p>

          <div class="progress-track">

            <div class="progress-line">
              <div class="progress-line-active"></div>
            </div>

            <div class="progress-step completed">
              <div class="step-circle">
                <i class="fa-solid fa-check"></i>
              </div>

              <div class="step-icon placed">
                <i class="fa-solid fa-receipt"></i>
              </div>

              <p>Order Placed</p>
            </div>

            <div class="progress-step active">
              <div class="step-circle"></div>

              <div class="step-icon packaging">
                <i class="fa-solid fa-box"></i>
              </div>

              <p>Packaging</p>
            </div>

            <div class="progress-step">
              <div class="step-circle"></div>

              <div class="step-icon">
                <i class="fa-solid fa-truck"></i>
              </div>

              <p>On The Road</p>
            </div>

            <div class="progress-step">
              <div class="step-circle"></div>

              <div class="step-icon">
                <i class="fa-solid fa-handshake"></i>
              </div>

              <p>Delivered</p>
            </div>

          </div>
        </section>

        <!-- ORDER ACTIVITY -->
        <section class="order-activity">

          <h3>Order Activity</h3>

          <div class="activity-list">

            <div class="activity-item success">
              <div class="activity-icon">
                <i class="fa-solid fa-check-double"></i>
              </div>

              <div class="activity-info">
                <p>
                  Your order has been delivered. Thank you for shopping at Clicon!
                </p>
                <span>23 Jan, 2021 at 7:32 PM</span>
              </div>
            </div>

            <div class="activity-item">
              <div class="activity-icon">
                <i class="fa-regular fa-user"></i>
              </div>

              <div class="activity-info">
                <p>
                  Our delivery man (John Wick) Has picked-up your order for delivery.
                </p>
                <span>23 Jan, 2021 at 2:00 PM</span>
              </div>
            </div>

            <div class="activity-item">
              <div class="activity-icon">
                <i class="fa-solid fa-location-dot"></i>
              </div>

              <div class="activity-info">
                <p>Your order has reached at last mile hub.</p>
                <span>22 Jan, 2021 at 8:00 AM</span>
              </div>
            </div>

            <div class="activity-item">
              <div class="activity-icon">
                <i class="fa-regular fa-map"></i>
              </div>

              <div class="activity-info">
                <p>Your order on the way to (last mile) hub.</p>
                <span>21, 2021 at 5:32 AM</span>
              </div>
            </div>

            <div class="activity-item success">
              <div class="activity-icon">
                <i class="fa-regular fa-circle-check"></i>
              </div>

              <div class="activity-info">
                <p>Your order is successfully verified.</p>
                <span>20 Jan, 2021 at 7:32 PM</span>
              </div>
            </div>

            <div class="activity-item">
              <div class="activity-icon">
                <i class="fa-regular fa-calendar-days"></i>
              </div>

              <div class="activity-info">
                <p>Your order has been confirmed.</p>
                <span>19 Jan, 2021 at 2:61 PM</span>
              </div>
            </div>

          </div>
        </section>

      </div>
    </main>

  </div>
</template>

<style scoped>

/* PAGE */
.track-details-page {
  width: 100%;
  background: #ffffff;
  color: #191c1f;
  font-family: Arial, sans-serif;
}

/* CONTAINER */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* BREADCRUMB */
.breadcrumb {
  width: 100%;
  height: 50px;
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
  color: #5f6c72;
  text-decoration: none;
}

.breadcrumb-content a:hover {
  color: #fa8232;
}

.breadcrumb-content .separator {
  font-size: 9px;
  color: #929fa5;
}

.breadcrumb-content .current {
  color: #2da5e7;
}

/* MAIN CONTENT */
.main-content {
  width: 100%;
  padding: 72px 20px 72px;
  display: flex;
  justify-content: center;
}

/* ORDER CARD */
.order-card {
  width: 100%;
  max-width: 984px;
  border: 1px solid #e4e7e9;
  border-radius: 4px;
  background: #ffffff;
  overflow: hidden;
}

/* ORDER SUMMARY */
.order-summary {
  margin: 22px 22px 0;
  min-height: 104px;
  padding: 18px 24px;
  background: #fffbea;
  border: 1px solid #f4eab4;
  border-radius: 4px;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.order-info h2 {
  margin: 0 0 10px;
  font-size: 16px;
  font-weight: 500;
  color: #191c1f;
}

.order-info p {
  margin: 0;
  font-size: 12px;
  color: #5f6c72;
}

.order-info p span {
  margin: 0 6px;
}

.order-price {
  color: #2da5e7;
  font-size: 22px;
  font-weight: 600;
  white-space: nowrap;
}

/* ORDER PROGRESS */
.order-progress {
  padding: 26px 22px 24px;
}

.arrival-date {
  margin: 0 0 24px;
  font-size: 12px;
  color: #5f6c72;
}

.arrival-date strong {
  color: #191c1f;
  font-weight: 500;
}

/* PROGRESS TRACK */
.progress-track {
  position: relative;
  display: flex;
  justify-content: space-between;
  padding: 0 55px;
}

.progress-line {
  position: absolute;
  top: 9px;
  left: 9%;
  right: 9%;
  height: 6px;
  background: #ffeadb;
  border-radius: 10px;
}

.progress-line-active {
  width: 37%;
  height: 100%;
  background: #fa8232;
  border-radius: 10px;
}

.progress-step {
  position: relative;
  z-index: 1;
  width: 25%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.step-circle {
  width: 16px;
  height: 16px;
  border: 2px solid #fa8232;
  border-radius: 50%;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.progress-step.completed .step-circle {
  background: #fa8232;
  color: #ffffff;
}

.progress-step.completed .step-circle i {
  font-size: 9px;
}

.step-icon {
  margin-top: 25px;
  font-size: 22px;
  color: #ffbd91;
}

.step-icon.placed {
  color: #2db224;
}

.step-icon.packaging {
  color: #fa8232;
}

.progress-step p {
  margin: 13px 0 0;
  font-size: 12px;
  color: #929fa5;
  white-space: nowrap;
}

.progress-step.completed p,
.progress-step.active p {
  color: #191c1f;
}

/* ORDER ACTIVITY */
.order-activity {
  border-top: 1px solid #e4e7e9;
  padding: 25px 22px 24px;
}

.order-activity h3 {
  margin: 0 0 23px;
  font-size: 16px;
  font-weight: 500;
  color: #191c1f;
}

/* ACTIVITY LIST */
.activity-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.activity-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.activity-icon {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  align-items: center;

  background: #eaf7fd;
  border: 1px solid #d4edf9;
  color: #2da5e7;
  font-size: 19px;
}

.activity-item.success .activity-icon {
  background: #e9f8e9;
  border-color: #d5efd5;
  color: #2db224;
}

.activity-info {
  padding-top: 3px;
}

.activity-info p {
  margin: 0 0 8px;
  font-size: 12px;
  line-height: 1.5;
  color: #191c1f;
}

.activity-info span {
  font-size: 12px;
  color: #929fa5;
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .main-content {
    padding: 35px 15px;
  }

  .order-summary {
    margin: 15px 15px 0;
    padding: 15px;
  }

  .order-price {
    font-size: 18px;
  }

  .order-info p {
    line-height: 1.6;
  }

  .order-progress {
    padding: 22px 15px;
  }

  .progress-track {
    padding: 0 10px;
  }

  .progress-line {
    left: 12%;
    right: 12%;
  }

  .progress-step p {
    font-size: 10px;
  }

  .step-icon {
    font-size: 19px;
  }

  .order-activity {
    padding: 22px 15px;
  }
}

@media (max-width: 480px) {
  .breadcrumb-content {
    gap: 7px;
    font-size: 10px;
  }

  .order-summary {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }

  .progress-track {
    padding: 0;
  }

  .progress-step p {
    font-size: 9px;
  }

  .activity-item {
    gap: 12px;
  }

  .activity-icon {
    width: 40px;
    height: 40px;
    font-size: 16px;
  }

  .activity-info p,
  .activity-info span {
    font-size: 11px;
  }
}

</style>
