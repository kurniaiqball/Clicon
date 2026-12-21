
<script setup>
import SiteHeader from '~/components/Header/SiteHeader.vue'
import SiteNavbar from '~/components/Navbar/SiteNavbar.vue'
import SiteFooter from '~/components/Footer/SiteFooter.vue'

import DashboardSidebar from '~/components/Pages/Dashboard/DashboardSidebar.vue'

import SettingAccount from '~/components/Pages/Setting/SettingAccount.vue'
import SettingBillingAddress from '~/components/Pages/Setting/SettingBillingAddress.vue'
import SettingShippingAddress from '~/components/Pages/Setting/SettingShippingAddress.vue'
import SettingChangePassword from '~/components/Pages/Setting/SettingChangePassword.vue'
</script>

<template>
  <div class="setting-page">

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

        <span class="current-page">
          Setting
        </span>

      </div>
    </div>

    <!-- MAIN CONTENT -->
    <main class="account-container">

      <!-- SIDEBAR -->
      <aside class="account-sidebar">
        <DashboardSidebar />
      </aside>

      <!-- SETTING CONTENT -->
      <section class="account-content">

        <SettingAccount />

        <div class="address-grid">
          <SettingBillingAddress />
          <SettingShippingAddress />
        </div>

        <SettingChangePassword />

      </section>

    </main>

    <SiteFooter />

  </div>
</template>

<style scoped>
.setting-page {
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
}

/* BREADCRUMB */
.breadcrumb-container {
  width: 100%;
  background: #f2f4f5;
}

.breadcrumb {
  max-width: 1200px;
  min-height: 52px;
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
  font-size: 11px;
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

/* MAIN LAYOUT */
.account-container {
  max-width: 1200px;
  margin: 28px auto 50px;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 191px minmax(0, 1fr);
  align-items: start;
  gap: 52px;
  box-sizing: border-box;
}

.account-sidebar {
  width: 100%;
}

.account-content {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

/* BILLING & SHIPPING */
.address-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: stretch;
  gap: 14px;
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .account-container {
    grid-template-columns: 190px minmax(0, 1fr);
    gap: 25px;
  }
}

@media (max-width: 768px) {
  .account-container {
    grid-template-columns: 1fr;
    gap: 20px;
    margin-top: 20px;
  }
}

@media (max-width: 600px) {
  .address-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .breadcrumb {
    min-height: auto;
    padding: 12px 15px;
    gap: 8px;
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
