
<script setup>
const collections = [
  {
    title: 'FLASH SALE TODAY',
    products: [
      {
        name: 'Best Earpods Wireless Bluetooth Headphones',
        image: '/images/products/webcam.png',
        price: '$1,500'
      },
      {
        name: 'Simple Mobile 4G LTE Prepaid Smarthphone',
        image: '/images/products/hp2.png',
        price: '$1,500'
      },
      {
        name: '4K UHD LED Smart TV with Chromecast Built-in',
        image: '/images/categories/keyboard.png',
        price: '$1,500'
      }
    ]
  },
  {
    title: 'BEST SELLERS',
    products: [
      {
        name: 'Samsung Electronics Samsung Galaxy S21 5G',
        image: '/images/products/xbox-s.png',
        price: '$1,500'
      },
      {
        name: 'Simple Mobile 5G LTE Galaxy 12 Mini 512 Gaming Phone',
        image: '/images/products/cctv2.png',
        price: '$1,500'
      },
      {
        name: 'Sony DSCH High Zoom Point & Shoot Camera ',
        image: '/images/products/oppo.png',
        price: '$1,500'
      }
    ]
  },
  {
    title: 'TOP RATED',
    products: [
      {
        name: 'Portable Washing Machine, 11lbs capacity Model 18NMF',
        image: '/images/products/tv.png',
        price: '$1,500'
      },
      {
        name: 'Sony DSCH High Zoom Point & Shoot Camera',
        image: '/images/products/drone.png',
        price: '$1,500'
      },
      {
        name: 'Dell Optiplex 7000x7480 all-in-one Computer Monitor',
        image: '/images/products/speaker.png',
        price: '$1,500'
      }
    ]
  },
  {
    title: 'NEW ARRIVAL',
    products: [
      {
        name: 'TOZO T6 True Wireless Earbuds',
        image: '/images/products/hp.png',
        price: '$1,500'
      },
      {
        name: 'JBL FLIP 4-Waterproof Portable Bluetooth Speaker',
        image: '/images/products/print2.png',
        price: '$1,500'
      },
      {
        name: 'Wyze Cam Pan v2 1080p Pan/Tilt/Zoom Wi-Fi Indoor Smarth',
        image: '/images/products/stik.png',
        price: '$1,500'
      }
    ]
  }
]
</script>

<template>
  <section class="collections-section">
    <div class="collections-container">

      <div
        v-for="collection in collections"
        :key="collection.title"
        class="collection-column"
      >

        <!-- TITLE -->
        <h2 class="collection-title">
          {{ collection.title }}
        </h2>

        <!-- PRODUCT LIST -->
        <div class="collection-list">

          <div
            v-for="product in collection.products"
            :key="product.name"
            class="collection-product"
          >

            <div class="collection-image">
              <img
                :src="product.image"
                :alt="product.name"
              />
            </div>

            <div class="collection-info">

              <h3>{{ product.name }}</h3>

              <span class="collection-price">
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

/* SECTION */
.collections-section {
  width: 100%;
  padding: 30px 0 40px;
  background: #ffffff;
  box-sizing: border-box;
}

/* CONTAINER */
.collections-container {
  width: 100%;
  max-width: 1200px;
  padding: 0 20px;
  margin: 0 auto;
  box-sizing: border-box;

  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

/* COLUMN */
.collection-column {
  min-width: 0;
}

.collection-title {
  font-size: 13px;
  font-weight: 600;
  color: #191c1f;

  margin: 0 0 13px;
  padding-bottom: 10px;

  border-bottom: 1px solid #e5e5e5;
}

/* PRODUCT LIST */
.collection-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.collection-product {
  min-width: 0;
  min-height: 75px;

  display: flex;
  align-items: center;
  gap: 10px;

  padding: 7px;

  border: 1px solid #e5e5e5;
  background: #ffffff;

  transition: 0.3s;
}

.collection-product:hover {
  border-color: #fa8232;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.06);
}

/* IMAGE */
.collection-image {
  width: 65px;
  height: 60px;
  flex-shrink: 0;

  display: flex;
  align-items: center;
  justify-content: center;
}

.collection-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* INFORMATION */
.collection-info {
  min-width: 0;
}

.collection-info h3 {
  font-size: 9px;
  font-weight: 400;
  line-height: 1.5;
  color: #191c1f;

  margin: 0 0 6px;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.collection-price {
  font-size: 10px;
  font-weight: 500;
  color: #2da5e9;
}

/* TABLET */
@media (max-width: 900px) {
  .collections-container {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .collections-container {
    padding: 0 20px;
    grid-template-columns: 1fr;
    gap: 25px;
  }

  .collection-title {
    font-size: 14px;
  }

  .collection-product {
    min-height: 85px;
  }

  .collection-image {
    width: 75px;
    height: 70px;
  }

  .collection-info h3 {
    font-size: 11px;
  }
}

</style>