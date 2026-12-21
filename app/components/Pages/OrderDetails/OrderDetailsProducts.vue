
<script setup>
const products = [
  {
    id: 1,
    category: 'SMARTPHONE',
    name: 'Google Pixel 6 Pro-5G Android Phone-Unlocked Smartphone with Advanced Pixel Camera',
    image: '/images/banners/pixel.png',
    price: '$899',
    quantity: 1,
    subtotal: '$899'
  },
  {
    id: 2,
    category: 'ACCESSORIES',
    name: 'Tech21 Evo Clear for Google Pixel 6 Pro-Crystal Clear Phone Case with 12ft Multi-Drop Protection',
    image: '/images/products/casing.png',
    price: '$39',
    quantity: 1,
    subtotal: '$39'
  }
]
</script>

<template>
  <section class="order-products">

    <!-- HEADER -->
    <div class="products-heading">
      <h2>Product (02)</h2>
    </div>

    <!-- TABLE -->
    <div class="products-table-wrapper">

      <table class="products-table">

        <thead>
          <tr>
            <th>PRODUCTS</th>
            <th>PRICE</th>
            <th>QUANTITY</th>
            <th>SUB-TOTAL</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="product in products"
            :key="product.id"
          >

            <!-- PRODUCT INFO -->
            <td>
              <div class="product-info">

                <div class="product-image">
                  <img
                    :src="product.image"
                    :alt="product.name"
                  >
                </div>

                <div class="product-description">
                  <span class="product-category">
                    {{ product.category }}
                  </span>

                  <h3>{{ product.name }}</h3>
                </div>

              </div>
            </td>

            <td class="price">
              {{ product.price }}
            </td>

            <td class="quantity">
              x{{ product.quantity }}
            </td>

            <td class="subtotal">
              {{ product.subtotal }}
            </td>

          </tr>
        </tbody>

      </table>

    </div>

  </section>
</template>

<style scoped>
.order-products {
  width: 100%;
  background: #ffffff;
  border-top: 1px solid #e5e7eb;
}

/* HEADER */
.products-heading {
  min-height: 42px;
  padding: 0 18px;
  display: flex;
  align-items: center;
}

.products-heading h2 {
  margin: 0;
  color: #191c1f;
  font-size: 13px;
  font-weight: 600;
}

/* TABLE WRAPPER */
.products-table-wrapper {
  width: 100%;
  overflow-x: auto;
}

/* TABLE */
.products-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.products-table thead {
  background: #f2f4f5;
}

.products-table th {
  height: 26px;
  padding: 0 13px;
  color: #5f6c72;
  font-size: 9px;
  font-weight: 500;
  white-space: nowrap;
}

.products-table td {
  padding: 12px 13px;
  color: #5f6c72;
  font-size: 10px;
  border-bottom: 1px solid #e5e7eb;
}

.products-table tbody tr:last-child td {
  border-bottom: none;
}

/* PRODUCT INFO */
.product-info {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 230px;
}

.product-image {
  width: 42px;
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

.product-description {
  min-width: 0;
}

.product-category {
  display: block;
  margin-bottom: 4px;
  color: #2da5e7;
  font-size: 9px;
  font-weight: 600;
}

.product-description h3 {
  max-width: 230px;
  margin: 0;
  color: #191c1f;
  font-size: 10px;
  font-weight: 400;
  line-height: 1.5;
}

/* OTHER COLUMNS */
.price,
.quantity,
.subtotal {
  white-space: nowrap;
}

.subtotal {
  color: #191c1f !important;
  font-weight: 600;
}

/* TABLET */
@media (max-width: 768px) {
  .products-table {
    min-width: 550px;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .products-heading {
    padding: 0 12px;
  }
}
</style>
