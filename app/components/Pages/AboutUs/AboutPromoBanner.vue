
<script setup>
const goToShop = () => {
  navigateTo('/shop')
}
</script>

<template>
  <section class="about-promo-section">
    <div class="about-promo-container">

      <!-- LEFT CONTENT -->
      <div class="promo-content">

        <span class="promo-label">
          SAVE UP TO 50% OFF
        </span>

        <h2>
          New Arrival
          <br>
          Electronics Collection
        </h2>

        <p>
          Explore the latest electronics products with amazing deals
          and special discounts.
        </p>

        <button
          type="button"
          class="promo-button"
          @click="goToShop"
        >
          SHOP NOW
          <i class="fa-solid fa-arrow-right"></i>
        </button>

      </div>

      <!-- RIGHT IMAGE -->
      <div class="promo-image">
        <img
          src="/images/banners/bunder.png"
          alt="Electronics Collection"
        >
      </div>

    </div>
  </section>
</template>

<style scoped>

/* SECTION */
.about-promo-section {
  width: 100%;
  padding: 35px 20px;
  background: #ffffff;
  box-sizing: border-box;
}

/* CONTAINER */
.about-promo-container {
  width: 100%;
  max-width: 1160px;
  min-height: 260px;
  margin: 0 auto;
  padding: 30px 45px;

  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 30px;

  background: #f2f4f5;
  overflow: hidden;
  box-sizing: border-box;
}

/* CONTENT */
.promo-content {
  width: 100%;
  max-width: 430px;
}

.promo-label {
  display: inline-block;
  margin-bottom: 12px;
  padding: 6px 10px;

  background: #2da5e9;
  color: #ffffff;

  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.promo-content h2 {
  margin: 0 0 12px;

  color: #191c1f;
  font-size: 28px;
  line-height: 1.25;
  font-weight: 600;
}

.promo-content p {
  max-width: 360px;
  margin: 0 0 18px;

  color: #5f6c72;
  font-size: 12px;
  line-height: 1.7;
}

/* BUTTON */
.promo-button {
  height: 38px;
  padding: 0 17px;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  border: none;
  border-radius: 2px;

  background: #fa8232;
  color: #ffffff;

  font-size: 10px;
  font-weight: 700;

  cursor: pointer;
  transition: 0.25s ease;
}

.promo-button:hover {
  background: #e87527;
}

.promo-button i {
  font-size: 11px;
}

/* IMAGE */
.promo-image {
  width: 100%;
  height: 210px;

  display: flex;
  align-items: center;
  justify-content: center;
}

.promo-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* TABLET */
@media (max-width: 768px) {
  .about-promo-container {
    padding: 25px;
    gap: 15px;
  }

  .promo-content h2 {
    font-size: 23px;
  }

  .promo-image {
    height: 180px;
  }
}

/* MOBILE */
@media (max-width: 550px) {
  .about-promo-section {
    padding: 25px 15px;
  }

  .about-promo-container {
    grid-template-columns: 1fr;
    padding: 25px 20px;
    gap: 20px;
  }

  .promo-content {
    max-width: 100%;
  }

  .promo-content h2 {
    font-size: 24px;
  }

  .promo-image {
    height: 190px;
  }
}

</style>
