
<script setup>
import SiteHeader from '~/components/Header/SiteHeader.vue'
import SiteNavbar from '~/components/Navbar/SiteNavbar.vue'

import CustomerSupportHero from '~/components/Pages/CustomerSupport/CustomerSupportHero.vue'
import SupportCategories from '~/components/Pages/CustomerSupport/SupportCategories.vue'
import PopularTopics from '~/components/Pages/CustomerSupport/PopularTopics.vue'
import ContactSupport from '~/components/Pages/CustomerSupport/ContactSupport.vue'

import SiteFooter from '~/components/Footer/SiteFooter.vue'
</script>

<template>
  <div class="customer-support-page">

    <!-- HEADER -->
    <SiteHeader />

    <!-- NAVBAR -->
    <SiteNavbar />

    <!-- MAIN CONTENT -->
    <main>

      <!-- CUSTOMER SUPPORT HERO -->
      <CustomerSupportHero />

      <!-- SUPPORT CATEGORIES -->
      <SupportCategories />

      <!-- POPULAR TOPICS -->
      <PopularTopics />

      <!-- CONTACT SUPPORT -->
      <ContactSupport />

    </main>

    <!-- FOOTER -->
    <SiteFooter />

  </div>
</template>
