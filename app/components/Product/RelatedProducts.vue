
<script setup>
const categories = [
  {
    id: 1,
    title: 'RELATED PRODUCT',
    products: [
      {
        id: 1,
        name: 'Bose Sport Earbuds - Wireless Earphones - Bluetooth in Ear...',
        image: '/images/products/webcam.png',
        price: '$1,500'
      },
      {
        id: 2,
        name: 'Simple Mobile 4G LTE Prepaid Smartphone',
        image: '/images/products/hp2.png',
        price: '$1,500'
      },
      {
        id: 3,
        name: '4K UHD LED Smart TV with Chromecast Built-in',
        image: '/images/products/keyboard.png',
        price: '$1,500'
      }
    ]
  },
  {
    id: 2,
    title: 'PRODUCT ACCESSORIES',
    products: [
      {
        id: 4,
        name: 'Samsung Electronics Samsung Galaxy S21 5G',
        image: '/images/products/xbox-s.png',
        price: '$1,500'
      },
      {
        id: 5,
        name: 'Simple Mobile 5G LTE Galaxy 12 Mini 512GB Gaming Phone',
        image: '/images/products/cctv2.png',
        price: '$1,500'
      },
      {
        id: 6,
        name: 'Sony DSCHX8 High Zoom Point & Shoot Camera',
        image: '/images/products/oppo.png',
        price: '$1,500'
      }
    ]
  },
  {
    id: 3,
    title: 'APPLE PRODUCT',
    products: [
      {
        id: 7,
        name: 'TOZO T6 True Wireless Earbuds Bluetooth Headphones',
        image: '/images/products/hp.png',
        price: '$1,500'
      },
      {
        id: 8,
        name: 'JBL FLIP 4 - Waterproof Portable Bluetooth Speaker...',
        image: '/images/products/print2.png',
        price: '$1,500'
      },
      {
        id: 9,
        name: 'Wyze Cam Pan v2 1080p Pan/Tilt/Zoom Wi-Fi Indoor Smart...',
        image: '/images/products/stik.png',
        price: '$1,500'
      }
    ]
  },
  {
    id: 4,
    title: 'FEATURED PRODUCTS',
    products: [
      {
        id: 10,
        name: 'Portable Washing Machine, 11lbs capacity Model 18NMF...',
        image: '/images/products/tv.png',
        price: '$1,500'
      },
      {
        id: 11,
        name: 'Sony DSCHX8 High Zoom Point & Shoot Camera',
        image: '/images/products/drone.png',
        price: '$1,500'
      },
      {
        id: 12,
        name: 'Dell Optiplex 7000x7480 All-in-One Computer Monitor',
        image: '/images/products/speaker.png',
        price: '$1,500'
      }
    ]
  }
]
</script>

<template>
  <section class="related-products">

    <!-- CATEGORY GRID -->
    <div class="category-grid">

      <div
        v-for="category in categories"
        :key="category.id"
        class="category-column"
      >

        <!-- CATEGORY TITLE -->
        <h2 class="category-title">
          {{ category.title }}
        </h2>

        <!-- PRODUCT LIST -->
        <div class="product-list">

          <div
            v-for="product in category.products"
            :key="product.id"
            class="product-card"
          >

            <!-- PRODUCT IMAGE -->
            <div class="product-image">
              <img
                :src="product.image"
                :alt="product.name"
              >
            </div>

            <!-- PRODUCT INFORMATION -->
            <div class="product-info">

              <h3>
                {{ product.name }}
              </h3>

              <span class="product-price">
                {{ product.price }}
              </span>

            </div>

          </div>

        </div>

      </div>

    </div>

  </section>
</template>

<style scoped>

/* =========================
   RELATED PRODUCTS
========================= */

.related-products {
  width: 100%;
  background: #ffffff;
}

/* =========================
   CATEGORY GRID
========================= */

.category-grid {
  width: 100%;

  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));

  gap: 16px;
}

/* =========================
   CATEGORY COLUMN
========================= */

.category-column {
  min-width: 0;
}

/* CATEGORY TITLE */

.category-title {
  margin: 0 0 12px;

  color: #191c1f;

  font-size: 11px;
  font-weight: 600;

  line-height: 1.4;
}

/* =========================
   PRODUCT LIST
========================= */

.product-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* =========================
   PRODUCT CARD
========================= */

.product-card {
  width: 100%;
  height: 73px;
  min-width: 0;

  display: flex;
  align-items: center;

  padding: 8px;

  box-sizing: border-box;

  border: 1px solid #e5e7eb;
  background: #ffffff;

  transition: border-color 0.2s ease;
}

.product-card:hover {
  border-color: #fa8232;
}

/* =========================
   PRODUCT IMAGE
========================= */

.product-image {
  width: 55px;
  height: 55px;

  flex-shrink: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 3px;

  box-sizing: border-box;
}

.product-image img {
  width: 100%;
  height: 100%;

  object-fit: contain;
}

/* =========================
   PRODUCT INFORMATION
========================= */

.product-info {
  min-width: 0;
  flex: 1;

  display: flex;
  flex-direction: column;
  justify-content: center;

  gap: 5px;

  padding-left: 9px;
}

.product-info h3 {
  margin: 0;

  color: #191c1f;

  font-size: 10px;
  font-weight: 400;

  line-height: 1.4;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  overflow: hidden;
}

.product-price {
  color: #2da5e7;

  font-size: 11px;
  font-weight: 500;
}

/* =========================
   RESPONSIVE
========================= */

@media (max-width: 1000px) {

  .category-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 25px 15px;
  }

}

@media (max-width: 550px) {

  .category-grid {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .category-title {
    font-size: 12px;
  }

  .product-card {
    height: 78px;
  }

  .product-image {
    width: 65px;
    height: 60px;
  }

  .product-info h3 {
    font-size: 11px;
  }

}

</style>
