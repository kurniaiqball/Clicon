
<script setup>
const categories = [
  'Electronics Devices',
  'Computer & Laptop',
  'Computer Accessories',
  'SmartPhone',
  'Headphone',
  'Mobile Accessories',
  'Gaming Console',
  'Camera & Photo'
]

const latestBlogs = [
  {
    image: '/images/blog/blog-1.png',
    title: 'Curabitur pulvinar aliquam lectus, non blandit erat mattis vitae.',
    date: '28 Nov, 2015'
  },
  {
    image: '/images/blog/blog-1.png',
    title: 'Curabitur pulvinar aliquam lectus, non blandit erat mattis vitae.',
    date: '28 Nov, 2015'
  },
  {
    image: '/images/blog/blog-1.png',
    title: 'Curabitur pulvinar aliquam lectus, non blandit erat mattis vitae.',
    date: '28 Nov, 2015'
  }
]

const galleryImages = [
  '/images/blog/gallery-1.png',
  '/images/blog/gallery-2.png',
  '/images/blog/gallery-3.png',
  '/images/blog/gallery-4.png',
  '/images/blog/gallery-5.png',
  '/images/blog/gallery-6.png',
  '/images/blog/gallery-7.png',
  '/images/blog/gallery-8.png'
]

const popularTags = [
  'Game',
  'iPhone',
  'TV',
  'Asus Laptops',
  'Macbook',
  'SSD',
  'Graphics Card',
  'Speaker',
  'Tablet',
  'Microwave',
  'Samsung',
  'Power Bank'
]

const selectedCategory = ref('All')
</script>

<template>
  <aside class="blog-sidebar">

    <!-- CATEGORY -->
    <div class="sidebar-card category-card">
      <h3>CATEGORY</h3>

      <div class="category-list">

        <label class="category-item">
          <input
            v-model="selectedCategory"
            type="radio"
            value="All"
          />
          <span>All</span>
        </label>

        <label
          v-for="category in categories"
          :key="category"
          class="category-item"
        >
          <input
            v-model="selectedCategory"
            type="radio"
            :value="category"
          />
          <span>{{ category }}</span>
        </label>

      </div>
    </div>

    <!-- LATEST BLOG -->
    <div class="sidebar-card latest-card">
      <h3>LATEST BLOG</h3>

      <div class="latest-list">

        <div
          v-for="(blog, index) in latestBlogs"
          :key="index"
          class="latest-item"
        >
          <img
            :src="blog.image"
            :alt="blog.title"
          />

          <div class="latest-content">
            <p>{{ blog.title }}</p>
            <span>{{ blog.date }}</span>
          </div>
        </div>

      </div>
    </div>

    <!-- GALLERY -->
    <div class="sidebar-card gallery-card">
      <h3>GALLERY</h3>

      <div class="gallery-grid">
        <img
          v-for="(image, index) in galleryImages"
          :key="index"
          :src="image"
          :alt="`Gallery ${index + 1}`"
        />
      </div>
    </div>

    <!-- POPULAR TAG -->
    <div class="popular-tags">
      <h3>POPULAR TAG</h3>

      <div class="tags-list">
        <span
          v-for="tag in popularTags"
          :key="tag"
          class="tag-item"
          :class="{ active: tag === 'Graphics Card' }"
        >
          {{ tag }}
        </span>
      </div>
    </div>

  </aside>
</template>

<style scoped>

/* =================================
   BLOG SIDEBAR
================================= */

/* =================================
   BLOG SIDEBAR
================================= */

.blog-sidebar {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* =================================
   SIDEBAR CARD
================================= */

.sidebar-card {
  width: 100%;
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 3px;
  background: #ffffff;
  box-sizing: border-box;
}

.sidebar-card h3,
.popular-tags h3 {
  margin: 0 0 13px;
  color: #191c1f;
  font-size: 13px;
  font-weight: 600;
}

/* =================================
   CATEGORY
================================= */

.category-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.category-item {
  display: flex;
  align-items: center;
  gap: 7px;

  color: #475156;
  font-size: 11px;
  font-weight: 400;

  cursor: pointer;
}

/* RADIO BUTTON */

.category-item input[type="radio"] {
  appearance: none;
  -webkit-appearance: none;

  position: relative;
  flex-shrink: 0;

  width: 13px;
  height: 13px;
  margin: 0;

  border: 1.5px solid #cbd2d6;
  border-radius: 50%;

  background: #ffffff;
  cursor: pointer;
  box-sizing: border-box;
}

/* RADIO AKTIF */

.category-item input[type="radio"]:checked {
  background: #fa8232;
  border-color: #fa8232;
}

/* TITIK PUTIH */

.category-item input[type="radio"]:checked::after {
  content: "";

  position: absolute;
  width: 5px;
  height: 5px;

  top: 50%;
  left: 50%;

  background: #ffffff;
  border-radius: 50%;

  transform: translate(-50%, -50%);
}

/* TEKS AKTIF */

.category-item:has(input[type="radio"]:checked) {
  color: #191c1f;
}

/* HOVER */

.category-item:hover input[type="radio"]:not(:checked) {
  border-color: #fa8232;
}

/* =================================
   LATEST BLOG
================================= */

.latest-list {
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.latest-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.latest-item img {
  width: 65px;
  height: 48px;
  flex-shrink: 0;
  object-fit: cover;
}

.latest-content {
  flex: 1;
  min-width: 0;
}

.latest-content p {
  margin: 0 0 5px;
  color: #191c1f;
  font-size: 10px;
  line-height: 1.4;
  font-weight: 500;
}

.latest-content span {
  color: #929fa5;
  font-size: 9px;
}

/* =================================
   GALLERY
================================= */

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}

.gallery-grid img {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}

/* =================================
   POPULAR TAG
================================= */

.popular-tags {
  width: 100%;
}

.popular-tags h3 {
  margin-bottom: 13px;
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.tag-item {
  padding: 4px 7px;

  border: 1px solid #e5e7eb;

  color: #191c1f;
  background: #ffffff;

  font-size: 10px;
  line-height: 1.2;

  cursor: pointer;
  transition: all 0.2s ease;
}

.tag-item.active,
.tag-item:hover {
  border-color: #fa8232;
  color: #fa8232;
}

/* =================================
   TABLET
================================= */

@media (max-width: 768px) {

  .blog-sidebar {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    align-items: start;
    gap: 15px;
  }

}

/* =================================
   MOBILE
================================= */

@media (max-width: 480px) {

  .blog-sidebar {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .sidebar-card {
    padding: 16px;
  }

  .category-item {
    font-size: 11px;
  }

  .category-item input[type="radio"] {
    width: 13px;
    height: 13px;
  }

  .gallery-grid {
    grid-template-columns: repeat(4, 1fr);
  }

}

/* =================================
   EXTRA SMALL MOBILE
================================= */

@media (max-width: 360px) {

  .gallery-grid {
    grid-template-columns: repeat(3, 1fr);
  }

}


</style>