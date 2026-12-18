
<template>
  <section class="macbook-section">
    <div class="macbook-banner">

      <!-- CONTENT -->
      <div class="macbook-content">

        <span class="macbook-badge">
          SAVE UP TO $200.00
        </span>

        <h2>Macbook Pro</h2>

        <p>
          Apple M1 Max Chip. 32GB Unified<br>
          Memory, 1TB SSD Storage
        </p>

        <button class="macbook-button">
          SHOP NOW
          <i class="fa-solid fa-arrow-right"></i>
        </button>

      </div>

      <!-- PRICE -->
      <div class="macbook-price">
        $1999
      </div>

      <!-- IMAGE -->
      <img
        src="/images/banners/macbook-pro.png"
        alt="Macbook Pro"
        class="macbook-image"
      />

    </div>
  </section>
</template>

<style scoped>
.macbook-section {
  width: 100%;
  padding: 25px 20px 35px;
  background: #ffffff;
  box-sizing: border-box;
}

.macbook-banner {
  width: 100%;
  max-width: 1200px;
  min-height: 240px;
  margin: auto;

  position: relative;
  overflow: hidden;

  display: flex;
  align-items: center;

  background: #ffe2d1;
  box-sizing: border-box;
}

/* CONTENT */
.macbook-content {
  position: relative;
  z-index: 2;
  padding: 30px 45px;
}

.macbook-badge {
  display: inline-block;
  padding: 6px 9px;

  background: #2da5e9;
  color: #ffffff;

  font-size: 9px;
  font-weight: 600;
}

.macbook-content h2 {
  font-size: 30px;
  font-weight: 600;
  color: #191c1f;

  margin: 10px 0 7px;
}

.macbook-content p {
  font-size: 12px;
  line-height: 1.6;
  color: #555;

  margin: 0 0 15px;
}

/* BUTTON */
.macbook-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 11px 17px;

  background: #fa8232;
  color: #ffffff;

  border: none;

  font-size: 10px;
  font-weight: 600;

  cursor: pointer;
  transition: 0.3s;
}

.macbook-button:hover {
  background: #e66c20;
}

/* PRICE */
.macbook-price {
  position: absolute;
  z-index: 3;

  top: 28px;
  right: 34%;

  width: 48px;
  height: 48px;

  border-radius: 50%;
  border: 2px solid #FFFFFF;

  display: flex;
  align-items: center;
  justify-content: center;

  background: #FFCEAD;
  color: #191c1f;

  font-size: 11px;
  font-weight: 600;

  box-shadow: 0 2px 8px rgb(255, 246, 246);
}

/* IMAGE */
.macbook-image {
  position: absolute;

  right: 25px;
  bottom: 0;

  width: 48%;
  height: 95%;

  object-fit: contain;
  object-position: center bottom;
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .macbook-banner {
    min-height: 210px;
  }

  .macbook-content {
    padding: 25px 20px;
  }

  .macbook-content h2 {
    font-size: 23px;
  }

  .macbook-image {
    width: 45%;
    right: 5px;
  }

  .macbook-price {
    right: 35%;
    top: 15px;
  }
}

@media (max-width: 480px) {
  .macbook-section {
    padding: 20px 12px;
  }

  .macbook-banner {
    min-height: 180px;
  }

  .macbook-content {
    padding: 18px 12px;
  }

  .macbook-content h2 {
    font-size: 18px;
  }

  .macbook-content p {
    font-size: 9px;
  }

  .macbook-image {
    width: 43%;
  }

  .macbook-price {
    width: 38px;
    height: 38px;
    font-size: 9px;
    right: 33%;
  }
}
</style>
