
<script setup>
const historyGroups = [
  {
    date: '17 OCT, 2020',
    products: [
      {
        name: 'TOZO T6 True Wireless Earbuds Bluetooth Headphones',
        image: '/images/products/oppo.png',
        rating: 5,
        reviews: 738,
        price: '$70',
        badge: 'HOT',
        badgeType: 'hot'
      },
      {
        name: 'Samsung Electronics Samsung Galaxy S21 5G',
        image: '/images/products/hp2.png',
        rating: 5,
        reviews: 519,
        price: '$2,300'
      },
      {
        name: 'Amazon Basics High-Speed HDMI Cable (18 Gbps, 4K/6...)',
        image: '/images/products/ac.png',
        rating: 5,
        reviews: 429,
        price: '$360',
        badge: 'BEST DEALS',
        badgeType: 'best'
      },
      {
        name: 'Portable Washing Machine, 11lbs capacity Model 18NFM...',
        image: '/images/products/set.png',
        rating: 4,
        reviews: 816,
        price: '$80'
      }
    ]
  },
  {
    date: '17 OCT, 2020',
    products: [
      {
        name: 'Amazon Basics High-Speed HDMI Cable (18 Gbps, 4K/6...)',
        image: '/images/products/headset.png',
        rating: 4,
        reviews: 994,
        price: '$360',
        badge: 'BEST DEALS',
        badgeType: 'best'
      },
      {
        name: 'Portable Washing Machine, 11lbs capacity Model 18NFM...',
        image: '/images/products/set.png',
        rating: 5,
        reviews: 798,
        price: '$80'
      },
      {
        name: 'TOZO T6 True Wireless Earbuds Bluetooth Headphones',
        image: '/images/products/keyboard.png',
        rating: 5,
        reviews: 1000,
        price: '$70',
        badge: 'HOT',
        badgeType: 'hot'
      }
    ]
  },
  {
    date: '24 MAY, 2020',
    products: [
      {
        name: 'Amazon Basics High-Speed HDMI Cable (18 Gbps, 4K/6...)',
        image: '/images/products/headset.png',
        rating: 4,
        reviews: 994,
        price: '$360',
        badge: 'BEST DEALS',
        badgeType: 'best'
      },
      {
        name: 'Portable Washing Machine, 11lbs capacity Model 18NFM...',
        image: '/images/products/set.png',
        rating: 5,
        reviews: 798,
        price: '$80'
      },
      {
        name: 'TOZO T6 True Wireless Earbuds Bluetooth Headphones',
        image: '/images/products/keyboard.png',
        rating: 5,
        reviews: 1000,
        price: '$70',
        badge: 'HOT',
        badgeType: 'hot'
      },
      {
        name: 'Dell Optiplex 7000x7480 All-in-One Computer Monitor',
        image: '/images/products/print.png',
        rating: 5,
        reviews: 492,
        price: '$250'
      },
      {
        name: 'Samsung Electronics Samsung Galaxy S21 5G',
        image: '/images/products/cctv.png',
        rating: 4,
        reviews: 740,
        price: '$2,300',
        badge: 'SOLD OUT',
        badgeType: 'sold'
      }
    ]
  },
  {
    date: '21 SEP, 2020',
    products: [
      {
        name: 'Wired Over-Ear Gaming Headphones with USB',
        image: '/images/products/drone.png',
        rating: 5,
        reviews: 647,
        price: '$1,500'
      },
      {
        name: 'Polaroid 57-Inch Photo/Video Tripod with Deluxe Tripod Ca...',
        image: '/images/products/tv.png',
        rating: 4,
        reviews: 787,
        price: '$1,200',
        oldPrice: '$1,600',
        badge: '25% OFF',
        badgeType: 'discount'
      },
      {
        name: 'Dell Optiplex 7000x7480 All-in-One Computer Monitor',
        image: '/images/products/print.png',
        rating: 5,
        reviews: 492,
        price: '$250'
      },
      {
        name: 'Polaroid 57-Inch Photo/Video Tripod with Deluxe Tripod Ca...',
        image: '/images/products/mesincuci.png',
        rating: 4,
        reviews: 423,
        price: '$1,200',
        oldPrice: '$1,600',
        badge: '25% OFF',
        badgeType: 'discount'
      }
    ]
  },
  {
    date: '22 OCT, 2020',
    products: [
      {
        name: '4K UHD LED Smart TV with Chromecast Built-in',
        image: '/images/products/webcam.png',
        rating: 4,
        reviews: 555,
        price: '$220',
        badge: 'SALE',
        badgeType: 'sale'
      }
    ]
  }
]
</script>

<template>
  <section class="browsing-history-list">

    <div
      v-for="(group, groupIndex) in historyGroups"
      :key="groupIndex"
      class="history-group"
    >

      <!-- DATE HEADER -->
      <div class="history-date">
        <span>{{ group.date }}</span>
      </div>

      <!-- PRODUCT GRID -->
      <div class="history-products">

        <div
          v-for="(product, productIndex) in group.products"
          :key="productIndex"
          class="history-product"
        >

          <!-- BADGE -->
          <div class="product-badge-wrapper">
            <span
              v-if="product.badge"
              class="product-badge"
              :class="product.badgeType"
            >
              {{ product.badge }}
            </span>
          </div>

          <!-- IMAGE -->
          <div class="product-image">
            <img
              :src="product.image"
              :alt="product.name"
            >
          </div>

          <!-- RATING -->
          <div class="product-rating">

            <div class="rating-stars">
              <i
                v-for="star in 5"
                :key="star"
                class="fa-solid fa-star"
                :class="{ inactive: star > product.rating }"
              ></i>
            </div>

            <span>({{ product.reviews }})</span>

          </div>

          <!-- PRODUCT NAME -->
          <p class="product-name">
            {{ product.name }}
          </p>

          <!-- PRICE -->
          <div class="product-price">
            <span
              v-if="product.oldPrice"
              class="old-price"
            >
              {{ product.oldPrice }}
            </span>

            <span>{{ product.price }}</span>
          </div>

        </div>

      </div>

    </div>

  </section>
</template>

<style scoped>
.browsing-history-list {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.history-group {
  width: 100%;
  border: 1px solid #e4e7e9;
  background: #ffffff;
  box-sizing: border-box;
}

.history-date {
  min-height: 34px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #e4e7e9;
}

.history-date span {
  color: #191c1f;
  font-size: 10px;
  font-weight: 500;
}

.history-products {
  padding: 12px 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.history-product {
  min-width: 0;
  padding: 8px 12px;
  border-right: 1px solid #e4e7e9;
  box-sizing: border-box;
}

.history-product:nth-child(4n) {
  border-right: none;
}

.product-badge-wrapper {
  height: 18px;
}

.product-badge {
  display: inline-block;
  padding: 3px 6px;
  color: #ffffff;
  font-size: 8px;
  font-weight: 600;
}

.product-badge.hot {
  background: #ee5858;
}

.product-badge.best {
  background: #2da5e7;
}

.product-badge.sold {
  background: #929fa5;
}

.product-badge.discount {
  background: #f5d94e;
  color: #191c1f;
}

.product-badge.sale {
  background: #2db224;
}

.product-image {
  width: 100%;
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 5px;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 4px;
}

.rating-stars {
  display: flex;
  gap: 1px;
  color: #fa8232;
  font-size: 8px;
}

.rating-stars .inactive {
  color: #cbd2d6;
}

.product-rating span {
  color: #929fa5;
  font-size: 8px;
}

.product-name {
  height: 29px;
  margin: 0 0 5px;
  overflow: hidden;
  color: #191c1f;
  font-size: 9px;
  line-height: 1.45;
}

.product-price {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #2da5e7;
  font-size: 10px;
  font-weight: 500;
}

.old-price {
  color: #929fa5;
  font-size: 8px;
  text-decoration: line-through;
}

@media (max-width: 900px) {
  .history-products {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .history-product:nth-child(4n) {
    border-right: 1px solid #e4e7e9;
  }

  .history-product:nth-child(3n) {
    border-right: none;
  }
}

@media (max-width: 600px) {
  .history-products {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .history-product:nth-child(3n) {
    border-right: 1px solid #e4e7e9;
  }

  .history-product:nth-child(2n) {
    border-right: none;
  }
}

@media (max-width: 380px) {
  .history-products {
    grid-template-columns: 1fr;
  }

  .history-product {
    border-right: none !important;
    border-bottom: 1px solid #e4e7e9;
  }

  .history-product:last-child {
    border-bottom: none;
  }
}
</style>
