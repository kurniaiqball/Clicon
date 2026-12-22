
<script setup>
import { computed } from 'vue'

import ProductGallery from './ProductGallery.vue'
import ProductInformation from './ProductInformation.vue'
import ProductTabs from './ProductTabs.vue'
import RelatedProducts from './RelatedProducts.vue'

const route = useRoute()

const { getProductDetail } = useProducts()

const productId = computed(() => route.params.id)

const {
  data: product,
  pending,
  error
} = await useAsyncData(
  () => `product-detail-${productId.value}`,
  () => getProductDetail(productId.value)
)
</script>

<template>
  <main class="product-detail-page">

    <!-- BREADCRUMB -->
    <section class="breadcrumb">
      <div class="container">

        <NuxtLink to="/">
          Home
        </NuxtLink>

        <i class="fa-solid fa-chevron-right"></i>

        <NuxtLink to="/shop">
          Shop
        </NuxtLink>

        <i class="fa-solid fa-chevron-right"></i>

        <span>Shop Grid</span>

        <i class="fa-solid fa-chevron-right"></i>

        <span>{{ product?.category || 'Product' }}</span>

        <i class="fa-solid fa-chevron-right"></i>

        <span class="current-page">
          {{ product?.title || 'Product Detail' }}
        </span>

      </div>
    </section>

    <!-- PRODUCT MAIN CONTENT -->
    <section class="container product-main">

      <!-- LOADING -->
      <div
        v-if="pending"
        class="api-message"
      >
        Loading product...
      </div>

      <!-- ERROR -->
      <div
        v-else-if="error"
        class="api-message error"
      >
        Failed to load product. Please try again.
      </div>

      <!-- PRODUCT CONTENT -->
      <template v-else-if="product">

        <ProductGallery
          :product="product"
        />

        <ProductInformation
          :product="product"
        />

      </template>

    </section>

    <!-- PRODUCT DESCRIPTION -->
    <section
      v-if="product"
      class="container product-tabs"
    >
      <ProductTabs />
    </section>

    <!-- RELATED PRODUCTS -->
    <section
      v-if="product"
      class="container related-products"
    >
      <div class="related-placeholder">
        <RelatedProducts />
      </div>
    </section>

  </main>
</template>

<style scoped>

/* =========================
   MAIN PAGE
========================= */

.product-detail-page {
  width: 100%;
  background: #ffffff;
  padding-bottom: 40px;
}

/* =========================
   CONTAINER
========================= */

.container {
  width: 100%;
  max-width: 1200px;

  margin: 0 auto;

  padding-left: 20px;
  padding-right: 20px;

  box-sizing: border-box;
}

/* =========================
   BREADCRUMB
========================= */

.breadcrumb {
  width: 100%;

  background: #f2f4f5;

  padding: 15px 0;
  margin-bottom: 20px;
}

.breadcrumb .container {
  display: flex;
  align-items: center;
  flex-wrap: wrap;

  gap: 10px;
}

.breadcrumb a,
.breadcrumb span {
  color: #5f6c72;
  font-size: 12px;
  text-decoration: none;
}

.breadcrumb a:hover {
  color: #fa8232;
}

.breadcrumb i {
  color: #929fa5;
  font-size: 9px;
}

.breadcrumb .current-page {
  color: #2da5e7;
}

/* =========================
   PRODUCT MAIN
========================= */

.product-main {
  display: grid;

  grid-template-columns: 1fr 1.05fr;

  gap: 30px;

  align-items: start;
}

/* =========================
   API MESSAGE
========================= */

.api-message {
  grid-column: 1 / -1;

  padding: 40px 20px;

  text-align: center;

  color: #5f6c72;
  font-size: 14px;
}

.api-message.error {
  color: #ee5858;
}

/* =========================
   PRODUCT TABS
========================= */

.product-tabs {
  margin-top: 45px;
}

/* =========================
   RELATED PRODUCTS
========================= */

.related-products {
  margin-top: 35px;
}

/* =========================
   RESPONSIVE
========================= */

@media (max-width: 768px) {

  .product-main {
    grid-template-columns: 1fr;
    gap: 25px;
  }

  .breadcrumb .container {
    gap: 7px;
  }

  .product-tabs {
    margin-top: 30px;
  }

  .related-products {
    margin-top: 25px;
  }

}

</style>
