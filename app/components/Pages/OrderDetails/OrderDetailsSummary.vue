
<script setup>
const emit = defineEmits(['open-rating'])
</script>

<template>
  <section class="order-summary">

    <!-- HEADER -->
    <div class="summary-header">
      <div class="summary-title">
        <NuxtLink to="/order-history" class="back-button">
          <i class="fa-solid fa-arrow-left"></i>
        </NuxtLink>

        <h2>ORDER DETAILS</h2>
      </div>

      <button
        type="button"
        class="rating-button"
        @click="emit('open-rating')"
      >
        Leave a Rating
        <i class="fa-solid fa-plus"></i>
      </button>
    </div>

    <!-- ORDER INFORMATION -->
    <div class="order-information">

      <div class="order-info-left">
        <h3>#96459761</h3>
        <p>4 Products</p>
      </div>

      <div class="order-info-right">
        <span>$1199.00</span>
      </div>

      <div class="order-date">
        <p>Order placed on Jan 17, 2021</p>
        <p>Order expected arrival <strong>Jan 23, 2021</strong></p>
      </div>

    </div>

    <!-- ORDER TRACKING -->
    <div class="order-tracking">

      <div class="tracking-line">
        <div class="tracking-progress"></div>
      </div>

      <div class="tracking-step completed">
        <div class="step-icon">
          <i class="fa-solid fa-check"></i>
        </div>
        <p>Order Placed</p>
      </div>

      <div class="tracking-step completed">
        <div class="step-icon">
          <i class="fa-solid fa-box"></i>
        </div>
        <p>Packaging</p>
      </div>

      <div class="tracking-step completed">
        <div class="step-icon">
          <i class="fa-solid fa-truck"></i>
        </div>
        <p>On The Road</p>
      </div>

      <div class="tracking-step completed">
        <div class="step-icon">
          <i class="fa-solid fa-handshake"></i>
        </div>
        <p>Delivered</p>
      </div>

    </div>

  </section>
</template>

<style scoped>
.order-summary {
  width: 100%;
  background: #ffffff;
  border: 1px solid #e4e7e9;
  box-sizing: border-box;
}

.summary-header {
  min-height: 60px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  border-bottom: 1px solid #e4e7e9;
}

.summary-title {
  display: flex;
  align-items: center;
  gap: 15px;
}

.back-button {
  color: #191c1f;
  font-size: 16px;
  text-decoration: none;
}

.summary-title h2 {
  margin: 0;
  color: #191c1f;
  font-size: 16px;
  font-weight: 500;
}

.rating-button {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  border: none;
  background: transparent;
  color: #fa8232;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}

.rating-button i {
  font-size: 13px;
}

.order-information {
  margin: 20px;
  padding: 20px;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px;
  background: #fff8f4;
}

.order-info-left h3 {
  margin: 0 0 7px;
  color: #191c1f;
  font-size: 20px;
  font-weight: 600;
}

.order-info-left p {
  margin: 0;
  color: #5f6c72;
  font-size: 13px;
}

.order-info-right {
  display: flex;
  align-items: center;
}

.order-info-right span {
  color: #2da5e7;
  font-size: 22px;
  font-weight: 600;
}

.order-date {
  grid-column: 1 / -1;
  margin-top: 12px;
}

.order-date p {
  margin: 5px 0;
  color: #5f6c72;
  font-size: 12px;
}

.order-date strong {
  color: #191c1f;
  font-weight: 500;
}

.order-tracking {
  position: relative;
  margin: 35px 20px 25px;
  display: flex;
  justify-content: space-between;
}

.tracking-line {
  position: absolute;
  top: 13px;
  left: 12%;
  right: 12%;
  height: 2px;
  background: #e4e7e9;
}

.tracking-progress {
  width: 100%;
  height: 100%;
  background: #fa8232;
}

.tracking-step {
  position: relative;
  z-index: 1;
  width: 25%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.step-icon {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #fa8232;
  border-radius: 50%;
  background: #ffffff;
  color: #fa8232;
  font-size: 11px;
}

.tracking-step p {
  margin: 12px 0 0;
  color: #5f6c72;
  font-size: 12px;
}

.tracking-step.completed .step-icon {
  background: #ffffff;
  color: #fa8232;
}

@media (max-width: 600px) {
  .summary-header {
    padding: 0 12px;
  }

  .summary-title {
    gap: 9px;
  }

  .summary-title h2 {
    font-size: 13px;
  }

  .rating-button {
    font-size: 11px;
  }

  .order-information {
    margin: 12px;
    padding: 15px;
  }

  .order-info-right span {
    font-size: 18px;
  }

  .order-tracking {
    margin: 25px 10px;
  }

  .tracking-step p {
    font-size: 10px;
  }
}
</style>
