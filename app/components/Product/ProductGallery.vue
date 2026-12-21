
<script setup>
const thumbnails = [
  '/images/products/macbook.png',
  '/images/products/macbook-2.png',
  '/images/products/macbook-3.png',
  '/images/products/macbook-4.png',
  '/images/products/macbook-5.png',
  '/images/products/macbook-6.png'
]
</script>

<template>
  <section class="product-gallery">

    <!-- MAIN IMAGE -->
    <div class="main-image">
      <img
        src="/images/products/macbook.png"
        alt="MacBook Pro"
      >
    </div>

    <!-- THUMBNAILS WITH ARROWS -->
    <div class="thumbnail-wrapper">

      <!-- LEFT ARROW -->
      <button
        class="gallery-arrow arrow-left"
        type="button"
        aria-label="Previous image"
      >
        <i class="fa-solid fa-chevron-left"></i>
      </button>

      <!-- THUMBNAIL LIST -->
      <div class="thumbnail-list">
        <div
          v-for="(image, index) in thumbnails"
          :key="index"
          class="thumbnail-item"
        >
          <img
            :src="image"
            alt="Product thumbnail"
          >
        </div>
      </div>

      <!-- RIGHT ARROW -->
      <button
        class="gallery-arrow arrow-right"
        type="button"
        aria-label="Next image"
      >
        <i class="fa-solid fa-chevron-right"></i>
      </button>

    </div>

  </section>
</template>

<style scoped>

/* PRODUCT GALLERY */
.product-gallery {
  width: 100%;
  min-width: 0;
}

/* MAIN IMAGE */
.main-image {
  width: 100%;
  height: 263px;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 15px;
  box-sizing: border-box;

  border: 1px solid #e5e7eb;
  border-radius: 3px;

  background: #ffffff;
}

.main-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* THUMBNAIL WRAPPER */
.thumbnail-wrapper {
  width: 100%;

  display: flex;
  align-items: center;
  gap: 8px;

  margin-top: 12px;
}

/* ARROWS */
.gallery-arrow {
  flex-shrink: 0;

  width: 28px;
  height: 62px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: none;
  border-radius: 3px;

  background: #ffffff;
  color: #191c1f;

  font-size: 12px;
  cursor: pointer;

  transition: 0.2s ease;
}

.gallery-arrow:hover {
  background: #fa8232;
  color: #ffffff;
}

/* THUMBNAILS */
.thumbnail-list {
  flex: 1;
  min-width: 0;

  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));

  gap: 7px;
}

.thumbnail-item {
  height: 62px;
  min-width: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 5px;
  box-sizing: border-box;

  border: 1px solid #e5e7eb;
  background: #ffffff;

  cursor: pointer;
  transition: border-color 0.2s ease;
}

.thumbnail-item:first-child {
  border-color: #fa8232;
}

.thumbnail-item:hover {
  border-color: #fa8232;
}

.thumbnail-item img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .main-image {
    height: 280px;
  }

  .thumbnail-wrapper {
    gap: 5px;
  }

  .gallery-arrow {
    width: 24px;
    height: 55px;
  }

  .thumbnail-list {
    gap: 5px;
  }

  .thumbnail-item {
    height: 55px;
  }
}

@media (max-width: 450px) {
  .main-image {
    height: 230px;
  }

  .thumbnail-list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

</style>
