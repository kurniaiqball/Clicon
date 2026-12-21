
<script setup>
import { ref } from 'vue'

import SiteHeader from '~/components/Header/SiteHeader.vue'
import SiteNavbar from '~/components/Navbar/SiteNavbar.vue'
import SiteFooter from '~/components/Footer/SiteFooter.vue'

import DashboardSidebar from '~/components/Pages/Dashboard/DashboardSidebar.vue'

import OrderDetailsSummary from '~/components/Pages/OrderDetails/OrderDetailsSummary.vue'
import OrderDetailsActivity from '~/components/Pages/OrderDetails/OrderDetailsActivity.vue'
import OrderDetailsProducts from '~/components/Pages/OrderDetails/OrderDetailsProducts.vue'
import OrderDetailsAddress from '~/components/Pages/OrderDetails/OrderDetailsAddress.vue'
import OrderDetailsRating from '~/components/Pages/OrderDetails/OrderDetailsRating.vue'

const showRating = ref(false)

const handlePublishReview = (review) => {
  console.log('Review:', review)

  showRating.value = false
}
</script>

<template>
  <div class="order-details-page">

    <SiteHeader />
    <SiteNavbar />

    <!-- BREADCRUMB -->
    <div class="breadcrumb-container">
      <div class="breadcrumb">
        <NuxtLink to="/">
          <i class="fa-solid fa-house"></i>
          Home
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <NuxtLink to="/dashboard">
          User Account
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <NuxtLink to="/dashboard">
          Dashboard
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <NuxtLink to="/order-history">
          Order History
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current-page">Order Details</span>
      </div>
    </div>

    <!-- MAIN CONTENT -->
    <main class="account-container">

      <!-- SIDEBAR -->
      <aside class="account-sidebar">
        <DashboardSidebar />
      </aside>

      <!-- CONTENT -->
      <div class="account-content">

        <OrderDetailsSummary
          @open-rating="showRating = true"
        />

        <OrderDetailsActivity />

        <OrderDetailsProducts />

        <OrderDetailsAddress />

      </div>

    </main>

    <!-- RATING MODAL -->
    <OrderDetailsRating
      v-if="showRating"
      @close="showRating = false"
      @publish="handlePublishReview"
    />

    <SiteFooter />

  </div>
</template>

<style scoped>
.order-details-page {
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
}

.breadcrumb-container {
  width: 100%;
  background: #f2f4f5;
}

.breadcrumb {
  max-width: 1200px;
  min-height: 60px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  box-sizing: border-box;
}

.breadcrumb a,
.breadcrumb span {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #5f6c72;
  font-size: 12px;
  text-decoration: none;
}

.breadcrumb a:hover {
  color: #fa8232;
}

.breadcrumb .separator {
  color: #929fa5;
  font-size: 9px;
}

.breadcrumb .current-page {
  color: #2da5e7;
}

.account-container {
  max-width: 1200px;
  margin: 35px auto 60px;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 227px minmax(0, 1fr);
  align-items: start;
  gap: 24px;
  box-sizing: border-box;
}

.account-sidebar {
  width: 100%;
}

.account-content {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

@media (max-width: 768px) {
  .account-container {
    grid-template-columns: 1fr;
    gap: 20px;
    margin-top: 20px;
  }

  .account-sidebar {
    max-width: 100%;
  }

  .breadcrumb {
    gap: 8px;
  }
}

@media (max-width: 480px) {
  .breadcrumb {
    padding: 12px 15px;
    min-height: auto;
  }

  .breadcrumb a,
  .breadcrumb span {
    font-size: 10px;
  }

  .account-container {
    padding: 0 12px;
  }
}
</style>
