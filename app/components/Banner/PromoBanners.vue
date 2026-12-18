
<template>
  <section class="promo-banners">
    <div class="promo-container">

      <!-- APPLE HOMEPOD -->
      <div class="promo-card apple-card">

        <div class="promo-text">
          <span class="promo-badge blue-badge">
            INTRODUCING
          </span>

          <h2>New Apple<br>Homepod Mini</h2>

          <p>
            Jam-packed with innovation,<br>
            HomePod mini delivers unexpectedly.
          </p>

          <button class="promo-button">
            SHOP NOW
            <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        <img
          src="/images/banners/bunder.png"
          alt="Apple HomePod Mini"
          class="apple-image"
        />

      </div>

      <!-- XIAOMI MI 11 ULTRA -->
      <div class="promo-card xiaomi-card">

        <div class="promo-text">
          <span class="promo-badge yellow-badge">
            INTRODUCING NEW
          </span>

          <h2>Xiaomi Mi 11 Ultra<br>12GB+256GB</h2>

          <p>
            *Data provided by internal<br>
            laboratories. Industry measurement.
          </p>

          <button class="promo-button">
            SHOP NOW
            <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        <div class="price-badge">
          $590
        </div>

        <img
          src="/images/banners/xiaomi.png"
          alt="Xiaomi Mi 11 Ultra"
          class="xiaomi-image"
        />

      </div>

    </div>
  </section>
</template>

<style scoped>

/* SECTION */
.promo-banners {
  width: 100%;
  padding: 25px 0 35px;
  background: #ffffff;
  box-sizing: border-box;
}

/* CONTAINER */
.promo-container {
  width: 100%;
  max-width: 1200px;
  padding: 0 20px;
  margin: 0 auto;
  box-sizing: border-box;

  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
}

/* PROMO CARD */
.promo-card {
  min-width: 0;
  height: 185px;
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
}

/* APPLE CARD */
.apple-card {
  background: #f1f2f4;
  color: #191c1f;
}

/* XIAOMI CARD */
.xiaomi-card {
  background: #191c1f;
  color: #ffffff;
}

/* TEXT */
.promo-text {
  position: relative;
  z-index: 2;
  padding: 22px 25px;
}

.promo-badge {
  display: inline-block;
  padding: 5px 8px;
  font-size: 8px;
  font-weight: 600;
  margin-bottom: 8px;
}

.blue-badge {
  background: #2da5e9;
  color: #ffffff;
}

.yellow-badge {
  background: #f5d94e;
  color: #191c1f;
}

.promo-text h2 {
  font-size: 18px;
  line-height: 1.25;
  font-weight: 600;
  margin: 0 0 7px;
}

.promo-text p {
  font-size: 9px;
  line-height: 1.5;
  color: #777777;
  margin: 0 0 10px;
}

.xiaomi-card .promo-text p {
  color: #b5b5b5;
}

/* BUTTON */
.promo-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  border: none;
  background: #fa8232;
  color: #ffffff;
  font-size: 9px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

.promo-button:hover {
  background: #e66c20;
}

.promo-button i {
  font-size: 10px;
}

/* APPLE IMAGE */
.apple-image {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 42%;
  height: 90%;
  object-fit: contain;
}

/* XIAOMI IMAGE */
.xiaomi-image {
  position: absolute;
  right: 12px;
  bottom: 0;
  width: 43%;
  height: 100%;
  object-fit: contain;
  object-position: center bottom;
}

/* PRICE */
.price-badge {
  position: absolute;
  top: 13px;
  right: 15px;
  z-index: 3;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #2da5e9;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 600;
}

/* TABLET */
@media (max-width: 768px) {
  .promo-container {
    grid-template-columns: 1fr;
  }

  .promo-card {
    height: 185px;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .promo-container {
    padding: 0 20px;
    gap: 12px;
  }

  .promo-card {
    height: 175px;
  }

  .promo-text {
    padding: 18px 15px;
  }

  .promo-text h2 {
    font-size: 16px;
  }

  .promo-text p {
    font-size: 8px;
  }

  .promo-button {
    padding: 8px 11px;
    font-size: 8px;
  }

  .apple-image {
    width: 40%;
    right: 5px;
  }

  .xiaomi-image {
    width: 40%;
    right: 5px;
  }

  .price-badge {
    width: 40px;
    height: 40px;
    font-size: 10px;
    right: 10px;
  }
}

</style>
