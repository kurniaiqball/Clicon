
<template>
  <section class="hero-section container">

    <!-- HERO BANNER GRID -->
    <div class="hero-grid">

      <!-- MAIN XBOX BANNER -->
      <div class="hero-main">

        <div class="hero-main-content">
          <span class="hero-subtitle">
            THE BEST PLACE TO PLAY
          </span>

          <h1>Xbox Consoles</h1>

          <p>
            Save up to 50% on selected Xbox consoles
            and accessories.
          </p>

          <button class="shop-button">
            SHOP NOW
            <span>→</span>
          </button>
        </div>

        <div class="hero-main-image">
          <img
            src="/images/banners/xbox.png"
            alt="Xbox Console"
          />
        </div>

        <div class="hero-dots">
          <span class="active"></span>
          <span></span>
          <span></span>
        </div>

      </div>

      <!-- RIGHT BANNERS -->
      <div class="hero-side">

        <!-- GOOGLE PIXEL BANNER -->
        <div class="side-banner pixel-banner">

          <div class="side-content">
            <span class="side-label">
              SUMMER SALES
            </span>

            <h2>
              New Google<br />
              Pixel 6 Pro
            </h2>

            <button class="shop-button">
              SHOP NOW →
            </button>
          </div>

          <strong class="disc">29% OFF</strong>

          <div class="side-image pixel-image">
            <img
              src="/images/banners/pixel.png"
              alt="Google Pixel 6 Pro"
            />
          </div>

        </div>

        <!-- XIAOMI EARBUDS BANNER -->
        <div class="side-banner earbuds-banner">

          <div class="side-content">
            <h2>
              Xiaomi<br />
              FlipBuds Pro
            </h2>

            <strong>$299 USD</strong>

            <button class="shop-button">
              SHOP NOW →
            </button>
          </div>

          <div class="side-image earbuds-image">
            <img
              src="/images/banners/earbuds.png"
              alt="Xiaomi FlipBuds Pro"
            />
          </div>

        </div>

      </div>

    </div>

    <!-- SERVICE BENEFITS -->
    <div class="service-benefits">

      <div class="benefit-item">
        <i class="fa-solid fa-box"></i>

        <div>
          <h3>FASTEST DELIVERY</h3>
          <p>Delivery in 24/H</p>
        </div>
      </div>

      <div class="benefit-item">
        <i class="fa-solid fa-trophy"></i>

        <div>
          <h3>24 HOURS RETURN</h3>
          <p>100% money-back guarantee</p>
        </div>
      </div>

      <div class="benefit-item">
        <i class="fa-regular fa-credit-card"></i>

        <div>
          <h3>SECURE PAYMENT</h3>
          <p>Your money is safe</p>
        </div>
      </div>

      <div class="benefit-item">
        <i class="fa-solid fa-headset"></i>

        <div>
          <h3>SUPPORT 24/7</h3>
          <p>Friendly 24/7 customer support</p>
        </div>
      </div>

    </div>

  </section>
</template>

<style scoped>

/* =========================
   HERO SECTION
========================= */

.hero-section {
  width: 100%;
  max-width: 1200px;
  padding: 24px 20px 0;
  margin: 0 auto;
  box-sizing: border-box;
}

/* =========================
   HERO GRID
========================= */

.hero-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 16px;
  align-items: stretch;
}

/* =========================
   MAIN XBOX BANNER
========================= */

.hero-main {
  position: relative;
  min-height: 300px;
  padding: 40px 30px;
  background: #f2f4f5;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero-main-content {
  position: relative;
  z-index: 2;
  width: 52%;
}

.hero-subtitle {
  color: #2484c2;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
}

.hero-main h1 {
  margin: 12px 0;
  font-size: 32px;
  font-weight: 600;
  color: #191c1f;
}

.hero-main p {
  color: #475156;
  font-size: 13px;
  line-height: 1.6;
  max-width: 250px;
}

.hero-main-image {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  width: 48%;
  height: 85%;
}

.hero-main-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* =========================
   BUTTON
========================= */

.shop-button {
  margin-top: 18px;
  padding: 11px 18px;
  border: none;
  background: #fa8232;
  color: white;
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.2s ease;
}

.shop-button:hover {
  background: #e96c20;
}

/* =========================
   SLIDER DOTS
========================= */

.hero-dots {
  position: absolute;
  bottom: 14px;
  left: 30px;
  display: flex;
  gap: 6px;
}

.hero-dots span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #adb7bc;
}

.hero-dots span.active {
  background: #fa8232;
}

/* =========================
   RIGHT BANNERS
========================= */

.hero-side {
  display: grid;
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 16px;
  min-width: 0;
  min-height: 300px;
}

.side-banner {
  position: relative;
  display: flex;
  align-items: center;
  min-width: 0;
  min-height: 0;
  padding: 20px 22px;
  overflow: hidden;
}

/* =========================
   SIDE CONTENT
========================= */

.side-content {
  position: relative;
  z-index: 2;
  width: 57%;
}

.side-content h2 {
  font-size: 18px;
  line-height: 1.25;
  font-weight: 600;
  margin: 8px 0;
}

.side-content strong {
  display: block;
  font-size: 14px;
  font-weight: 700;
}

.side-content .shop-button {
  margin-top: 12px;
  padding: 9px 12px;
  font-size: 10px;
}

/* =========================
   PIXEL BANNER
========================= */

.pixel-banner {
  background: #191c1f;
  color: #ffffff;
}

.pixel-banner .side-label {
  display: block;
  color: #ebc80c;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.pixel-banner .side-content h2 {
  color: #ffffff;
}

/* DISCOUNT BADGE */

.disc {
  position: absolute;
  top: 15px;
  right: 15px;
  z-index: 5;
  background-color: #f5d52b;
  color: #191c1f;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: bold;
  white-space: nowrap;
}

/* PIXEL IMAGE */

.pixel-image {
  position: absolute;
  top: 50%;
  right: 8px;
  transform: translateY(-50%);
  width: 43%;
  height: 90%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.pixel-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  transform: scale(1.08);
}

/* =========================
   EARBUDS BANNER
========================= */

.earbuds-banner {
  position: relative;
  background: #f2f4f5;
  color: #191c1f;
  overflow: hidden;
}

/* TEXT DI KANAN */

.earbuds-banner .side-content {
  position: relative;
  z-index: 2;
  width: 48%;
  margin-left: auto;
}

.earbuds-banner .side-content h2 {
  color: #191c1f;
  font-size: 18px;
  line-height: 1.25;
  font-weight: 600;
  margin: 0 0 8px;
}

.earbuds-banner .side-content strong {
  display: block;
  color: #2da5f3;
  font-size: 14px;
  font-weight: 700;
}

/* GAMBAR DI KIRI */

.earbuds-image {
  position: absolute;
  top: 50%;
  left: 15px;
  transform: translateY(-50%);
  width: 43%;
  height: 90%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.earbuds-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  transform: scale(1.1);
}

/* =========================
   SERVICE BENEFITS
========================= */

.service-benefits {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin-top: 18px;
  border: 1px solid #e5e7eb;
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px 12px;
  border-right: 1px solid #e5e7eb;
}

.benefit-item:last-child {
  border-right: none;
}

.benefit-icon {
  font-size: 22px;
  color: #475156;
}

.benefit-item h3 {
  font-size: 10px;
  font-weight: 700;
  color: #191c1f;
}

.benefit-item p {
  margin-top: 5px;
  font-size: 10px;
  color: #77878f;

  .service-item i {
  font-size: 24px;
  color: #475569;
}
}

/* =========================
   RESPONSIVE TABLET
========================= */

@media (max-width: 900px) {

  .hero-grid {
    grid-template-columns: 1fr;
  }

  .hero-main {
    min-height: 280px;
  }

  .hero-side {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: 160px;
    min-height: auto;
  }

  .service-benefits {
    grid-template-columns: repeat(2, 1fr);
  }

  .benefit-item:nth-child(2) {
    border-right: none;
  }

}

/* =========================
   RESPONSIVE MOBILE
========================= */

@media (max-width: 600px) {

  .hero-main {
    min-height: 250px;
    padding: 24px 16px;
  }

  .hero-main h1 {
    font-size: 23px;
  }

  .hero-main-content {
    width: 55%;
  }

  .hero-main-image {
    right: 5px;
    width: 45%;
  }

  .hero-side {
    grid-template-columns: 1fr;
    grid-template-rows: repeat(2, 155px);
  }

  .side-banner {
    padding: 18px;
  }

  .side-content {
    width: 57%;
  }

  .side-content h2 {
    font-size: 16px;
  }

  .pixel-image {
    width: 43%;
    height: 90%;
  }

  .earbuds-image {
    width: 45%;
    height: 85%;
  }

  .disc {
    top: 10px;
    right: 10px;
    padding: 5px 9px;
    font-size: 10px;
  }

  .service-benefits {
    grid-template-columns: 1fr;
  }

  .benefit-item {
    border-right: none;
    border-bottom: 1px solid #e5e7eb;
  }

  .benefit-item:last-child {
    border-bottom: none;
  }

}

</style>
