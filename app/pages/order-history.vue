
<script setup>
import SiteHeader from '~/components/Header/SiteHeader.vue'
import SiteNavbar from '~/components/Navbar/SiteNavbar.vue'
import SiteFooter from '~/components/Footer/SiteFooter.vue'

import DashboardSidebar from '~/components/Pages/Dashboard/DashboardSidebar.vue'
import OrderHistoryTable from '~/components/Pages/OrderHistory/OrderHistoryTable.vue'
import OrderHistoryPagination from '~/components/Pages/OrderHistory/OrderHistoryPagination.vue'
</script>

<template>
  <div class="order-history-page">

    <SiteHeader />

    <SiteNavbar />

    <!-- BREADCRUMB -->
    <div class="breadcrumb-section">
      <div class="container breadcrumb">

        <NuxtLink to="/">
          <i class="fa-solid fa-house"></i>
          Home
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span>User Account</span>

        <i class="fa-solid fa-chevron-right separator"></i>

        <NuxtLink to="/dashboard">
          Dashboard
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current-page">Order History</span>

      </div>
    </div>

    <!-- MAIN CONTENT -->
    <main class="order-history-main">

      <div class="container order-history-layout">

        <!-- SIDEBAR -->
        <aside class="sidebar-column">
          <DashboardSidebar />
        </aside>

        <!-- ORDER CONTENT -->
        <div class="order-content">

          <div class="order-box">
            <OrderHistoryTable />

            <OrderHistoryPagination />
          </div>

        </div>

      </div>

    </main>

    <SiteFooter />

  </div>
</template>

<style scoped>
.order-history-page {
  width: 100%;
  background: #ffffff;
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  box-sizing: border-box;
}

/* BREADCRUMB */
.breadcrumb-section {
  width: 100%;
  background: #f2f4f5;
}

.breadcrumb {
  min-height: 48px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 12px;
}

.breadcrumb a {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #5f6c72;
  text-decoration: none;
}

.breadcrumb a:hover {
  color: #2da5e7;
}

.breadcrumb span {
  color: #5f6c72;
}

.breadcrumb .current-page {
  color: #2da5e7;
}

.separator {
  color: #929fa5;
  font-size: 9px;
}

/* MAIN */
.order-history-main {
  width: 100%;
  padding: 28px 0 65px;
}

.order-history-layout {
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  align-items: start;
  gap: 48px;
}

/* SIDEBAR */
.sidebar-column {
  width: 100%;
  min-width: 0;
}

/* ORDER CONTENT */
.order-content {
  width: 100%;
  min-width: 0;
}

.order-box {
  width: 100%;
  border: 1px solid #e5e7eb;
  border-radius: 4px;
  background: #ffffff;
}

/* TABLET */
@media (max-width: 900px) {
  .order-history-layout {
    grid-template-columns: 180px minmax(0, 1fr);
    gap: 20px;
  }
}

/* MOBILE */
@media (max-width: 650px) {
  .order-history-main {
    padding: 25px 0 40px;
  }

  .order-history-layout {
    grid-template-columns: 1fr;
    gap: 25px;
  }
}

@media (max-width: 480px) {
  .breadcrumb {
    min-height: 42px;
    gap: 7px;
    font-size: 10px;
  }
}
</style>
