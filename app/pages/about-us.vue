
<script setup>
import SiteHeader from '~/components/Header/SiteHeader.vue'
import SiteNavbar from '~/components/Navbar/SiteNavbar.vue'

import AboutHero from '~/components/Pages/AboutUs/AboutHero.vue'
import CoreTeam from '~/components/Pages/AboutUs/CoreTeam.vue'
import AboutPromoBanner from '~/components/Pages/AboutUs/AboutPromoBanner.vue'

import ProductCollection from '~/components/Product/ProductCollections.vue'
import NewsletterSection from '~/components/News/NewsletterSection.vue'

import SiteFooter from '~/components/Footer/SiteFooter.vue'
</script>

<template>
  <div class="about-us-page">

    <!-- HEADER -->
    <SiteHeader />

    <!-- NAVBAR -->
    <SiteNavbar />

    <!-- MAIN CONTENT -->
    <main>
      <!-- ABOUT US HERO -->
      <AboutHero />

      <!-- CORE TEAM -->
      <CoreTeam />

      <!-- PROMOTIONAL BANNER -->
      <AboutPromoBanner />

      <!-- PRODUCT COLLECTION -->
      <ProductCollection />

      <!-- NEWSLETTER -->
      <NewsletterSection />
    </main>

    <!-- FOOTER -->
    <SiteFooter />

  </div>
</template>
