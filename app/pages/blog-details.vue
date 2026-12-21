
<script setup>
import SiteHeader from '~/components/Header/SiteHeader.vue'
import SiteNavbar from '~/components/Navbar/SiteNavbar.vue'
import SiteFooter from '~/components/Footer/SiteFooter.vue'

import BlogDetailArticle from '~/components/Pages/BlogsDetail/BlogDetailArticle.vue'
import BlogComments from '~/components/Pages/BlogsDetail/BlogComments.vue'
import BlogSidebar from '~/components/Pages/Blog/BlogSidebar.vue'
</script>

<template>
  <div class="blog-detail-page">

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

        <NuxtLink to="#">
          Pages
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <NuxtLink to="/blog">
          Blog
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current-page">Blog Detail</span>

      </div>
    </div>

    <!-- MAIN CONTENT -->
    <main class="blog-detail-main">

      <div class="container blog-detail-layout">

        <!-- LEFT CONTENT -->
        <div class="article-column">

          <!-- ARTICLE -->
         <BlogDetailArticle/>

          <!-- COMMENTS -->
          <BlogComments/>

        </div>

        <!-- RIGHT SIDEBAR -->
        <aside class="sidebar-column">
          <BlogSidebar />
        </aside>

      </div>

    </main>

    <!-- FOOTER -->
    <SiteFooter />

  </div>
</template>

<style scoped>
.blog-detail-page {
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

.breadcrumb .current-page {
  color: #2da5e7;
}

.separator {
  color: #929fa5;
  font-size: 9px;
}

/* MAIN */
.blog-detail-main {
  width: 100%;
  padding: 42px 0 55px;
}

/* LAYOUT */
.blog-detail-layout {
  display: grid;
  grid-template-columns: minmax(0, 2.5fr) minmax(220px, 0.9fr);
  align-items: start;
  gap: 30px;
}

/* ARTICLE COLUMN */
.article-column {
  width: 100%;
  min-width: 0;
}

/* SIDEBAR */
.sidebar-column {
  width: 100%;
  min-width: 0;
  padding-top: 0;
}

/* TABLET */
@media (max-width: 768px) {
  .blog-detail-main {
    padding-top: 30px;
  }

  .blog-detail-layout {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .sidebar-column {
    order: 2;
  }

  .article-column {
    order: 1;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .blog-detail-main {
    padding-top: 22px;
    padding-bottom: 35px;
  }

  .breadcrumb {
    min-height: 40px;
    gap: 7px;
    font-size: 10px;
  }

  .blog-detail-layout {
    gap: 28px;
  }
}
</style>
