
<script setup>
import SiteHeader from '~/components/Header/SiteHeader.vue'
import SiteNavbar from '~/components/Navbar/SiteNavbar.vue'
import SiteFooter from '~/components/Footer/SiteFooter.vue'

import BlogSidebar from '~/components/Pages/Blog/BlogSidebar.vue'
import BlogToolbar from '~/components/Pages/Blog/BlogToolbar.vue'
import BlogPostGrid from '~/components/Pages/Blog/BlogPostGrid.vue'
import BlogPagination from '~/components/Pages/Blog/BlogPagination.vue'
</script>

<template>
  <div class="blog-page">

    <!-- HEADER -->
    <SiteHeader />

    <!-- NAVBAR -->
    <SiteNavbar />

    <!-- BREADCRUMB -->
    <div class="breadcrumb-section">
      <div class="container breadcrumb">

        <NuxtLink to="/">
          <i class="fa-solid fa-house"></i>
          Home
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span>Pages</span>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current-page">Blog</span>

      </div>
    </div>

    <!-- MAIN CONTENT -->
    <main class="blog-main">
      <div class="container blog-layout">

        <!-- LEFT SIDEBAR -->
        <aside class="blog-sidebar-wrapper">
          <BlogSidebar />
        </aside>

        <!-- RIGHT CONTENT -->
        <section class="blog-content-wrapper">

          <!-- TOOLBAR -->
          <BlogToolbar />

          <!-- BLOG POSTS -->
          <BlogPostGrid />

          <!-- PAGINATION -->
          <BlogPagination />

        </section>

      </div>
    </main>

    <!-- FOOTER -->
    <SiteFooter />

  </div>
</template>

<style scoped>
.blog-page {
  width: 100%;
  background: #ffffff;
}

/* CONTAINER */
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
  min-height: 44px;
  display: flex;
  align-items: center;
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
.blog-main {
  width: 100%;
  padding: 42px 0 0;
}

/* BLOG LAYOUT */
.blog-layout {
  display: grid;
  grid-template-columns: 250px minmax(0, 1fr);
  align-items: start;
  gap: 30px;
}

/* SIDEBAR */
.blog-sidebar-wrapper {
  width: 100%;
  min-width: 0;
}

/* RIGHT CONTENT */
.blog-content-wrapper {
  width: 100%;
  min-width: 0;
}

/* TABLET */
@media (max-width: 768px) {
  .blog-main {
    padding-top: 30px;
  }

  .blog-layout {
    grid-template-columns: 1fr;
    gap: 25px;
  }

  .blog-sidebar-wrapper {
    order: 2;
  }

  .blog-content-wrapper {
    order: 1;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .blog-main {
    padding-top: 22px;
  }

  .breadcrumb {
    min-height: 40px;
  }

  .blog-layout {
    gap: 25px;
  }
}
</style>
