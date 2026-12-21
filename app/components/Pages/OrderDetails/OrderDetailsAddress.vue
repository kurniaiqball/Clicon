
<script setup>
const billing = {
  name: 'Kevin Gilbert',
  address: 'East Tajuri Bazar, Word No. 04, Road No. 13/x, House no. 1320/C, Flat No. 5D, Dhaka-1200, Bangladesh',
  phone: '+1-202-555-0118',
  email: 'kevin.gilbert@gmail.com'
}

const shipping = {
  name: 'Kevin Gilbert',
  address: 'East Tajuri Bazar, Word No. 04, Road No. 13/x, House no. 1320/C, Flat No. 5D, Dhaka-1200, Bangladesh',
  phone: '+1-202-555-0118',
  email: 'kevin.gilbert@gmail.com'
}

const notes = 'Donec ac vehicula turpis. Aenean sagittis est eu arcu ornare, eget venenatis purus lobortis. Aliquam erat volutpat. Aliquam magna odio.'
</script>

<template>
  <section class="order-address">

    <!-- BILLING ADDRESS -->
    <div class="address-column">

      <h2>Billing Address</h2>

      <h3>{{ billing.name }}</h3>

      <p class="address-text">
        {{ billing.address }}
      </p>

      <p>
        <strong>Phone Number:</strong>
        {{ billing.phone }}
      </p>

      <p>
        <strong>Email:</strong>
        {{ billing.email }}
      </p>

    </div>

    <!-- SHIPPING ADDRESS -->
    <div class="address-column">

      <h2>Shipping Address</h2>

      <h3>{{ shipping.name }}</h3>

      <p class="address-text">
        {{ shipping.address }}
      </p>

      <p>
        <strong>Phone Number:</strong>
        {{ shipping.phone }}
      </p>

      <p>
        <strong>Email:</strong>
        {{ shipping.email }}
      </p>

    </div>

    <!-- ORDER NOTES -->
    <div class="address-column notes-column">

      <h2>Order Notes</h2>

      <p class="notes-text">
        {{ notes }}
      </p>

    </div>

  </section>
</template>

<style scoped>
.order-address {
  width: 100%;
  padding: 18px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  box-sizing: border-box;
  background: #ffffff;
  border-top: 1px solid #e5e7eb;
}

/* COLUMN */
.address-column {
  min-width: 0;
  padding: 0 15px;
  border-right: 1px solid #e5e7eb;
}

.address-column:first-child {
  padding-left: 0;
}

.address-column:last-child {
  padding-right: 0;
  border-right: none;
}

/* HEADING */
.address-column h2 {
  margin: 0 0 15px;
  color: #191c1f;
  font-size: 13px;
  font-weight: 600;
}

.address-column h3 {
  margin: 0 0 9px;
  color: #191c1f;
  font-size: 10px;
  font-weight: 600;
}

/* TEXT */
.address-column p {
  margin: 0 0 8px;
  color: #5f6c72;
  font-size: 10px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.address-column p strong {
  color: #191c1f;
  font-weight: 500;
}

.address-column .address-text {
  margin-bottom: 9px;
}

.notes-column .notes-text {
  line-height: 1.6;
}

/* TABLET */
@media (max-width: 768px) {
  .order-address {
    grid-template-columns: 1fr 1fr;
    row-gap: 20px;
  }

  .address-column:nth-child(2) {
    border-right: none;
  }

  .notes-column {
    grid-column: span 2;
    padding: 15px 0 0;
    border-top: 1px solid #e5e7eb;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .order-address {
    grid-template-columns: 1fr;
    padding: 15px 12px;
    gap: 15px;
  }

  .address-column,
  .address-column:first-child,
  .address-column:last-child {
    padding: 0 0 15px;
    border-right: none;
    border-bottom: 1px solid #e5e7eb;
  }

  .notes-column {
    grid-column: auto;
    padding-top: 0;
    border-top: none;
    border-bottom: none;
  }
}
</style>
