<script setup>
const paymentMethods = [
  {
    id: 'cash',
    name: 'Cash on Delivery',
    icon: '$',
    class: 'cash-icon'
  },
  {
    id: 'venmo',
    name: 'Venmo',
    icon: 'V',
    class: 'venmo-icon'
  },
  {
    id: 'paypal',
    name: 'Paypal',
    icon: 'P',
    class: 'paypal-icon'
  },
  {
    id: 'amazon',
    name: 'Amazon Pay',
    icon: 'a',
    class: 'amazon-icon'
  },
  {
    id: 'card',
    name: 'Debit/Credit Card',
    icon: '▤',
    class: 'card-icon'
  }
]

const selectedPayment = 'card'

const orderProducts = [
  {
    id: 1,
    image: '/images/products/tv.png',
    name: 'Canon EOS 1500D DSLR Camera Body+ 18-...',
    quantity: '1',
    price: '$70'
  },
  {
    id: 2,
    image: '/images/products/set.png',
    name: 'Wired Over-Ear Gaming Headphones with U...',
    quantity: '3',
    price: '$250'
  }
]
</script>

<template>
  <div class="checkout-page">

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

    <!-- MAIN CONTENT -->
    <main class="main-content">
      <div class="checkout-layout">

        <!-- LEFT COLUMN -->
        <div class="checkout-left">

          <!-- BILLING INFORMATION -->
          <section class="billing-section">

            <h2 class="section-title">
              Billing Information
            </h2>

            <div class="billing-form">

              <!-- USER NAME & COMPANY -->
              <div class="form-row name-row">

                <div class="form-group">
                  <label>User name</label>

                  <div class="name-inputs">
                    <input
                      type="text"
                      placeholder="First name"
                    >

                    <input
                      type="text"
                      placeholder="Last name"
                    >
                  </div>
                </div>

                <div class="form-group">
                  <label>
                    Company Name
                    <span>(Optional)</span>
                  </label>

                  <input type="text">
                </div>

              </div>

              <!-- ADDRESS -->
              <div class="form-group full-width">
                <label>Address</label>
                <input type="text">
              </div>

              <!-- LOCATION -->
              <div class="form-row location-row">

                <div class="form-group">
                  <label>Country</label>

                  <select>
                    <option value="">Select...</option>
                    <option>Indonesia</option>
                    <option>United States</option>
                    <option>Malaysia</option>
                  </select>
                </div>

                <div class="form-group">
                  <label>Region/State</label>

                  <select>
                    <option value="">Select...</option>
                    <option>Central Java</option>
                    <option>West Java</option>
                    <option>East Java</option>
                  </select>
                </div>

                <div class="form-group">
                  <label>City</label>

                  <select>
                    <option value="">Select...</option>
                    <option>Semarang</option>
                    <option>Jakarta</option>
                    <option>Surabaya</option>
                  </select>
                </div>

                <div class="form-group">
                  <label>Zip Code</label>
                  <input type="text">
                </div>

              </div>

              <!-- EMAIL & PHONE -->
              <div class="form-row contact-row">

                <div class="form-group">
                  <label>Email</label>
                  <input type="email">
                </div>

                <div class="form-group">
                  <label>Phone Number</label>
                  <input type="text">
                </div>

              </div>

              <!-- DIFFERENT ADDRESS -->
              <label class="different-address">
                <input type="checkbox">
                <span>Ship into different address</span>
              </label>

            </div>
          </section>

          <!-- PAYMENT OPTION -->
          <section class="payment-card">

            <h2 class="payment-title">
              Payment Option
            </h2>

            <div class="payment-methods">

              <label
                v-for="method in paymentMethods"
                :key="method.id"
                class="payment-method"
              >
                <span
                  class="payment-logo"
                  :class="method.class"
                >
                  {{ method.icon }}
                </span>

                <span class="payment-name">
                  {{ method.name }}
                </span>

                <input
                  type="radio"
                  name="payment"
                  :value="method.id"
                  :checked="method.id === selectedPayment"
                >

                <span class="custom-radio"></span>
              </label>

            </div>

            <!-- CARD INFORMATION -->
            <div class="card-information">

              <div class="form-group">
                <label>Name on Card</label>
                <input type="text">
              </div>

              <div class="form-group">
                <label>Card Number</label>
                <input type="text">
              </div>

              <div class="form-row card-bottom-row">

                <div class="form-group">
                  <label>Expire Date</label>
                  <input
                    type="text"
                    placeholder="DD/YY"
                  >
                </div>

                <div class="form-group">
                  <label>CVC</label>
                  <input type="text">
                </div>

              </div>

            </div>

          </section>

          <!-- ADDITIONAL INFORMATION -->
          <section class="additional-section">

            <h2 class="section-title">
              Additional Information
            </h2>

            <div class="form-group">
              <label>
                Order Notes
                <span>(Optional)</span>
              </label>

              <textarea
                placeholder="Notes about your order, e.g. special notes for delivery"
              ></textarea>
            </div>

          </section>

        </div>

        <!-- RIGHT COLUMN -->
        <aside class="checkout-sidebar">

          <section class="order-summary">

            <h2 class="summary-title">
              Order Summary
            </h2>

            <!-- ORDER PRODUCTS -->
            <div class="summary-products">

              <div
                v-for="product in orderProducts"
                :key="product.id"
                class="summary-product"
              >

                <div class="summary-image">
                  <img
                    :src="product.image"
                    :alt="product.name"
                  >
                </div>

                <div class="summary-product-info">
                  <p>{{ product.name }}</p>

                  <span>
                    {{ product.quantity }} x
                    <strong>{{ product.price }}</strong>
                  </span>
                </div>

              </div>

            </div>

            <!-- PRICE DETAILS -->
            <div class="summary-prices">

              <div class="summary-row">
                <span>Sub-total</span>
                <strong>$320</strong>
              </div>

              <div class="summary-row">
                <span>Shipping</span>
                <strong>Free</strong>
              </div>

              <div class="summary-row">
                <span>Discount</span>
                <strong>$24</strong>
              </div>

              <div class="summary-row">
                <span>Tax</span>
                <strong>$61.99</strong>
              </div>

              <div class="summary-divider"></div>

              <div class="summary-row final-total">
                <span>Total</span>
                <strong>$357.99 USD</strong>
              </div>

            </div>

            <button
              class="place-order-button"
              type="button"
            >
              PLACE ORDER
              <i class="fa-solid fa-arrow-right"></i>
            </button>

          </section>

        </aside>

      </div>
    </main>

  </div>
</template>

<style scoped>

/* ========================================
   GENERAL
======================================== */

*,
*::before,
*::after {
  box-sizing: border-box;
}

.checkout-page {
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

/* ========================================
   BREADCRUMB
======================================== */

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

/* ========================================
   MAIN CONTENT
======================================== */

.main-content {
  width: 100%;
  padding: 44px 20px 43px;
}

.checkout-layout {
  width: 100%;
  max-width: 810px;
  margin: 0 auto;

  display: grid;
  grid-template-columns: minmax(0, 535fr) minmax(0, 261fr);
  gap: 15px;
  align-items: start;
}

.checkout-left,
.checkout-sidebar {
  width: 100%;
  min-width: 0;
}

/* ========================================
   SECTION TITLE
======================================== */

.section-title {
  margin: 0 0 17px;
  font-size: 12px;
  font-weight: 600;
  color: #191c1f;
}

/* ========================================
   FORM
======================================== */

.billing-section,
.billing-form {
  width: 100%;
}

.form-row {
  display: grid;
  gap: 10px;
}

.name-row {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin-bottom: 11px;
}

.name-inputs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.form-group {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 9px;
  font-weight: 600;
  color: #42494d;
}

.form-group label span {
  color: #929fa5;
  font-weight: 400;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  height: 28px;
  padding: 0 10px;

  border: 1px solid #e4e7e9;
  border-radius: 1px;

  background: #ffffff;
  outline: none;

  color: #191c1f;
  font-family: Arial, sans-serif;
  font-size: 9px;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: #2da5e7;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #929fa5;
}

.full-width {
  margin-bottom: 11px;
}

/* ========================================
   LOCATION
======================================== */

.location-row {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin-bottom: 11px;
}

.form-group select {
  appearance: none;

  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23929fa5' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");

  background-repeat: no-repeat;
  background-position: right 8px center;

  padding-right: 23px;
}

/* ========================================
   CONTACT
======================================== */

.contact-row {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin-bottom: 13px;
}

/* ========================================
   DIFFERENT ADDRESS
======================================== */

.different-address {
  display: flex;
  align-items: center;
  gap: 7px;

  margin-bottom: 23px;

  font-size: 9px;
  color: #5f6c72;
  cursor: pointer;
}

.different-address input {
  width: 13px;
  height: 13px;
  margin: 0;
  accent-color: #fa8232;
}

/* ========================================
   PAYMENT CARD
======================================== */

.payment-card {
  width: 100%;
  border: 1px solid #e4e7e9;
  border-radius: 2px;
  overflow: hidden;
}

.payment-title {
  margin: 0;
  padding: 13px 18px;

  border-bottom: 1px solid #e4e7e9;

  font-size: 11px;
  font-weight: 600;
}

/* ========================================
   PAYMENT METHODS
======================================== */

.payment-methods {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  padding: 13px 8px;

  border-bottom: 1px solid #e4e7e9;
}

.payment-method {
  min-width: 0;
  min-height: 61px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;

  border-right: 1px solid #e4e7e9;
  cursor: pointer;
}

.payment-method:last-child {
  border-right: none;
}

.payment-logo {
  height: 23px;

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 21px;
  font-weight: 700;
}

.cash-icon,
.card-icon {
  color: #fa8232;
}

.venmo-icon {
  color: #3d95ce;
  font-style: italic;
}

.paypal-icon {
  color: #003087;
  font-style: italic;
}

.amazon-icon {
  color: #191c1f;
}

.payment-name {
  font-size: 8px;
  font-weight: 600;
  color: #42494d;
  text-align: center;
}

.payment-method input {
  display: none;
}

.custom-radio {
  width: 13px;
  height: 13px;

  border: 1px solid #d8dfe2;
  border-radius: 50%;

  position: relative;
}

.payment-method input:checked + .custom-radio {
  border: 4px solid #fa8232;
}

/* ========================================
   CARD INFORMATION
======================================== */

.card-information {
  padding: 20px 18px 17px;

  display: flex;
  flex-direction: column;
  gap: 11px;
}

.card-information .form-group input {
  height: 28px;
}

.card-bottom-row {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

/* ========================================
   ADDITIONAL INFORMATION
======================================== */

.additional-section {
  margin-top: 26px;
}

.additional-section .section-title {
  margin-bottom: 16px;
}

.additional-section textarea {
  height: 77px;
  padding: 10px;
  resize: none;
  line-height: 1.5;
}

/* ========================================
   ORDER SUMMARY
======================================== */

.order-summary {
  width: 100%;
  padding: 13px 14px 14px;

  border: 1px solid #e4e7e9;
  border-radius: 2px;
}

.summary-title {
  margin: 0 0 16px;
  font-size: 11px;
  font-weight: 600;
}

/* ========================================
   SUMMARY PRODUCTS
======================================== */

.summary-products {
  display: flex;
  flex-direction: column;
  gap: 13px;

  margin-bottom: 13px;
}

.summary-product {
  min-width: 0;

  display: flex;
  align-items: center;
  gap: 10px;
}

.summary-image {
  width: 38px;
  height: 38px;
  flex-shrink: 0;

  display: flex;
  align-items: center;
  justify-content: center;
}

.summary-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.summary-product-info {
  min-width: 0;
  flex: 1;
}

.summary-product-info p {
  margin: 0 0 4px;

  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;

  font-size: 9px;
  color: #191c1f;
}

.summary-product-info span {
  font-size: 9px;
  color: #5f6c72;
}

.summary-product-info strong {
  color: #2da5e7;
  font-weight: 600;
}

/* ========================================
   SUMMARY PRICES
======================================== */

.summary-prices {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;

  font-size: 9px;
}

.summary-row span {
  color: #5f6c72;
}

.summary-row strong {
  color: #191c1f;
  font-weight: 500;
}

.summary-divider {
  height: 1px;
  background: #e4e7e9;
  margin: 5px 0;
}

.final-total {
  margin: 3px 0 12px;
}

.final-total span,
.final-total strong {
  color: #191c1f;
  font-size: 10px;
}

/* ========================================
   PLACE ORDER BUTTON
======================================== */

.place-order-button {
  width: 100%;
  height: 35px;

  border: none;
  background: #fa8232;
  color: #ffffff;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;

  font-size: 9px;
  font-weight: 600;
  cursor: pointer;
}

.place-order-button:hover {
  background: #e87527;
}

/* ========================================
   RESPONSIVE
======================================== */

@media (max-width: 850px) {
  .checkout-layout {
    max-width: 600px;
    grid-template-columns: minmax(0, 1fr);
    gap: 25px;
  }
}

@media (max-width: 550px) {
  .main-content {
    padding: 30px 14px;
  }

  .name-row {
    grid-template-columns: minmax(0, 1fr);
  }

  .location-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .payment-methods {
    padding: 12px 4px;
  }

  .payment-name {
    font-size: 7px;
  }

  .card-information {
    padding: 16px 12px;
  }
}

</style>