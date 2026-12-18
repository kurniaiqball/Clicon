
<template>
  <footer class="site-footer">

    <div class="footer-container">

      <!-- STORE INFORMATION -->
      <div class="footer-column store-column">

        <h2 class="footer-logo">
          <i class="fa-solid fa-bag-shopping"></i>
          clicon
        </h2>

        <p class="footer-description">
          Customer Supports:
        </p>

        <h3 class="footer-phone">
          (629) 555-0129
        </h3>

        <p class="footer-address">
          4517 Washington Ave.<br>
          Manchester, Kentucky 39495
        </p>

        <a href="mailto:info@clicon.com" class="footer-email">
          info@clicon.com
        </a>

      </div>

      <!-- TOP CATEGORY -->
      <div class="footer-column">

        <h3>TOP CATEGORY</h3>

        <ul>
          <li><a href="/products?category=computer">Computer & Laptop</a></li>
          <li><a href="/products?category=smartphone">SmartPhone</a></li>
          <li><a href="/products?category=headphone">Headphone</a></li>
          <li><a href="/products?category=accessories">Accessories</a></li>
          <li><a href="/products?category=camera">Camera & Photo</a></li>
          <li><a href="/products?category=tv">TV & Homes</a></li>
        </ul>

        <a href="/categories" class="footer-browse">
          Browse All Product
          <i class="fa-solid fa-arrow-right"></i>
        </a>

      </div>

      <!-- QUICK LINKS -->
      <div class="footer-column">

        <h3>QUICK LINKS</h3>

        <ul>
          <li><a href="/products">Shop Product</a></li>
          <li><a href="/cart">Shopping Cart</a></li>
          <li><a href="/wishlist">Wishlist</a></li>
          <li><a href="/compare">Compare</a></li>
          <li><a href="/track-order">Track Order</a></li>
          <li><a href="/customer-support">Customer Help</a></li>
          <li><a href="/about">About Us</a></li>
        </ul>

      </div>

      <!-- DOWNLOAD APP -->
      <div class="footer-column">

        <h3>DOWNLOAD APP</h3>

        <a href="#" class="download-card">
          <i class="fa-brands fa-google-play"></i>
          <span>
            <small>Get it now</small>
            Google Play
          </span>
        </a>

        <a href="#" class="download-card">
          <i class="fa-brands fa-apple"></i>
          <span>
            <small>Download on the</small>
            App Store
          </span>
        </a>

      </div>

      <!-- POPULAR TAG -->
      <div class="footer-column">

        <h3>POPULAR TAG</h3>

        <div class="footer-tags">
          <a href="/products?tag=game">Game</a>
          <a href="/products?tag=iphone">iPhone</a>
          <a href="/products?tag=tv">TV</a>
          <a href="/products?tag=laptop">Laptop</a>
          <a href="/products?tag=macbook">Macbook</a>
          <a href="/products?tag=ssd">SSD</a>
          <a href="/products?tag=graphics-card">Graphics Card</a>
          <a href="/products?tag=power-bank">Power Bank</a>
          <a href="/products?tag=smart-tv">Smart TV</a>
          <a href="/products?tag=speaker">Speaker</a>
        </div>

      </div>

    </div>

    <!-- COPYRIGHT -->
    <div class="footer-bottom">
      <p>
        Clicon eCommerce Template © 2026. Design by Template
      </p>
    </div>

  </footer>
</template>

<style scoped>
/* FOOTER */
.site-footer {
  width: 100%;
  background: #191c1f;
  color: #ffffff;
}

/* CONTAINER */
.footer-container {
  width: 100%;
  max-width: 1200px;
  margin: auto;
  padding: 45px 20px;

  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1fr 1.2fr;
  gap: 25px;

  box-sizing: border-box;
}

/* COLUMN */
.footer-column {
  min-width: 0;
}

.footer-column h3 {
  font-size: 12px;
  font-weight: 600;
  margin: 5px 0 18px;
  color: #ffffff;
}

/* LOGO */
.footer-logo {
  display: flex;
  align-items: center;
  gap: 8px;

  font-size: 25px;
  font-weight: 700;
  margin: 0 0 20px;
}

.footer-logo i {
  color: #fa8232;
}

/* STORE INFORMATION */
.footer-description {
  font-size: 11px;
  color: #adb7bc;
  margin: 0 0 7px;
}

.footer-phone {
  font-size: 17px;
  font-weight: 600;
  margin: 0 0 12px;
}

.footer-address {
  font-size: 10px;
  line-height: 1.7;
  color: #adb7bc;
  margin: 0 0 12px;
}

.footer-email {
  color: #ffffff;
  font-size: 11px;
  text-decoration: none;
}

/* LINKS */
.footer-column ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-column ul li {
  margin-bottom: 12px;
}

.footer-column ul a {
  color: #929fa5;
  font-size: 10px;
  text-decoration: none;
  transition: 0.3s;
}

.footer-column ul a:hover,
.footer-email:hover {
  color: #fa8232;
}

/* BROWSE */
.footer-browse {
  display: inline-flex;
  align-items: center;
  gap: 7px;

  color: #e8b34a;
  font-size: 10px;
  font-weight: 600;
  text-decoration: none;
  margin-top: 3px;
}

/* DOWNLOAD APP */
.download-card {
  display: flex;
  align-items: center;
  gap: 12px;

  padding: 11px;
  margin-bottom: 10px;

  background: #303639;
  color: #ffffff;
  text-decoration: none;

  transition: 0.3s;
}

.download-card:hover {
  background: #41494d;
}

.download-card i {
  font-size: 22px;
}

.download-card span {
  display: flex;
  flex-direction: column;
  gap: 3px;

  font-size: 11px;
  font-weight: 600;
}

.download-card small {
  font-size: 8px;
  font-weight: 400;
  color: #adb7bc;
}

/* POPULAR TAGS */
.footer-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.footer-tags a {
  padding: 6px 9px;

  border: 1px solid #4b5357;
  color: #adb7bc;

  font-size: 9px;
  text-decoration: none;

  transition: 0.3s;
}

.footer-tags a:hover {
  background: #fa8232;
  border-color: #fa8232;
  color: #ffffff;
}

/* COPYRIGHT */
.footer-bottom {
  border-top: 1px solid #303639;
  padding: 18px 15px;
  text-align: center;
}

.footer-bottom p {
  font-size: 10px;
  color: #929fa5;
  margin: 0;
}

/* TABLET */
@media (max-width: 900px) {
  .footer-container {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 30px 20px;
  }
}

/* MOBILE */
@media (max-width: 550px) {
  .footer-container {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 35px 15px;
    gap: 25px 15px;
  }

  .store-column {
    grid-column: span 2;
  }

  .footer-logo {
    font-size: 23px;
  }
}
</style>
