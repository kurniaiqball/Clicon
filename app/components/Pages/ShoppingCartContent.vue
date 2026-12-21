
<script setup>
const products = [
  {
    id: 1,
    image: '/images/products/tv.png',
    name: '4K UHD LED Smart TV with Chromecast Built-in',
    oldPrice: '$99',
    price: '$70',
    quantity: '01',
    subtotal: '$70'
  },
  {
    id: 2,
    image: '/images/products/set.png',
    name: 'Wired Over-Ear Gaming Headphones with USB',
    oldPrice: '',
    price: '$250',
    quantity: '03',
    subtotal: '$250'
  }
]
</script>

<template>
  <div class="shopping-cart-page">

    <!-- BREADCRUMB -->
    <div class="breadcrumb">
      <div class="container breadcrumb-content">
        <NuxtLink to="/">
          <i class="fa-solid fa-house"></i>
          Home
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current">Shopping Card</span>
      </div>
    </div>

    <!-- MAIN CONTENT -->
    <main class="main-content">
      <div class="cart-layout">

        <!-- LEFT: SHOPPING CART -->
        <section class="cart-card">

          <h2 class="card-title">Shopping Card</h2>

          <!-- TABLE HEADER -->
          <div class="cart-table-header">
            <div class="header-products">PRODUCTS</div>
            <div class="header-price">PRICE</div>
            <div class="header-quantity">QUANTITY</div>
            <div class="header-subtotal">SUB-TOTAL</div>
          </div>

          <!-- PRODUCT LIST -->
          <div class="cart-products">

            <div
              v-for="product in products"
              :key="product.id"
              class="cart-product-row"
            >

              <!-- PRODUCT INFO -->
              <div class="cart-product-info">

                <button class="remove-button" type="button">
                  <i class="fa-regular fa-circle-xmark"></i>
                </button>

                <div class="product-image">
                  <img :src="product.image" :alt="product.name">
                </div>

                <p>{{ product.name }}</p>

              </div>

              <!-- PRICE -->
              <div class="cart-price">
                <span v-if="product.oldPrice" class="old-price">
                  {{ product.oldPrice }}
                </span>

                <span>{{ product.price }}</span>
              </div>

              <!-- QUANTITY -->
              <div class="quantity-box">
                <button type="button">
                  <i class="fa-solid fa-minus"></i>
                </button>

                <span>{{ product.quantity }}</span>

                <button type="button">
                  <i class="fa-solid fa-plus"></i>
                </button>
              </div>

              <!-- SUBTOTAL -->
              <div class="cart-subtotal">
                {{ product.subtotal }}
              </div>

            </div>

          </div>

          <!-- CART FOOTER -->
          <div class="cart-footer">

            <NuxtLink to="/shop" class="return-button">
              <i class="fa-solid fa-arrow-left"></i>
              RETURN TO SHOP
            </NuxtLink>

            <button class="update-button" type="button">
              UPDATE CART
            </button>

          </div>

        </section>

        <!-- RIGHT: CART SUMMARY -->
        <aside class="cart-sidebar">

          <!-- CARD TOTALS -->
          <section class="sidebar-card totals-card">

            <h2 class="card-title">Card Totals</h2>

            <div class="totals-content">

              <div class="total-row">
                <span>Sub-total</span>
                <strong>$320</strong>
              </div>

              <div class="total-row">
                <span>Shipping</span>
                <strong>Free</strong>
              </div>

              <div class="total-row">
                <span>Discount</span>
                <strong>$24</strong>
              </div>

              <div class="total-row">
                <span>Tax</span>
                <strong>$61.99</strong>
              </div>

              <div class="total-divider"></div>

              <div class="total-row final-total">
                <span>Total</span>
                <strong>$357.99 USD</strong>
              </div>

              <button class="checkout-button" type="button">
                PROCEED TO CHECKOUT
                <i class="fa-solid fa-arrow-right"></i>
              </button>

            </div>

          </section>

          <!-- COUPON CODE -->
          <section class="sidebar-card coupon-card">

            <h2 class="card-title">Coupon Code</h2>

            <div class="coupon-content">

              <input
                type="text"
                placeholder="Email address"
              >

              <button class="coupon-button" type="button">
                APPLY COUPON
              </button>

            </div>

          </section>

        </aside>

      </div>
    </main>

  </div>
</template>

<style scoped>

/* GENERAL */
.shopping-cart-page {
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
  height: 54px;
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

.separator {
  font-size: 9px;
  color: #929fa5;
}

.current {
  color: #2da5e7;
}

/* MAIN CONTENT */
.main-content {
  width: 100%;
  padding: 52px 20px 57px;
}

.cart-layout {
  max-width: 954px;
  width: 100%;
  margin: 0 auto;

  display: grid;
  grid-template-columns: minmax(0, 630px) minmax(0, 307px);
  align-items: start;
  gap: 17px;
}

/* CARD */
.cart-card,
.sidebar-card {
  width: 100%;
  border: 1px solid #e4e7e9;
  border-radius: 3px;
  background: #ffffff;
  overflow: hidden;
}

/* CARD TITLE */
.card-title {
  margin: 0;
  padding: 15px 16px;
  font-size: 14px;
  font-weight: 600;
  color: #191c1f;
}

/* TABLE HEADER */
.cart-table-header {
  min-height: 28px;
  display: grid;
  grid-template-columns: 45% 13% 23% 19%;
  align-items: center;
  padding: 0 16px;
  background: #f2f4f5;
  border-top: 1px solid #e4e7e9;
  border-bottom: 1px solid #e4e7e9;
}

.cart-table-header div {
  font-size: 9px;
  font-weight: 500;
  color: #475156;
}

/* PRODUCT ROW */
.cart-product-row {
  min-height: 60px;
  display: grid;
  grid-template-columns: 45% 13% 23% 19%;
  align-items: center;
  padding: 12px 16px;
}

/* PRODUCT INFO */
.cart-product-info {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.remove-button {
  width: 20px;
  height: 25px;
  flex-shrink: 0;
  padding: 0;
  border: none;
  background: transparent;
  color: #929fa5;
  font-size: 15px;
  cursor: pointer;
}

.cart-product-row:nth-child(2) .remove-button {
  color: #ee5858;
}

.product-image {
  width: 55px;
  height: 55px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.cart-product-info p {
  margin: 0;
  font-size: 10px;
  line-height: 1.5;
  color: #191c1f;
}

/* PRICE */
.cart-price {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  font-size: 11px;
  color: #191c1f;
}

.old-price {
  color: #929fa5;
  text-decoration: line-through;
  font-size: 10px;
}

/* QUANTITY */
.quantity-box {
  width: 107px;
  height: 35px;
  border: 1px solid #e4e7e9;
  display: flex;
  align-items: center;
  justify-content: space-around;
}

.quantity-box button {
  width: 27px;
  height: 100%;
  border: none;
  background: transparent;
  color: #191c1f;
  font-size: 10px;
  cursor: pointer;
}

.quantity-box span {
  font-size: 12px;
  color: #5f6c72;
}

/* SUBTOTAL */
.cart-subtotal {
  font-size: 11px;
  font-weight: 500;
  color: #191c1f;
}

/* CART FOOTER */
.cart-footer {
  min-height: 70px;
  padding: 15px 16px;
  border-top: 1px solid #e4e7e9;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.return-button,
.update-button {
  height: 35px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;

  border: 1px solid #2da5e7;
  background: #ffffff;
  color: #2da5e7;
  font-size: 10px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
}

.return-button:hover,
.update-button:hover {
  background: #2da5e7;
  color: #ffffff;
}

/* SIDEBAR */
.cart-sidebar {
  display: flex;
  flex-direction: column;
  gap: 17px;
}

/* TOTALS */
.totals-content {
  padding: 0 16px 16px;
}

.total-row {
  min-height: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
}

.total-row span {
  color: #5f6c72;
}

.total-row strong {
  font-weight: 500;
  color: #191c1f;
}

.total-divider {
  width: 100%;
  height: 1px;
  background: #e4e7e9;
  margin: 8px 0;
}

.final-total {
  min-height: 30px;
  margin-bottom: 9px;
}

.final-total span,
.final-total strong {
  font-size: 12px;
  color: #191c1f;
}

/* CHECKOUT BUTTON */
.checkout-button {
  width: 100%;
  height: 41px;
  padding: 0 12px;
  border: none;
  background: #fa8232;
  color: #ffffff;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 13px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.checkout-button:hover {
  background: #e87527;
}

/* COUPON */
.coupon-content {
  padding: 17px 16px;
  border-top: 1px solid #e4e7e9;
}

.coupon-content input {
  width: 100%;
  height: 33px;
  padding: 0 11px;
  border: 1px solid #e4e7e9;
  outline: none;
  font-size: 10px;
  color: #191c1f;
}

.coupon-content input::placeholder {
  color: #929fa5;
}

.coupon-content input:focus {
  border-color: #2da5e7;
}

.coupon-button {
  height: 35px;
  margin-top: 11px;
  padding: 0 17px;
  border: none;
  background: #2da5e7;
  color: #ffffff;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
}

.coupon-button:hover {
  background: #2484c2;
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .cart-layout {
    grid-template-columns: 1fr;
    max-width: 650px;
  }

  .cart-sidebar {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: start;
  }
}

@media (max-width: 600px) {
  .main-content {
    padding: 30px 12px;
  }

  .cart-layout {
    gap: 15px;
  }

  .cart-card {
    overflow-x: auto;
  }

  .cart-table-header,
  .cart-product-row {
    min-width: 610px;
  }

  .cart-sidebar {
    display: flex;
  }
}

</style>
